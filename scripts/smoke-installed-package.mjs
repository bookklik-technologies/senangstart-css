// Copy into a clean npm project after installing the release tarball. This file
// deliberately resolves imports from that project, not from the repository.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { createRequire } from 'node:module';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { compileSource } from '@bookklik/senangstart-css';
import { build } from '@bookklik/senangstart-css/node';
import { convertHTML } from '@bookklik/senangstart-css/converter';
import vite from '@bookklik/senangstart-css/vite';
import postcss from '@bookklik/senangstart-css/postcss';
import { createLanguageService } from '@bookklik/senangstart-css/language';

const require = createRequire(import.meta.url);
const source = '<main layout="grid" space="p:large"></main>';
const compiled = compileSource(source);
assert.equal(compiled.errors, null);
assert.match(compiled.css, /display: grid/);
assert.equal(require('@bookklik/senangstart-css').compileSource(source).css, compiled.css);
assert.match(convertHTML('<p class="p-4"></p>'), /space="p:medium"/);
assert.equal(vite().name, 'senangstart');
assert.equal(postcss().postcssPlugin, 'senangstart');
const language = createLanguageService();
assert.ok(language.complete('<div space="p:me', 16).some((item) => item.insertText === 'p:medium'));
assert.equal(language.diagnose('<div visual="bg:primry">')[0].replacement, 'bg:primary');
assert.equal(language.colors('<div visual="bg:[#abc]/50">')[0].rgba.alpha, .5);
const manifest = require('@bookklik/senangstart-css/package.json');
const dir = mkdtempSync(join(tmpdir(), 'senang-consumer-'));
try {
  writeFileSync(join(dir, 'page.html'), source);
  const built = await build({ cwd: dir, output: false });
  assert.ok(built.ok);
  assert.match(built.css, /display: grid/);
  const bin = new URL(manifest.bin.senangstart, new URL('./node_modules/@bookklik/senangstart-css/', import.meta.url));
  const { fileURLToPath } = await import('node:url');
  execFileSync(process.execPath, [fileURLToPath(bin), 'build', '-o', 'app.css'], { cwd: dir });
  assert.match(readFileSync(join(dir, 'app.css'), 'utf8'), /display: grid/);
  console.log(`Installed package ${manifest.version} passed on ${process.version}`);
} finally {
  rmSync(dir, { recursive: true, force: true });
}
