/**
 * Every documentation ```html fence renders a live preview unless it is marked
 * ```html no-preview (docs/.vitepress/preview.js). This test keeps that promise:
 *  - previewed snippets are standalone fragments that compile without diagnostics;
 *  - opted-out snippets really can't run on their own (no silent opt-outs);
 *  - every utility reference page has at least one preview.
 */
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { compileSource } from '../../src/compiler/index.js';
import { getAllDefinitions } from '../../src/definitions/index.js';
import { parseSource } from '../../src/compiler/parser.js';
import { tokenizeAll } from '../../src/compiler/tokenizer.js';
import { mergeConfig } from '../../src/config/defaults.js';
import { generateDeclarations } from '../../src/engine/index.js';
import { prefixesFromSyntax } from '../../src/engine/registry.js';
import { isResponsiveSnippet, parseFenceInfo, previewDocument, renderPreview } from '../../docs/.vitepress/preview.js';

const root = fileURLToPath(new URL('../../', import.meta.url));
const docsDir = join(root, 'docs');

function markdownFiles(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    if (name.startsWith('.') || name === 'public' || name === 'node_modules') continue;
    const path = join(dir, name);
    if (statSync(path).isDirectory()) out.push(...markdownFiles(path));
    else if (name.endsWith('.md')) out.push(path);
  }
  return out;
}

/** All fences of a markdown string: { info, code, line }. */
function fences(markdown) {
  const out = [];
  for (const m of markdown.matchAll(/^(`{3,})([^\n]*)\n([\s\S]*?)^\1[ \t]*$/gm)) {
    out.push({ info: m[2], code: m[3], line: markdown.slice(0, m.index).split('\n').length });
  }
  return out;
}

// Reasons a fragment cannot run as a standalone preview.
const STANDALONE_BLOCKERS = [
  [/<!doctype|<(?:html|head|body|script|link|style|meta)[\s>/]/i, 'document-level or script markup'],
  [/\bclass\s*=/, 'class-based (e.g. Tailwind) markup'],
  [/\{\{|<\?|@(?:if|foreach|vite|yield)\b/, 'template syntax'],
  [/\bon[a-z]+\s*=/i, 'inline event handler'],
  [/…/, 'elided content'],
  [/^\s*<!--[^]*?-->\s*$/, 'comment only']
];
const VOID = new Set(['area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta', 'source', 'track', 'wbr']);
const SVG_SELF_CLOSING = /\/\s*$/;

/** Opening/closing tags must balance, and comments must not sit inside a tag. */
function malformed(code) {
  const html = code.replace(/<!--[^]*?-->/g, '');
  if (/<[a-z][^>]*<!--/i.test(code)) return 'comment inside a tag';
  const stack = [];
  for (const m of html.matchAll(/<\/?([a-zA-Z][\w-]*)([^>]*)>/g)) {
    const name = m[1].toLowerCase();
    if (m[0].startsWith('</')) {
      if (stack.pop() !== name) return `unexpected </${name}>`;
    } else if (!VOID.has(name) && !SVG_SELF_CLOSING.test(m[2])) {
      stack.push(name);
    }
  }
  return stack.length ? `unclosed <${stack.at(-1)}>` : null;
}

const blockers = (code) => {
  const found = STANDALONE_BLOCKERS.filter(([re]) => re.test(code)).map(([, why]) => why);
  const bad = malformed(code);
  return bad ? [...found, `malformed markup (${bad})`] : found;
};
const usesSenangStart = (code) => /\s(?:layout|space|visual)\s*=/.test(code);

const files = markdownFiles(docsDir);
const all = files.flatMap((file) => fences(readFileSync(file, 'utf8'))
  .map((f) => ({ ...f, where: `${relative(root, file)}:${f.line}`, ...parseFenceInfo(f.info) }))
  .filter((f) => f.lang === 'html'));

test('documentation has HTML fences to preview', () => {
  assert.ok(all.filter((f) => f.preview).length > 300, 'expected the docs to contain previewed snippets');
});

test('every previewed snippet is a standalone fragment that compiles without diagnostics', () => {
  const problems = [];
  for (const f of all.filter((x) => x.preview)) {
    const why = blockers(f.code);
    if (why.length) problems.push(`${f.where}: ${why.join(', ')} — mark the fence \`html no-preview\` or rewrite it`);
    else if (!usesSenangStart(f.code)) problems.push(`${f.where}: no layout/space/visual attribute to demonstrate`);
    const { errors } = compileSource(f.code);
    for (const e of errors || []) problems.push(`${f.where}: ${e.attrType}="${e.raw}" — ${e.message || e.error}`);
  }
  assert.deepEqual(problems, [], `\n${problems.join('\n')}`);
});

