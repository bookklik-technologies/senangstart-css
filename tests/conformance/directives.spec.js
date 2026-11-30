/**
 * CSS-authoring conformance: a Tailwind v4 stylesheet that uses @theme, @apply
 * (with state / responsive / dark variants), @utility (static + functional),
 * @custom-variant, @variant, theme(), --theme(), --spacing() and --alpha() is
 *   1. compiled by Tailwind, and
 *   2. converted with `sen convert` (convertCSS) and built by SenangStart (build({ css })).
 * The same markup is rendered with both and every computed property of every
 * probe element is compared, at rest, hovered, in dark mode and at a wide viewport.
 */
import { test, expect } from '@playwright/test';
import { compile } from '@tailwindcss/node';
import { convertCSS, convertHTML, themeFromCSS } from '../../src/converter/index.js';
import { build } from '../../src/node.js';

const TAILWIND_CSS = `@import "tailwindcss";
@custom-variant theme-midnight (&:where([data-theme=midnight] *));
@theme {
  --color-brand: oklch(0.65 0.2 40);
  --color-ink: #1f2937;
  --spacing-gutter: 22px;
  --radius-card: 14px;
  --font-display: Georgia, serif;
}
@utility glass { backdrop-filter: blur(12px); background-color: rgb(255 255 255 / 0.4); }
@utility indent-step-* { text-indent: calc(--value(integer) * 1rem); }

@layer components {
  .btn {
    @apply inline-flex items-center gap-2 rounded-lg bg-brand px-4 py-2 font-semibold text-white shadow-md ring-2 ring-brand/30 transition hover:bg-ink focus-visible:ring-4 md:px-6 dark:bg-white dark:text-ink;
    margin-top: --spacing(3);
    border-color: --alpha(var(--color-brand) / 50%);
    letter-spacing: theme(--tracking-wide);
  }
  .card {
    @apply rounded-card bg-white p-gutter shadow-lg ring-1 ring-black/5 sm:p-8;
    font-family: var(--font-display);
    @variant theme-midnight { background-color: var(--color-ink); color: white; }
    @variant hover { box-shadow: 0 0 0 4px --theme(--color-brand / 25%); }
  }
  .stack { @apply flex flex-col space-y-3 divide-y divide-gray-200; }
  .title { @apply text-xl/7 font-display tracking-tight text-ink sm:text-2xl; }
}
`;

const HTML = `<div id="root" data-theme="light">
  <button id="btn" class="btn">Save <span id="icon" class="glass indent-step-2">✓</span></button>
  <article id="card" class="card"><h2 id="title" class="title">Title</h2>
    <ul id="stack" class="stack"><li id="li1">One</li><li id="li2">Two</li><li id="li3">Three</li></ul>
  </article>
  <div data-theme="midnight"><article id="card2" class="card">Midnight</article></div>
</div>`;
// The part of both frameworks' preflight that utilities rely on (border widths/styles, box model)
const RESET = '*,::before,::after{box-sizing:border-box;border:0 solid;margin:0;padding:0}';
const PROBES = ['btn', 'icon', 'card', 'title', 'stack', 'li1', 'li2', 'li3', 'card2'];

async function tailwindPage() {
  // Utilities only (preflight differences are out of scope here; SenangStart builds with preflight: false too)
  const source = TAILWIND_CSS.replace('@import "tailwindcss";', '@import "tailwindcss/theme.css" layer(theme); @import "tailwindcss/utilities.css" layer(utilities);');
  const tw = await compile(source, { base: process.cwd(), onDependency() {} });
  const candidates = [...HTML.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/));
  return `<!doctype html><html><head><style>${RESET}${tw.build(candidates)}</style></head><body>${HTML}</body></html>`;
}

async function senangPage() {
  const { css: converted, unknown } = convertCSS(TAILWIND_CSS);
  expect([...unknown.keys()], 'every @apply class converts').toEqual([]);
  const markup = convertHTML(HTML, { exact: true, theme: themeFromCSS(TAILWIND_CSS) });
  // the converted markup's attribute tokens (no content files in this test)
  const safelist = [...markup.matchAll(/\b(layout|space|visual)="([^"]*)"/g)].map((m) => `${m[1]}=${m[2]}`);
  const r = await build({ cwd: process.cwd(), config: { content: ['.no-sources/**/*.html'], theme: { palette: 'oklch' } }, preflight: false, safelist, css: converted, output: false });
  expect(r.errors.map((e) => e.message)).toEqual([]);
  return { html: `<!doctype html><html><head><style>${RESET}${r.css}</style></head><body>${markup}</body></html>`, converted };
}

