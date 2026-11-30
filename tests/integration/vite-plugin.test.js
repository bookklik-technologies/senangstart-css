/**
 * Vite plugin (src/integrations/vite.js) exercised through Vite's real
 * programmatic API against temp fixture projects.
 */
import { describe, it, before, after } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync, mkdirSync } from 'fs';
import { tmpdir } from 'os';
import { join, dirname } from 'path';
import { build as viteBuild, createServer } from 'vite';
import senangstart, { senangstart as named } from '../../src/integrations/vite.js';

function makeProject(files) {
  const dir = mkdtempSync(join(tmpdir(), 'sscss-vite-'));
  for (const [p, c] of Object.entries(files)) {
    mkdirSync(dirname(join(dir, p)), { recursive: true });
    writeFileSync(join(dir, p), c);
  }
  return dir;
}

const baseFiles = (body) => ({
  'index.html': `<!doctype html><html><body>${body}<script type="module" src="/main.js"></script></body></html>`,
  'main.js': "import 'virtual:senangstart.css';\n",
  'senangstart.config.json': JSON.stringify({ content: ['./index.html', './src/**/*.js'], preflight: false })
});

async function buildProject(root, pluginOptions = {}) {
  const out = await viteBuild({
    root,
    configFile: false,
    logLevel: 'silent',
    plugins: [senangstart(pluginOptions)],
    build: { write: false, outDir: 'dist', minify: true }
  });
  const outputs = Array.isArray(out) ? out.flatMap(o => o.output) : out.output;
  return outputs.filter(o => o.type === 'asset' && o.fileName.endsWith('.css')).map(o => String(o.source)).join('\n');
}

