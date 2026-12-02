/**
 * Regression: `vite build --watch` could reuse a stale directive transform.
 *
 * When the config changes while a watch rebuild is in flight, Rollup marks the
 * *old* cache stale, then replaces it with the in-flight build's cache — which
 * still holds CSS generated from the previous config. The next build reuses
 * that transform unless the plugin opts its CSS modules out of the cache.
 * This reproduces that state deterministically: build, change the config,
 * rebuild with the first build's cache.
 */
import { it } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { rollup } from 'rollup';
import senangstart from '../../src/integrations/vite.js';

it('build: cached directive CSS is regenerated after a config change', async () => {
  const root = mkdtempSync(join(tmpdir(), 'sscss-transform-cache-'));
  const write = (name, text) => writeFileSync(join(root, name), text);
  try {
    write('style.css', '@senangstart; .own {color: red}');
    write('a.html', '<main layout="flex"></main>');
    write('b.html', '<main layout="grid"></main>');
    write('senangstart.config.json', '{"content":["./a.html"],"preflight":false}');

    const plugin = senangstart();
    plugin.configResolved({ root, command: 'build', logger: console, build: { outDir: 'dist', rollupOptions: {} } });
    const cssAsModule = { name: 'css-as-module', transform: (code, id) => id.endsWith('.css') ? `export default ${JSON.stringify(code)};` : null };
    const run = async cache => {
      const bundle = await rollup({ input: join(root, 'style.css'), plugins: [plugin, cssAsModule], cache });
      const { output } = await bundle.generate({ format: 'es' });
      await bundle.close();
      return { css: output[0].code, cache: bundle.cache };
    };

    const first = await run(undefined);
    assert.ok(first.css.includes('display: flex') || first.css.includes('display:flex'));

    write('senangstart.config.json', '{"content":["./b.html"],"preflight":false}');
    const second = await run(first.cache);
    assert.match(second.css, /display: ?grid/, 'uses the new config');
    assert.doesNotMatch(second.css, /display: ?flex/, 'no CSS from the previous config');
  } finally {
    rmSync(root, { recursive: true, force: true });
  }
});
