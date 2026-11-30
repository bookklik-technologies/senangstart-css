const vscode = require('vscode');
const path = require('node:path');
const { createProjectManager } = require('./projects.cjs');

const LANGUAGES = ['html', 'javascript', 'typescript', 'javascriptreact', 'typescriptreact', 'vue', 'svelte', 'astro', 'php', 'blade'];
const SELECTOR = LANGUAGES.flatMap((language) => ['file', 'untitled', 'vscode-remote'].map((scheme) => ({ language, scheme })));

function activate(context) {
  const output = vscode.window.createOutputChannel('SenangStart CSS');
  const configWatchers = new Map();
  const watchConfig = (file) => {
    if (configWatchers.has(file)) return;
    const watcher = vscode.workspace.createFileSystemWatcher(new vscode.RelativePattern(path.dirname(file), path.basename(file)));
    configWatchers.set(file, vscode.Disposable.from(watcher,
      watcher.onDidCreate(reload), watcher.onDidChange(reload), watcher.onDidDelete(reload)));
  };
  const clearConfigWatchers = () => { for (const watcher of configWatchers.values()) watcher.dispose(); configWatchers.clear(); };
  const projects = createProjectManager(context.extensionPath, (message) => output.appendLine(message), watchConfig);
  const diagnostics = vscode.languages.createDiagnosticCollection('senangstart');
  const timers = new Map();
  let generation = 0;
  const settings = (doc) => vscode.workspace.getConfiguration('senangstart', doc.uri);
  const supported = (doc) => LANGUAGES.includes(doc.languageId) && ['file', 'untitled', 'vscode-remote'].includes(doc.uri.scheme);
  const range = (doc, start, end) => new vscode.Range(doc.positionAt(start), doc.positionAt(end));
  async function serviceFor(doc) {
    if (!supported(doc) || !settings(doc).get('enable', true)) return null;
    const folder = vscode.workspace.getWorkspaceFolder(doc.uri);
    try {
      return await projects.get({ file: doc.uri.scheme === 'untitled' ? null : doc.uri.fsPath,
        root: folder?.uri.fsPath, trusted: vscode.workspace.isTrusted,
        configFile: settings(doc).get('configFile', '') });
    } catch (error) { output.appendLine(error.stack || error.message); return null; }
  }
  async function lint(doc) {
    const version = doc.version, current = generation;
    if (!supported(doc) || !settings(doc).get('validate', true)) { diagnostics.delete(doc.uri); return; }
    const service = await serviceFor(doc);
    if (doc.isClosed || version !== doc.version || current !== generation) return;
    const items = service ? service.diagnose(doc.getText()).map((item) => {
      const message = item.suggestion ? `${item.message} (did you mean ${item.suggestion}?)` : item.message;
      const diagnostic = new vscode.Diagnostic(range(doc, item.start, item.end), message, vscode.DiagnosticSeverity.Warning);
      diagnostic.source = 'SenangStart CSS';
      diagnostic.code = item.code;
      return diagnostic;
    }) : [];
    diagnostics.set(doc.uri, items);
  }
  const schedule = (doc) => {
    const key = doc.uri.toString();
    clearTimeout(timers.get(key));
    timers.set(key, setTimeout(() => {
      timers.delete(key);
      lint(doc).catch((error) => output.appendLine(error.stack || error.message));
    }, 180));
  };
  async function reload() {
    generation++;
    clearConfigWatchers();
    projects.clear();
    diagnostics.clear();
    await Promise.all(vscode.workspace.textDocuments.filter(supported).map(lint));
  }
  const watcher = vscode.workspace.createFileSystemWatcher('**/{senangstart.config.*,package.json,package-lock.json,pnpm-lock.yaml,yarn.lock}');
  context.subscriptions.push(output, diagnostics, watcher,
    { dispose() { generation++; for (const timer of timers.values()) clearTimeout(timer); timers.clear(); projects.clear(); clearConfigWatchers(); } },
    vscode.commands.registerCommand('senangstart.reload', reload),
    vscode.commands.registerCommand('senangstart.showOutput', () => output.show()),
    vscode.languages.registerCompletionItemProvider(SELECTOR, {
      async provideCompletionItems(doc, pos, cancellation) {
        const service = await serviceFor(doc);
        if (!service || cancellation.isCancellationRequested) return undefined;
        const items = service.complete(doc.getText(), doc.offsetAt(pos));
        return items?.map((item) => {
          const kind = item.kind === 'value' ? vscode.CompletionItemKind.Value
            : item.kind === 'variant' ? vscode.CompletionItemKind.Keyword : vscode.CompletionItemKind.Property;
          const completion = new vscode.CompletionItem(item.label, kind);
          completion.insertText = item.insertText;
          completion.filterText = item.insertText;
          completion.detail = item.detail;
          completion.range = { inserting: new vscode.Range(doc.positionAt(item.start), pos), replacing: range(doc, item.start, item.end) };
          completion._senangstart = { uri: doc.uri.toString(), attr: item.attr, raw: item.insertText };
          if (item.insertText.endsWith(':')) completion.command = { command: 'editor.action.triggerSuggest', title: 'Suggest values' };
          return completion;
        });
      },
      async resolveCompletionItem(item) {
        const data = item._senangstart;
        const doc = data && vscode.workspace.textDocuments.find((d) => d.uri.toString() === data.uri);
        const service = doc && await serviceFor(doc);
        const css = service && service.resolve(data.attr, data.raw);
        if (css) item.documentation = new vscode.MarkdownString().appendCodeblock(css, 'css');
        return item;
      }
    }, ':', ' ', '"', "'", '`', '!', '/'),
    vscode.languages.registerHoverProvider(SELECTOR, {
      async provideHover(doc, pos, cancellation) {
        const service = await serviceFor(doc);
        if (!service || cancellation.isCancellationRequested) return undefined;
        const hover = service.hover(doc.getText(), doc.offsetAt(pos));
        return hover?.css ? new vscode.Hover(new vscode.MarkdownString().appendCodeblock(hover.css, 'css'), range(doc, hover.start, hover.end)) : undefined;
      }
    }),
    vscode.languages.registerColorProvider(SELECTOR, {
      async provideDocumentColors(doc, cancellation) {
        if (!settings(doc).get('colorDecorators', true)) return [];
        const service = await serviceFor(doc);
        if (!service || cancellation.isCancellationRequested) return [];
        return service.colors(doc.getText()).map((item) => new vscode.ColorInformation(range(doc, item.start, item.end),
          new vscode.Color(item.rgba.red, item.rgba.green, item.rgba.blue, item.rgba.alpha)));
      },
      async provideColorPresentations(color, colorContext, cancellation) {
        const doc = colorContext.document;
        if (!settings(doc).get('colorDecorators', true)) return [];
        const service = await serviceFor(doc);
        if (!service || cancellation.isCancellationRequested) return [];
        const start = doc.offsetAt(colorContext.range.start), end = doc.offsetAt(colorContext.range.end);
        if (!service.colors(doc.getText()).some((item) => item.start === start && item.end === end)) return [];
        const hex = (value) => Math.round(Math.min(1, Math.max(0, value)) * 255).toString(16).padStart(2, '0');
        const value = `[#${hex(color.red)}${hex(color.green)}${hex(color.blue)}${color.alpha < 1 ? hex(color.alpha) : ''}]`;
        const presentation = new vscode.ColorPresentation(value);
        presentation.textEdit = vscode.TextEdit.replace(colorContext.range, value);
        return [presentation];
      }
    }),
    vscode.languages.registerCodeActionsProvider(SELECTOR, {
      async provideCodeActions(doc, selection, actionContext, cancellation) {
        const service = await serviceFor(doc);
        if (!service || cancellation.isCancellationRequested) return [];
        return service.diagnose(doc.getText()).flatMap((item) => {
          const itemRange = range(doc, item.start, item.end);
          if (!item.replacement || !selection.intersection(itemRange)) return [];
          const action = new vscode.CodeAction(`Replace with ${item.replacement}`, vscode.CodeActionKind.QuickFix);
          action.edit = new vscode.WorkspaceEdit();
          action.edit.replace(doc.uri, itemRange, item.replacement);
          action.diagnostics = actionContext.diagnostics.filter((d) => d.source === 'SenangStart CSS' && d.range.isEqual(itemRange));
          action.isPreferred = true;
          return [action];
        });
      }
    }, { providedCodeActionKinds: [vscode.CodeActionKind.QuickFix] }),
    vscode.workspace.onDidOpenTextDocument(schedule),
    vscode.workspace.onDidChangeTextDocument((event) => schedule(event.document)),
    vscode.workspace.onDidCloseTextDocument((doc) => {
      clearTimeout(timers.get(doc.uri.toString())); timers.delete(doc.uri.toString()); diagnostics.delete(doc.uri);
    }),
    vscode.workspace.onDidChangeConfiguration((event) => { if (event.affectsConfiguration('senangstart')) reload(); }),
    vscode.workspace.onDidChangeWorkspaceFolders(reload),
    vscode.workspace.onDidGrantWorkspaceTrust(reload),
    watcher.onDidCreate(reload), watcher.onDidChange(reload), watcher.onDidDelete(reload)
  );
  return reload().then(() => ({ reload }));
}

module.exports = { activate };