describe('vite plugin', () => {
  const dirs = [];
  after(() => { for (const d of dirs) rmSync(d, { recursive: true, force: true }); });

  it('exports a default and a named factory returning a pre plugin', () => {
    assert.equal(senangstart, named);
    const p = senangstart();
    assert.equal(p.name, 'senangstart');
    assert.equal(p.enforce, 'pre');
  });

  it('build: virtual:senangstart.css emits a minified CSS asset with utility rules', async () => {
    const root = makeProject(baseFiles('<div space="p:big" layout="flex" visual="bg:primary">x</div>'));
    dirs.push(root);
    const css = await buildProject(root);
    assert.ok(css.includes('[space~="p:big"]') || css.includes('[space~=p\\:big]'), 'space utility present');
    assert.ok(css.includes('display:flex'), 'minified by Vite');
    assert.ok(!css.includes('\n  '), 'no pretty-printed indentation');
  });

  it('build: CSS files with @theme / @utility / @apply are processed as a whole', async () => {
    const root = makeProject({
      ...baseFiles('<div visual="bg:brand glass">x</div>'),
      'main.js': "import './src/app.css';\n",
      'src/app.css': '@import "senangstart";\n@theme { --color-brand: #ff6600; }\n@utility glass { backdrop-filter: blur(12px); }\n.btn { @apply p:big hover:bg:brand; }\n'
    });
    dirs.push(root);
    const css = await buildProject(root);
    assert.ok(css.includes('--c-brand:#ff6600') || css.includes('--c-brand: #ff6600'), 'theme token');
    assert.ok(/backdrop-filter:blur\(12px\)/.test(css), '@utility');
    assert.ok(/\.btn\{padding:var\(--s-big\)/.test(css), '@apply base declarations');
    assert.ok(!/@apply|@utility|@theme/.test(css), 'directives consumed');
  });

  it('build: @import "senangstart" / @senangstart; directives are replaced in CSS files', async () => {
    const root = makeProject({
      ...baseFiles('<div layout="grid" visual="bg:primary">x</div>'),
      'main.js': "import './src/app.css';\n",
      'src/app.css': '@import "senangstart";\n.own { color: red }\n',
      'src/widget.js': 'export const w = `<i space="m:small"></i>`;'
    });
    dirs.push(root);
    const css = await buildProject(root);
    assert.ok(css.includes('display:grid'));
    assert.ok(css.includes('m:small'), 'scans JS content files too');
    assert.ok(css.includes('.own{color:red}'), 'rest of the file preserved');
    assert.ok(!css.includes('senangstart"'), 'directive removed');
  });

  it('build: comments and quoted content cannot consume the real CSS directive', async () => {
    const root = makeProject({
      ...baseFiles('<div layout="grid">x</div>'),
      'main.js': "import './src/app.css';",
      'src/app.css': `/* @senangstart; */
        .sample::after { content: "@senangstart;" }
        @import url('senangstart');
        @senangstart;`
    });
    dirs.push(root);
    const css = await buildProject(root);
    assert.equal((css.match(/display:grid/g) || []).length, 1);
    assert.match(css, /content:["']@senangstart;["']/);
  });

  it('build: commented-out directives do not trigger a build', async () => {
    const root = makeProject({
      ...baseFiles('<div space="p:definitely-not-a-size">x</div>'),
      'main.js': "import './src/app.css';",
      'src/app.css': '/* @import "senangstart"; */ .sample { color: red }'
    });
    dirs.push(root);
    const css = await buildProject(root);
    assert.match(css, /\.sample\{color:red}/);
  });

  it('build: an invalid token fails the build; ignoreInvalid downgrades it', async () => {
    const root = makeProject(baseFiles('<div space="p:definitely-not-a-size">x</div><p layout="flex"></p>'));
    dirs.push(root);
    await assert.rejects(() => buildProject(root), /invalid token|definitely-not-a-size/);
    const css = await buildProject(root, { ignoreInvalid: true });
    assert.ok(css.includes('display:flex'));
  });

  it('build --watch: watches scanned files even if an invalid token fails the first build', async () => {
    const root = makeProject({
      ...baseFiles(''),
      'views/page.html': '<main space="p:definitely-not-a-size"></main>',
      'senangstart.config.json': '{"content":["./views/**/*.html"],"preflight":false}'
    });
    dirs.push(root);
    const watcher = await viteBuild({
      root, configFile: false, logLevel: 'silent', plugins: [senangstart()],
      build: { watch: {}, write: false }
    });
    try {
      await new Promise((resolve, reject) => {
        let fixed = false;
        const timer = setTimeout(() => reject(new Error('no rebuild after correcting the scan-only file')), 4000);
        watcher.on('event', event => {
          if (event.code === 'ERROR') {
            if (fixed || !/invalid token/.test(event.error.message)) {
              clearTimeout(timer);
              reject(event.error);
            } else {
              fixed = true;
              setTimeout(() => writeFileSync(join(root, 'views/page.html'), '<main layout="grid"></main>'), 150);
            }
          } else if (event.code === 'BUNDLE_END') {
            clearTimeout(timer);
            event.result.close().then(() => fixed ? resolve() : reject(new Error('expected initial failure')), reject);
          }
        });
      });
    } finally {
      await watcher.close();
    }
  });

  it('dev: content rebuilds retain the most recently loaded ESM config', async () => {
    const root = makeProject({
      'index.html': '<main layout="block"></main>',
      'senangstart.config.mjs': 'export default { preflight: false, safelist: ["flex"] };'
    });
    dirs.push(root);
    const server = await createServer({
      root, configFile: false, logLevel: 'silent', plugins: [senangstart()],
      server: { middlewareMode: true, ws: false }, appType: 'custom',
      optimizeDeps: { noDiscovery: true, include: [] }
    });
    try {
      const css = async () => (await server.transformRequest('/__senangstart.css')).code;
      const waitFor = async pattern => {
        const deadline = Date.now() + 4000;
        let code;
        do {
          code = await css();
          if (pattern.test(code)) return code;
          await new Promise(resolve => setTimeout(resolve, 25));
        } while (Date.now() < deadline);
        assert.match(code, pattern);
      };
      assert.match(await css(), /display: flex/);
      writeFileSync(join(root, 'index.html'), '<main layout="inline-block"></main>');
      // This builds once with the cached module before the config edit.
      await waitFor(/display: inline-block/);
      writeFileSync(join(root, 'senangstart.config.mjs'), 'export default { preflight: false, safelist: ["grid"] };');
      await waitFor(/display: grid/);
      writeFileSync(join(root, 'index.html'), '<main layout="inline-flex"></main>');
      const final = await waitFor(/display: inline-flex/);
      assert.match(final, /display: grid/);
      assert.doesNotMatch(final, /display: flex;/);
    } finally {
      await server.close();
    }
  });

  it('dev: recovers without a restart when an initially throwing ESM config factory is fixed', async () => {
    const root = makeProject({
      'index.html': '<main layout="grid"></main>',
      'senangstart.config.mjs': 'export default () => { throw Error("unfinished config"); };'
    });
    dirs.push(root);
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [senangstart()],
      server: { middlewareMode: true, ws: false },
      appType: 'custom',
      optimizeDeps: { noDiscovery: true, include: [] }
    });
    try {
      await assert.rejects(() => server.transformRequest('/__senangstart.css'), /unfinished config/);
      await assert.rejects(() => server.transformRequest('/__senangstart.css'), /unfinished config/);
      writeFileSync(join(root, 'senangstart.config.mjs'), 'export default { content: ["./index.html"], preflight: false };');
      const { code } = await server.transformRequest('/__senangstart.css');
      assert.match(code, /display: grid/);
    } finally {
      await server.close();
    }
  });

  it('dev: config edits rebuild a project that initially has no matching sources', async () => {
    const root = makeProject({
      'senangstart.config.json': JSON.stringify({ content: ['./views/**/*.vue'], preflight: false })
    });
    dirs.push(root);
    const server = await createServer({
      root,
      configFile: false,
      logLevel: 'silent',
      plugins: [senangstart()],
      server: { middlewareMode: true, ws: false },
      appType: 'custom',
      optimizeDeps: { noDiscovery: true, include: [] }
    });
    try {
      await server.transformRequest('/__senangstart.css');
      await new Promise(resolve => setTimeout(resolve, 150));
      writeFileSync(join(root, 'senangstart.config.json'), JSON.stringify({
        content: ['./views/**/*.vue'], preflight: false, safelist: ['flex']
      }));
      const deadline = Date.now() + 6000;
      let code = '';
      while (Date.now() < deadline) {
        code = (await server.transformRequest('/__senangstart.css')).code;
        if (code.includes('display: flex')) break;
        await new Promise(resolve => setTimeout(resolve, 50));
      }
      assert.ok(code.includes('display: flex'), 'config safelist applied after an empty initial build');
    } finally {
      await server.close();
    }
  });

  describe('dev server', () => {
    let root;
    let server;
    const sent = [];

    before(async () => {
      root = makeProject({ ...baseFiles('<div space="p:big">x</div>'), 'src/app.css': '@senangstart;\n.mine { color: red }\n' });
      dirs.push(root);
      server = await createServer({
        root,
        configFile: false,
        logLevel: 'silent',
        plugins: [senangstart()],
        server: { middlewareMode: true, ws: false, watcher: { usePolling: false } },
        appType: 'custom',
        optimizeDeps: { noDiscovery: true, include: [] }
      });
      const record = (payload) => { sent.push(payload); };
      const hot = server.environments?.client?.hot;
      if (hot) {
        const orig = hot.send.bind(hot);
        hot.send = (...a) => { record(a[0]); return orig(...a); };
      }
      const origWs = server.ws.send.bind(server.ws);
      server.ws.send = (...a) => { record(a[0]); return origWs(...a); };
    });
    after(async () => { if (server) await server.close(); });

    async function loadCss() {
      // Import the CSS module the way a browser would (as a JS style module)
      const res = await server.transformRequest('/__senangstart.css');
      return res.code;
    }

    async function waitFor(fn, ms = 6000) {
      const start = Date.now();
      while (Date.now() - start < ms) {
        if (await fn()) return true;
        await new Promise(r => setTimeout(r, 50));
      }
      return false;
    }

    it('serves virtual:senangstart.css', async () => {
      const resolved = await server.pluginContainer.resolveId('virtual:senangstart.css');
      assert.equal(resolved.id, '/__senangstart.css');
      const code = await loadCss();
      assert.ok(code.includes('p:big'));
      const directive = (await server.transformRequest('/src/app.css')).code;
      assert.ok(directive.includes('p:big') && directive.includes('.mine'), 'directive CSS file expanded in dev');
    });

    it('content change → CSS HMR update (not a full reload)', async () => {
      sent.length = 0;
      writeFileSync(join(root, 'index.html'), baseFiles('<div space="p:big" visual="bg:primary">x</div>')['index.html']);
      const updatedPaths = () => sent.filter(p => p && p.type === 'update').flatMap(p => p.updates.map(u => u.path));
      const ok = await waitFor(() => {
        const ps = updatedPaths();
        return ps.some(p => p.includes('__senangstart.css')) && ps.some(p => p.includes('/src/app.css'));
      });
      assert.ok(ok, `expected an HMR update, got ${JSON.stringify(sent.map(p => p && p.type))}`);
      const paths = updatedPaths();
      assert.ok(paths.some(p => p.includes('__senangstart.css')), 'update targets the virtual CSS module');
      assert.ok(paths.some(p => p.includes('/src/app.css')), 'update targets the directive CSS file');
      assert.ok(!sent.some(p => p && p.type === 'full-reload' && /senangstart/.test(JSON.stringify(p))), 'no senangstart-triggered full reload');
      const code = await loadCss();
      assert.ok(code.includes('bg:primary'), 'new utility present after update');
    });

    it('new content file matching a glob is picked up', async () => {
      sent.length = 0;
      mkdirSync(join(root, 'src'), { recursive: true });
      writeFileSync(join(root, 'src', 'comp.js'), 'export default `<b layout="grid"></b>`;');
      const ok = await waitFor(async () => (await loadCss()).includes('display: grid'));
      assert.ok(ok, 'grid utility appears after adding a content file');
    });

    it('config change rebuilds with a fresh config', async () => {
      writeFileSync(join(root, 'senangstart.config.json'), JSON.stringify({ content: ['./index.html', './src/**/*.js'], preflight: false, safelist: ['visual=bg:danger'] }));
      const ok = await waitFor(async () => (await loadCss()).includes('bg:danger'));
      assert.ok(ok, 'safelist from edited config applied');
    });
  });
});
