/**
 * CSS-first authoring (Tailwind v4 parity): @theme, @utility, @custom-variant,
 * @source, @config, @apply, @variant, theme()/--theme()/--spacing()/--alpha(),
 * @layer mapping, and Tailwind stylesheet conversion.
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, mkdirSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { build } from '../../src/node.js';
import { parseCSS, stringifyCSS, hasCSSDirectives, extractCSSConfig } from '../../src/compiler/directives.js';
import { convertCSS, convertHTML, themeFromCSS } from '../../src/converter/index.js';

function project(files) {
  const dir = mkdtempSync(join(tmpdir(), 'ss-directives-'));
  for (const [name, body] of Object.entries(files)) {
    mkdirSync(join(dir, name, '..'), { recursive: true });
    writeFileSync(join(dir, name), body);
  }
  return dir;
}
const run = (dir, css, extra = {}) => build({ cwd: dir, css, cssFrom: 'src/app.css', output: false, preflight: false, ...extra });
const flat = (s) => s.replace(/\s+/g, ' ');

describe('parser', () => {
  test('round-trips rules, at-rules, comments, strings and nesting', () => {
    const src = '/* c */ @media (min-width: 1px) { .a { content: "}{;"; &:hover { color: red; } } } @import "x";';
    const out = stringifyCSS(parseCSS(src));
    assert.ok(out.includes('content: "}{;"'));
    assert.ok(out.includes('&:hover {'));
    assert.ok(out.includes('@import "x";'));
  });
  test('detects directives but ignores comments', () => {
    assert.equal(hasCSSDirectives('/* @apply p:big */ .a { color: red }'), false);
    assert.equal(hasCSSDirectives('.a { @apply p:big; }'), true);
    assert.equal(hasCSSDirectives('.a { margin: --spacing(2); }'), true);
  });
});

describe('configuration directives', () => {
  test('@theme namespaces map to the theme, and are emitted as variables', async () => {
    const dir = project({ 'src/index.html': '<div visual="bg:brand font-family:display shadow:soft" space="p:gutter" layout="wide:grid"></div>' });
    const r = await run(dir, `@import "senangstart";
@theme {
  --color-brand: #ff6600;
  --spacing-gutter: 22px;
  --font-display: Georgia, serif;
  --shadow-soft: 0 1px 2px rgb(0 0 0 / .2);
  --breakpoint-wide: 1800px;
}
@source "./**/*.html";`);
    assert.deepEqual(r.errors, []);
    const css = flat(r.css);
    assert.ok(css.includes('--color-brand: #ff6600;'));
    assert.ok(css.includes('[visual~="bg:brand"] { background-color: var(--c-brand); }'));
    assert.ok(css.includes('[space~="p:gutter"] { padding: var(--s-gutter); }'));
    assert.ok(css.includes('[visual~="font-family:display"] { font-family: Georgia, serif; }'));
    assert.ok(css.includes('var(--ss-shadow-color, rgb(0 0 0 / .2))'));
    assert.ok(css.includes('@media (min-width: 1800px)'));
  });

  test('@utility (static, functional, with @apply), @custom-variant', async () => {
    const dir = project({ 'src/index.html': '<i visual="glass tab-size:8 card theme-midnight:bg:black"></i><b layout="glass"></b>' });
    const r = await run(dir, `@import "senangstart";
@source "./index.html";
@utility glass { backdrop-filter: blur(12px); }
@utility tab-size-* { tab-size: --value(integer); }
@utility card { @apply p:big rounded:big; color: red; }
@custom-variant theme-midnight (&:where([data-theme=midnight] *));`);
    assert.deepEqual(r.errors, []);
    const css = flat(r.css);
    assert.ok(css.includes('[visual~="glass"] { backdrop-filter: blur(12px); }'));
    assert.ok(css.includes('[layout~="glass"] { backdrop-filter: blur(12px); }'), '@utility works in every attribute');
    assert.ok(css.includes('[visual~="tab-size:8"] { tab-size: 8; }'));
    assert.ok(css.includes('padding: var(--s-big); border-radius: var(--r-big); color: red;'));
    assert.ok(css.includes('[visual~="theme-midnight:bg:black"]:where([data-theme=midnight] *)'));
  });

  test('@source not / inline, @config', async () => {
    const dir = project({
      'src/a.html': '<i visual="bg:red-500"></i>',
      'src/legacy/b.html': '<i visual="bg:blue-500"></i>',
      'cfg/site.config.js': 'export default { theme: { colors: { accent: "#123456" } } };'
    });
    const r = await run(dir, `@import "senangstart";
@config "../cfg/site.config.js";
@source "./**/*.html";
@source not "./legacy/**";
@source inline("visual=bg:accent");`);
    assert.deepEqual(r.errors, []);
    assert.ok(r.css.includes('[visual~="bg:red-500"]'));
    assert.ok(!r.css.includes('[visual~="bg:blue-500"]'));
    assert.ok(r.css.includes('[visual~="bg:accent"]'));
  });

  test('extractCSSConfig reads block-form custom variants', () => {
    const ext = extractCSSConfig('@custom-variant pointer-hover { @media (hover: hover) { @slot; } }');
    assert.equal(ext.variants['pointer-hover'], '@media (hover: hover)');
  });
});