test('no-preview is reserved for snippets that genuinely cannot render standalone', () => {
  const problems = [];
  for (const f of all.filter((x) => x.optOut)) {
    if (blockers(f.code).length || !usesSenangStart(f.code)) continue;
    const { errors } = compileSource(f.code);
    // Snippets that need a custom theme/config are legitimately code-only.
    if (errors?.length) continue;
    // Generated syntax lists on reference pages: the page's designed previews show them.
    if (/docs\/(?:ms\/)?reference\/(?:layout|space|visual)\//.test(f.where.replace(/\\/g, '/'))) continue;
    problems.push(`${f.where}: renders fine — remove no-preview`);
  }
  assert.deepEqual(problems, [], `\n${problems.join('\n')}`);
});

test('every utility reference page shows at least one live preview, in both locales', () => {
  const missing = [];
  for (const d of getAllDefinitions()) {
    for (const base of ['docs/reference', 'docs/ms/reference']) {
      const path = join(root, base, d.category, `${d.name}.md`);
      const previewed = fences(readFileSync(path, 'utf8')).some((f) => parseFenceInfo(f.info).preview);
      if (!previewed) missing.push(relative(root, path));
    }
  }
  assert.deepEqual(missing, []);
});

test('preview markup isolates the snippet and only offers widths for responsive code', () => {
  const code = '<div layout="flex tab:grid" space="p:medium">"quotes" & <b>tags</b></div>';
  const html = renderPreview(code, { base: '/senangstart-css/' });
  assert.match(html, /<iframe class="ss-preview__frame"[^>]+srcdoc="/);
  assert.match(html, / v-pre>/, 'Vue must not interpolate snippet content');
  assert.ok(!html.slice(html.indexOf('srcdoc=')).includes('<b>'), 'srcdoc content must be attribute-escaped');
  assert.match(html, /data-ss-width="768"/);
  assert.doesNotMatch(renderPreview('<div layout="flex">x</div>'), /data-ss-width/);
  assert.match(renderPreview('<p visual="bold">x</p>', { lang: 'ms' }), /Pratonton/);
  const doc = previewDocument(code, { base: '/senangstart-css/' });
  assert.match(doc, /<script src="\/senangstart-css\/assets\/senangstart-css\.min\.js"><\/script>/);
  assert.match(doc, /"darkMode":"selector"/);
  assert.ok(doc.includes(code));
  for (const token of ['tab:p:big', 'max-lap:hidden', 'tab-lap:flex', 'tw-md:p:tw-4']) {
    assert.ok(isResponsiveSnippet(`<div space="${token}">`), token);
  }
  assert.ok(!isResponsiveSnippet('<div visual="table:auto">Tab: stop</div>'));
  assert.deepEqual(parseFenceInfo('html no-preview {1,3}'), { lang: 'html', preview: false, optOut: true, info: 'html {1,3}' });
});

// Definitions that document variants rather than a utility of their own.
const VARIANT_DEFINITIONS = new Set(['state-prefixes']);

test('every reference preview demonstrates the utility its page documents', () => {
  const config = mergeConfig({}, { silent: true });
  const missing = [];
  for (const d of getAllDefinitions()) {
    if (VARIANT_DEFINITIONS.has(d.name)) continue;
    const values = new Set((d.values || []).map((v) => v.value ?? v.property));
    const prefixes = prefixesFromSyntax(d.syntax, d.property);
    const tokens = tokenizeAll(parseSource(d.preview.map((x) => x.html).join('\n')), config);
    const demonstrated = tokens.some((t) => {
      if (t.attrType !== d.property) return false;
      // Registry entries shared by several pages (text:center lives on the text: prefix)
      // still count when the token's value is one this page documents.
      if (generateDeclarations(t, config).entry?.id === d.name) return true;
      const bare = t.raw.split(':').slice(-2).join(':');
      return values.has(bare) || prefixes.some((pre) => bare.startsWith(`${pre}:`) && values.has(bare.slice(pre.length + 1)));
    });
    if (!demonstrated) missing.push(`${d.category}/${d.name}`);
  }
  assert.deepEqual(missing, [], `previews never use their own utility:\n${missing.join('\n')}`);
});
