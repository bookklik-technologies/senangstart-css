import { it } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { setTimeout as delay } from 'node:timers/promises';
import { build } from 'vite';
import senangstart from '../../src/integrations/vite.js';

for (const entry of ['virtual', 'directive']) {
  it(`vite build --watch: ${entry} tracks matching file membership, not output or excluded files`, async () => {
    const root = mkdtempSync(join(tmpdir(), 'sscss-build-watch-'));
    const write = (name, text) => {
      const file = join(root, name);
      mkdirSync(dirname(file), { recursive: true });
      writeFileSync(file, text);
    };
    const imports = entry === 'virtual' ? "import 'virtual:senangstart.css';" : "import './style.css';";
    write('main.js', imports);
    write('style.css', '@senangstart; .own {color: red}');
    write('senangstart.config.json', JSON.stringify({ content: ['./**/*.html', '!./private/**'], preflight: false }));
    write('published/old.html', '<main layout="inline-flex"></main>');
    const completions = [];
    const signals = new Set();
    let css = '', error, watcher;
    async function next(check) {
      const start = Date.now();
      while (!error && !completions.some(check) && Date.now() - start < 6000) await delay(30);
      if (error) throw error;
      assert.ok(completions.some(check), `missing CSS update (${completions.length} bundles)`);
      completions.length = 0;
    }
    try {
      watcher = await build({
        root, configFile: false, logLevel: 'silent',
        plugins: [senangstart(), {
          name: 'capture-output',
          generateBundle(_options, bundle) {
            this.emitFile({ type: 'asset', fileName: 'generated.html', source: '<main layout="inline-flex"></main>' });
            css = Object.values(bundle).filter(item => item.fileName.endsWith('.css')).map(asset => asset.source).join('');
            for (const file of this.getWatchFiles()) if (file.endsWith('/membership') || file.endsWith('\\membership')) signals.add(file);
          }
        }],
        build: { watch: {}, outDir: 'published', emptyOutDir: false, rollupOptions: { input: join(root, 'main.js') } }
      });
      watcher.on('event', async event => {
        if (event.code === 'ERROR') error = event.error;
        if (event.code === 'BUNDLE_END') {
          await event.result.close();
          completions.push(css);
        }
      });
      await next(text => !text.includes('display:inline-flex'));
      // Test exclusions before editing or deleting a watched source: Rollup can
      // legitimately deliver a trailing invalidation for the previous edit.
      write('private/ignored.html', '<main layout="block"></main>');
      write('templates/ignored.txt', '<main layout="block"></main>');
      write('published/new.html', '<main layout="block"></main>');
      await delay(1500);
      assert.ifError(error);
      assert.equal(completions.length, 0, 'ignored additions and output writes must not trigger builds');
      write('templates/nested/page.html', '<main layout="grid"></main>');
      await next(text => text.includes('display:grid') && !text.includes('display:inline-flex'));
      write('main.js', imports + '\nconsole.log(1)');
      await next(text => text.includes('display:grid'));
      write('templates/card.html', '<main layout="flex"></main>');
      await next(text => text.includes('display:grid') && text.includes('display:flex'));
      rmSync(join(root, 'templates/nested/page.html'));
      await next(text => !text.includes('display:grid') && text.includes('display:flex'));
      // A changed config replaces the discovery patterns, including a missing base.
      write('senangstart.config.json', '{"content":["./other/**/*.vue"],"preflight":false}');
      await next(text => !text.includes('display:flex'));
      write('other/First.vue', '<main layout="block"></main>');
      await next(text => text.includes('display:block'));
    } finally {
      await watcher?.close();
      rmSync(root, { recursive: true, force: true });
    }
    assert.equal(signals.size, 1);
    for (const file of signals) assert.equal(existsSync(dirname(file)), false, 'temporary dependency removed on close');
  });
}
