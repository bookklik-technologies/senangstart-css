import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { URL } from 'node:url';
import { createProjectManager } from '../../editors/vscode/projects.cjs';

async function fixture(t) {
  const root = await mkdtemp(join(tmpdir(), 'senang-editor-projects-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'extension/dist'), { recursive: true });
  const language = new URL('../../src/language/service.js', import.meta.url).href;
  const config = new URL('../../src/cli/lib/config-loader.js', import.meta.url).href;
  await writeFile(join(root, 'extension/dist/runtime.mjs'), `export { createLanguageService } from ${JSON.stringify(language)}; export { loadConfig } from ${JSON.stringify(config)};`);
  const logs = [];
  const manager = createProjectManager(join(root, 'extension'), (message) => logs.push(message));
  const get = (file, options = {}) => manager.get({ root, file, trusted: true, ...options });
  return { root, manager, get, logs };
}

test('editor resolves the nearest config independently for monorepo projects', async (t) => {
  const { root, get } = await fixture(t);
  const nested = join(root, 'packages/nested');
  await mkdir(join(nested, 'src'), { recursive: true });
  await writeFile(join(root, 'senangstart.config.json'), JSON.stringify({ theme: { colors: { brand: '#abc' } } }));
  await writeFile(join(nested, 'senangstart.config.cjs'), 'module.exports = { prefix: "nested", theme: { colors: { brand: "#def" } } };');
  const parent = await get(join(root, 'index.html'));
  const child = await get(join(nested, 'src/index.html'));
  assert.equal(parent.config.theme.colors.brand, '#abc');
  assert.equal(child.config.theme.colors.brand, '#def');
  assert.equal(child.config.prefix, 'nested');
});

test('editor invalidation reloads changed CommonJS configs and handles deletion', async (t) => {
  const { root, manager, get } = await fixture(t);
  const config = join(root, 'senangstart.config.cjs');
  await writeFile(config, 'module.exports = { prefix: "first" };');
  assert.equal((await get(join(root, 'index.html'))).config.prefix, 'first');
  await writeFile(config, 'module.exports = { prefix: "second" };');
  manager.clear();
  assert.equal((await get(join(root, 'index.html'))).config.prefix, 'second');
  await rm(config);
  manager.clear();
  assert.equal((await get(join(root, 'index.html'))).config.prefix, '');
});

test('untrusted workspaces never execute local config or local packages', async (t) => {
  const { root, get } = await fixture(t);
  await writeFile(join(root, 'senangstart.config.cjs'), 'throw new Error("workspace config must not execute")');
  const service = await get(join(root, 'index.html'), { trusted: false });
  assert.equal(service.config.prefix, '');
  assert.ok(service.complete('<div space="p:me', 16).some((c) => c.label === 'medium'));
});

test('invalid explicit config pauses features and records a useful error', async (t) => {
  const { root, get, logs } = await fixture(t);
  const service = await get(join(root, 'index.html'), { configFile: 'missing.json' });
  assert.equal(service, null);
  assert.ok(logs.some((log) => log.includes('missing.json')));
});

test('editor prefers the installed public language/config APIs', async (t) => {
  const { root, get } = await fixture(t);
  const installed = join(root, 'node_modules/@bookklik/senangstart-css');
  await mkdir(installed, { recursive: true });
  await writeFile(join(installed, 'package.json'), JSON.stringify({ type: 'module', exports: { './language': './language.js', './node': './node.js' } }));
  await writeFile(join(installed, 'language.js'), 'export function createLanguageService(config) { return { installed: true, config }; }');
  await writeFile(join(installed, 'node.js'), 'export async function loadConfig() { return { config: { prefix: "installed" } }; }');
  const service = await get(join(root, 'index.html'));
  assert.equal(service.installed, true);
  assert.equal(service.config.prefix, 'installed');
});
