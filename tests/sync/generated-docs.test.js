import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { defaultConfig } from '../../src/config/defaults.js';

const root = fileURLToPath(new URL('../../', import.meta.url));

test('generated reference comparison fails for drift beyond the token names', (t) => {
  const fixture = mkdtempSync(join(tmpdir(), 'sscss-docs-'));
  t.after(() => rmSync(fixture, { recursive: true, force: true }));
  mkdirSync(join(fixture, 'scripts'));
  mkdirSync(join(fixture, 'src', 'definitions'), { recursive: true });
  writeFileSync(join(fixture, 'package.json'), '{"type":"module"}');
  cpSync(join(root, 'scripts', 'generate-docs.js'), join(fixture, 'scripts', 'generate-docs.js'));
  writeFileSync(join(fixture, 'src', 'definitions', 'index.js'), `
    export const getAllDefinitions = () => [{
      name: 'background-color', category: 'visual', property: 'visual',
      syntax: 'visual="bg:[color]/[opacity]"', supportsArbitrary: true,
      description: 'Background color', descriptionMs: 'Warna latar',
      values: [{ value: 'primary', css: 'background-color: blue;', description: 'Primary' }]
    }];
  `);
  const run = (...args) => spawnSync(process.execPath, [join(fixture, 'scripts', 'generate-docs.js'), ...args], { encoding: 'utf8' });
  const generated = run();
  assert.equal(generated.status, 0, generated.stderr);
  assert.equal(run('--compare').status, 0);
  const english = join(fixture, 'docs', 'reference', 'visual', 'background-color.md');
  const original = readFileSync(english, 'utf8');
  assert.match(original.split('## Arbitrary Values')[1], /visual="bg:\[color\]\/\[opacity\]"/);
  writeFileSync(english, original.replace('background-color: blue', 'background-color: red'));
  assert.equal(run('--compare', '--locale', 'ms').status, 0);
  const drift = run('--compare');
  assert.equal(drift.status, 1);
  assert.match(drift.stderr, /Out of date:.*background-color\.md/);
  rmSync(english);
  const missing = run('--compare');
  assert.equal(missing.status, 1);
  assert.match(missing.stderr, /Missing:.*background-color\.md/);
});

test('both Natural Scale guides match the default spacing values', () => {
  for (const locale of ['', 'ms']) {
    const guide = readFileSync(join(root, 'docs', locale, 'guide', 'natural-scale.md'), 'utf8');
    const rows = [...guide.matchAll(/^\| `([^`]+)` \| (\d+px) \|/gm)];
    assert.ok(rows.length >= 7, 'expected a spacing table');
    for (const [, name, value] of rows) {
      assert.equal(value, defaultConfig.theme.spacing[name], `${locale || 'en'}: ${name}`);
    }
  }
});