describe('@apply / @variant / functions', () => {
  test('@apply inlines base declarations and nests variants', async () => {
    const r = await run(project({}), `.btn {
  @apply flex items:center p-x:medium bg:primary hover:bg:primary/80 tab:p-x:big dark:text:white !rounded:big;
}`);
    assert.deepEqual(r.errors, []);
    const css = flat(r.css);
    assert.ok(css.includes('.btn { display: flex;'));
    assert.ok(css.includes('border-radius: var(--r-big) !important;'));
    assert.ok(css.includes('&:hover { background-color: color-mix('));
    assert.ok(css.includes('@media (min-width: 768px) { & { padding-left: var(--s-big);'));
    assert.ok(css.includes('@media (prefers-color-scheme: dark) { & { color: var(--c-white);'));
    assert.ok(!css.includes('hoverable'), 'capability fallbacks are dropped');
    assert.ok(css.includes('--c-primary:'), 'theme variables used by @apply are available');
  });

  test('explicit attribute groups and tw() Tailwind classes', async () => {
    const r = await run(project({}), '.a { @apply visual(content:none) tw(px-4 md:py-2 shadow-lg); }');
    assert.deepEqual(r.errors, []);
    const css = flat(r.css);
    assert.ok(css.includes('content: none;'));
    assert.ok(css.includes('padding-left: var(--tw-4);'));
    assert.ok(css.includes('--ss-shadow: 0 10px 15px -3px'));
  });

  test('unknown @apply tokens are errors', async () => {
    const r = await run(project({}), '.a { @apply nope:thing; }');
    assert.equal(r.errors.length, 1);
    assert.match(r.errors[0].message, /@apply nope:thing/);
  });

  test('@variant, theme(), --theme(), --spacing(), --alpha(), @layer mapping', async () => {
    const r = await run(project({}), `@theme { --color-brand: #ff6600; }
@layer components {
  .x {
    color: theme(--color-brand);
    background: theme(colors.red-500 / 50%);
    border-color: --theme(--color-brand / 25%);
    letter-spacing: theme(--tracking-wide);
    margin: --spacing(3);
    outline-color: --alpha(var(--c-primary) / 40%);
    @variant hover { color: black; }
    @variant dark { color: white; }
  }
}`);
    assert.deepEqual(r.errors, []);
    const css = flat(r.css);
    assert.ok(css.includes('@layer senangstart.components'));
    assert.ok(css.includes('color: #ff6600;'));
    assert.ok(css.includes('background: color-mix(in oklab, #EF4444 50%, transparent);'));
    assert.ok(css.includes('border-color: color-mix(in oklab, #ff6600 25%, transparent);'));
    assert.ok(css.includes('letter-spacing: 0.025em;'));
    assert.ok(css.includes('margin: calc(0.25rem * 3);'));
    assert.ok(css.includes('outline-color: color-mix(in oklab, var(--c-primary) 40%, transparent);'));
    assert.ok(css.includes('&:hover { color: black; }'));
    assert.ok(css.includes('@media (prefers-color-scheme: dark) { & { color: white; } }'));
  });
});

describe('Tailwind stylesheet conversion', () => {
  test('convertCSS rewrites imports, @apply, @variant and plugins; keeps CSS-first config', () => {
    const { css, unknown } = convertCSS(`@import "tailwindcss";
@plugin "@tailwindcss/typography";
@theme { --color-brand: #f60; }
/* @apply p-4; */
.btn { @apply px-4 py-2 bg-brand hover:bg-sky-500 md:px-6; }
@variant md { .x { color: red; } }`);
    assert.equal(unknown.size, 0);
    assert.ok(css.startsWith('@import "senangstart";'));
    assert.ok(css.includes("presets: ['prose']"));
    assert.ok(css.includes('/* @apply p-4; */'), 'comments are left alone');
    assert.ok(css.includes('@apply space(p-x:tw-4 p-y:tw-2 tw-md:p-x:tw-6) visual(bg:brand hover:bg:sky-500);'));
    assert.ok(css.includes('@variant tw-md {'));
  });

  test('v3 @tailwind directives collapse to one @senangstart', () => {
    assert.equal(convertCSS('@tailwind base;\n@tailwind components;\n@tailwind utilities;').css.trim(), '@senangstart;');
  });

  test('project @theme tokens and @utility classes convert in markup', () => {
    const theme = themeFromCSS('@theme { --color-brand: #f60; --font-display: X; } @utility glass { a: b; } @utility tab-* { tab-size: --value(integer); }');
    assert.equal(convertHTML('<i class="bg-brand font-display glass tab-4">', { exact: true, theme }), '<i visual="bg:brand font-family:display glass tab:4">');
  });
});