async function snapshot(page) {
  return page.evaluate((ids) => {
    const ctx = document.createElement('canvas').getContext('2d');
    const out = {};
    for (const id of ids) {
      const el = document.getElementById(id);
      const cs = getComputedStyle(el);
      const o = {};
      for (let i = 0; i < cs.length; i++) {
        const p = cs[i];
        if (p.startsWith('--') || p === 'transition-property' || p.startsWith('-webkit-')) continue;
        let v = cs.getPropertyValue(p);
        // normalise colour serialisation (oklch/oklab/srgb) through the canvas
        v = v.replace(/(?:oklch|oklab|rgba?|color)\([^()]*\)/g, (c) => { ctx.fillStyle = '#010203'; ctx.fillStyle = c; return ctx.fillStyle; });
        if (p === 'box-shadow') v = v.split(/,(?![^(]*\))/).map((s) => s.trim()).filter((s) => !/^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px|^#000000 0px 0px 0px 0px/.test(s)).join(', ') || 'none';
        o[p] = v;
      }
      out[id] = o;
    }
    return out;
  }, PROBES);
}

// ---- colour-space aware comparison (oklab / oklch / color(srgb) / rgb → sRGB 0-255 + alpha)
function oklabToRgb(L, A, B) {
  const l_ = L + 0.3963377774 * A + 0.2158037573 * B, m_ = L - 0.1055613458 * A - 0.0638541728 * B, s_ = L - 0.0894841775 * A - 1.2914855480 * B;
  const l = l_ ** 3, m = m_ ** 3, sv = s_ ** 3;
  return [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * sv, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * sv, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * sv]
    .map((c) => Math.round(Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(c, 0), 1 / 2.4) - 0.055)) * 255));
}
const COLOR = /(?:oklch|oklab|rgba?|color)\([^()]*\)|#[0-9a-f]{6}\b/gi;
function rgba(t) {
  const n = (t.match(/-?\d*\.?\d+%?/g) || []).map((x) => (x.endsWith('%') ? parseFloat(x) / 100 : parseFloat(x)));
  const alpha = t.includes('/') ? parseFloat(t.split('/')[1]) : 1;
  if (t.startsWith('#')) return [...[1, 3, 5].map((i) => parseInt(t.slice(i, i + 2), 16)), 1];
  if (/^rgba?/.test(t)) return [n[0], n[1], n[2], n.length > 3 ? n[3] : 1];
  if (/^color\(srgb/.test(t)) return [...n.slice(0, 3).map((x) => Math.round(x * 255)), alpha];
  if (/^oklab/.test(t)) return [...oklabToRgb(n[0], n[1], n[2]), alpha];
  if (/^oklch/.test(t)) { const h = (n[2] * Math.PI) / 180; return [...oklabToRgb(n[0], n[1] * Math.cos(h), n[1] * Math.sin(h)), alpha]; }
  return null;
}
function sameColors(x, y) {
  const cx = x.match(COLOR), cy = (y || '').match(COLOR);
  if (!cx || !cy || cx.length !== cy.length || x.replace(COLOR, 'C') !== y.replace(COLOR, 'C')) return false;
  return cx.every((c, i) => { const a = rgba(c), b = rgba(cy[i]); return a && b && a.slice(0, 3).every((v, j) => Math.abs(v - b[j]) <= 3) && Math.abs(a[3] - b[3]) <= 0.02; });
}

function diff(a, b) {
  const bad = [];
  for (const id of Object.keys(a)) {
    for (const p of Object.keys(a[id])) {
      const x = a[id][p], y = b[id][p];
      if (x === y || sameColors(x, y)) continue;
      const nx = x.match(/-?\d*\.?\d+/g), ny = (y || '').match(/-?\d*\.?\d+/g);
      if (nx && ny && nx.length === ny.length && x.replace(/-?\d*\.?\d+/g, 'N') === y.replace(/-?\d*\.?\d+/g, 'N')
        && nx.every((n, i) => Math.abs(parseFloat(n) - parseFloat(ny[i])) <= Math.max(1.5, Math.abs(parseFloat(n)) * 0.01))) continue;
      bad.push(`#${id} ${p}: tailwind=${x} senangstart=${y}`);
    }
  }
  return bad;
}

test('Tailwind CSS-authoring directives: converted stylesheet computes the same styles', async ({ page }) => {
  const tw = await tailwindPage();
  const ss = await senangPage();
  const scenarios = [
    ['rest (narrow)', { width: 500, height: 800 }, 'light', null],
    ['wide viewport (sm/md variants)', { width: 1000, height: 800 }, 'light', null],
    ['dark mode', { width: 500, height: 800 }, 'dark', null],
    ['hover', { width: 500, height: 800 }, 'light', '#btn'],
    ['hover card', { width: 500, height: 800 }, 'light', '#card']
  ];
  for (const [name, viewport, scheme, hover] of scenarios) {
    await page.setViewportSize(viewport);
    await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'reduce' });
    const snap = async (html) => {
      await page.setContent(html);
      await page.addStyleTag({ content: '*{transition:none!important}' });
      if (hover) await page.hover(hover); else await page.mouse.move(0, 790);
      return snapshot(page);
    };
    const a = await snap(tw);
    const b = await snap(ss.html);
    const bad = diff(a, b);
    expect(bad, `${name}:\n${bad.join('\n')}`).toEqual([]);
  }
});
