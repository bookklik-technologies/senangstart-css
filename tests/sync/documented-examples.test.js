import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { compileSource } from '../../src/compiler/index.js';
import { getAllDefinitions } from '../../src/definitions/index.js';

const root = new URL('../../', import.meta.url);

// A generated Markdown page can be perfectly in sync with an invalid definition.
// Exercise the source of each public example, not just the generated snapshots.
function check(snippets) {
  const problems = [];
  for (const [location, html] of snippets) {
    const { errors } = compileSource(html);
    for (const e of errors || []) problems.push(`${location}: ${e.attrType}="${e.raw}" — ${e.message || e.error}`);
  }
  assert.deepEqual(problems, [], problems.join('\n'));
}

test('all utility examples and live previews compile with the default theme', () => {
  const snippets = [];
  for (const d of getAllDefinitions()) {
    for (const [i, e] of (d.examples || []).entries()) snippets.push([`${d.name} example ${i + 1}`, e.code]);
    for (const [i, p] of (d.preview || []).entries()) snippets.push([`${d.name} preview ${i + 1}`, p.html]);
  }
  assert.ok(snippets.length > 0);
  check(snippets);
});

test('the README and both component galleries have compilable HTML snippets', () => {
  const files = ['README.md'];
  for (const dir of ['docs/examples', 'docs/ms/examples']) {
    files.push(...readdirSync(new URL(dir, root)).filter(f => f.endsWith('.md')).map(f => `${dir}/${f}`));
  }
  const snippets = [];
  for (const file of files) {
    const markdown = readFileSync(new URL(file, root), 'utf8');
    for (const block of markdown.matchAll(/^```html[^\n]*\n([\s\S]*?)^```/gm)) {
      snippets.push([`${file}:${markdown.slice(0, block.index).split('\n').length + 1}`, block[1]]);
    }
  }
  assert.ok(snippets.length > 0);
  check(snippets);
});
