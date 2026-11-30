const assert = require('node:assert/strict');
const fs = require('node:fs/promises');
const path = require('node:path');
const vscode = require('vscode');

async function until(predicate, message) {
  const end = Date.now() + 8000;
  while (Date.now() < end) {
    if (await predicate()) return;
    await new Promise((resolve) => setTimeout(resolve, 50));
  }
  assert.fail(message);
}
const ownDiagnostics = (doc) => vscode.languages.getDiagnostics(doc.uri).filter((d) => d.source === 'SenangStart CSS');

async function run() {
  const root = process.env.SENANGSTART_EDITOR_FIXTURE;
  const extension = vscode.extensions.getExtension('bookklik.senangstart-css');
  assert.ok(extension, 'extension is discoverable');
  await extension.activate();
  const doc = await vscode.workspace.openTextDocument(path.join(root, 'a/page.html'));
  await vscode.window.showTextDocument(doc);
  const text = doc.getText();
  const completions = await vscode.commands.executeCommand('vscode.executeCompletionItemProvider', doc.uri, doc.positionAt(text.indexOf('roXYZ') + 2));
  const roomy = completions.items.find((c) => c.insertText === 'hover:p:roomy');
  assert.ok(roomy, 'project theme value is suggested');
  const replacementRange = roomy.range.replacing || roomy.range;
  assert.equal(doc.getText(replacementRange), 'hover:p:roXYZ', 'completion replaces the whole token');

  const hover = await vscode.commands.executeCommand('vscode.executeHoverProvider', doc.uri, doc.positionAt(text.indexOf('bg:brand')));
  assert.ok(hover.some((h) => h.contents.some((c) => (c.value || '').includes('--c-brand'))), 'generated CSS hover');
  const colors = await vscode.commands.executeCommand('vscode.executeDocumentColorProvider', doc.uri);
  const brand = colors.find((c) => doc.getText(c.range) === 'brand/50');
  assert.ok(brand, 'short hex theme colour is decorated');
  assert.equal(brand.color.alpha, .5);
  const presentations = await vscode.commands.executeCommand('vscode.executeColorPresentationProvider', new vscode.Color(1, 0, 0, .5), { uri: doc.uri, range: brand.range });
  assert.ok(presentations.some((p) => p.textEdit?.newText === '[#ff000080]'), 'colour picker emits a valid arbitrary value');
  const unrelatedRange = new vscode.Range(doc.positionAt(text.indexOf('bg:primry')), doc.positionAt(text.indexOf('bg:primry') + 'bg:primry'.length));
  const unrelated = await vscode.commands.executeCommand('vscode.executeColorPresentationProvider', new vscode.Color(1, 0, 0, 1), { uri: doc.uri, range: unrelatedRange });
  assert.ok(!unrelated.some((p) => p.textEdit?.newText.startsWith('[#')), 'colour replacements are only offered for this provider\'s decorated values');

  await until(() => ownDiagnostics(doc).some((d) => d.code === 'UNKNOWN_VALUE'), 'live diagnostics arrive');
  const typo = ownDiagnostics(doc).find((d) => doc.getText(d.range) === 'bg:primry');
  assert.ok(typo, 'theme typo is reported');
  const actions = await vscode.commands.executeCommand('vscode.executeCodeActionProvider', doc.uri, typo.range, vscode.CodeActionKind.QuickFix.value);
  const fix = actions.find((a) => a.title === 'Replace with bg:primary');
  assert.ok(fix?.edit, 'validated typo quick fix is offered');
  await vscode.workspace.applyEdit(fix.edit);
  await until(() => !ownDiagnostics(doc).some((d) => d.message.includes('primry')), 'diagnostics refresh after applying the fix');

  const other = await vscode.workspace.openTextDocument(path.join(root, 'b/page.html'));
  await vscode.window.showTextDocument(other);
  const otherColors = await vscode.commands.executeCommand('vscode.executeDocumentColorProvider', other.uri);
  const otherBrand = otherColors.find((c) => other.getText(c.range) === 'brand');
  assert.ok(otherBrand, 'second workspace uses its attribute prefix');
  assert.equal(otherBrand.color.red, 0x12 / 255, 'second workspace uses its own theme');

  await fs.writeFile(path.join(root, 'b/senangstart.config.cjs'), 'module.exports = { prefix: "b", theme: { colors: { brand: "#ff0000" } } };');
  await until(async () => {
    const updated = await vscode.commands.executeCommand('vscode.executeDocumentColorProvider', other.uri);
    return updated.some((c) => other.getText(c.range) === 'brand' && c.color.red === 1 && c.color.green === 0);
  }, 'config file watcher refreshes CommonJS configuration');

  const config = vscode.workspace.getConfiguration('senangstart', other.uri);
  const externalConfig = path.join(root, 'custom-theme.json');
  const writeTheme = (color) => fs.writeFile(externalConfig, JSON.stringify({ prefix: 'b', theme: { colors: { brand: color } } }));
  const hasBrand = async (channel) => {
    const updated = await vscode.commands.executeCommand('vscode.executeDocumentColorProvider', other.uri);
    return updated.some((c) => other.getText(c.range) === 'brand' && c.color[channel] === 1);
  };
  await writeTheme('#00ff00');
  await config.update('configFile', externalConfig, vscode.ConfigurationTarget.WorkspaceFolder);
  await until(() => hasBrand('green'), 'explicit config outside workspace folders is loaded');
  await writeTheme('#0000ff');
  await until(() => hasBrand('blue'), 'explicit external config changes are watched');
  await fs.unlink(externalConfig);
  await until(async () => {
    const updated = await vscode.commands.executeCommand('vscode.executeDocumentColorProvider', other.uri);
    return !updated.some((c) => other.getText(c.range) === 'brand');
  }, 'deleted explicit config pauses project features');
  await writeTheme('#ff0000');
  await until(() => hasBrand('red'), 'recreated explicit config restores project features');
  await config.update('validate', false, vscode.ConfigurationTarget.WorkspaceFolder);
  await until(() => ownDiagnostics(other).length === 0, 'validation setting clears diagnostics');
  console.log('Editor host passed: completion ranges, CSS hover, live diagnostics, quick fixes, colour picker, multi-root config, external config and live reload.');
}

module.exports = { run };
