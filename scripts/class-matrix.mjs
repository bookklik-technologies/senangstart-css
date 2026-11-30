/**
 * Exhaustive Tailwind v4 → SenangStart computed-style matrix.
 *
 * Every class from Tailwind's design system (variants excluded) is rendered on
 * its own element twice in Chromium: once with Tailwind's CSS, once converted
 * (exact mode) with SenangStart's CSS. For each element (and its first two
 * children, for space-x / divide-x), the computed properties that differ from an
 * unstyled baseline are collected per framework and compared.
 *
 *   node scripts/class-matrix.mjs                     # summary
 *   node scripts/class-matrix.mjs --list              # every mismatch
 *   node scripts/class-matrix.mjs --filter '^shadow'  # subset
 *   node scripts/class-matrix.mjs --json out.json
 *   node scripts/class-matrix.mjs --min 100          # exit 1 below 100 %
 *   node scripts/class-matrix.mjs --browser firefox  # or webkit (default chromium)
 */
/* global document, getComputedStyle */
import { writeFileSync } from 'node:fs';
import { chromium, firefox, webkit } from '@playwright/test';
import { compile, __unstable__loadDesignSystem } from '@tailwindcss/node';
import { convertClasses } from '../src/converter/index.js';
import { compileSource } from '../src/index.js';

const args = process.argv.slice(2);
const opt = (n) => { const i = args.indexOf(n); return i >= 0 ? args[i + 1] : null; };
const LIST = args.includes('--list');
const FILTER = opt('--filter') ? new RegExp(opt('--filter')) : null;
const JSON_OUT = opt('--json');
const CHUNK = 1500;

const ds = await __unstable__loadDesignSystem('@import "tailwindcss";', { base: process.cwd() });
// Single classes plus combinations whose declarations must compose.
const COMBOS = [
  'shadow-lg ring-2 ring-blue-500', 'shadow-lg shadow-red-500/40', 'ring-2 ring-offset-2 ring-blue-500 ring-offset-red-500',
  'inset-shadow-sm inset-ring-2 inset-ring-red-500 shadow-md', 'blur-sm brightness-50 grayscale', 'backdrop-blur-sm backdrop-saturate-150 backdrop-brightness-75',
  'drop-shadow-lg drop-shadow-red-500', 'text-shadow-lg text-shadow-red-500/50', 'bg-linear-to-r from-red-500 to-blue-500',
  'bg-linear-45 from-red-500 via-green-500 to-blue-500', 'bg-radial from-red-500 to-blue-500', 'bg-conic-90 from-red-500 to-blue-500',
  'bg-linear-to-r from-red-500 from-10% to-blue-500 to-90%', 'translate-x-4 rotate-45 scale-110', 'skew-x-6 rotate-x-12 -translate-y-2',
  'mask-b-from-50% mask-t-from-50%', 'mask-radial-from-20% mask-radial-to-80% mask-radial-at-top mask-circle',
  'mask-linear-45 mask-linear-from-20% mask-linear-to-80%', 'mask-conic-from-50% mask-conic-to-75%', 'border-2 border-dashed border-red-500',
  'divide-y-2 divide-dashed divide-red-500', 'flex flex-row-reverse space-x-4 space-x-reverse', 'snap-x snap-mandatory',
  'font-bold text-lg/7 tracking-tight', 'flex items-center justify-between gap-4', 'grid grid-cols-3 col-span-2',
  'outline-2 outline-dashed outline-offset-2 outline-red-500', 'ring-2', 'border-t-4 border-x-2 border-dotted border-blue-500'
];
// Arbitrary values ([..] and (--var)) — not part of getClassList()
const ARBITRARY = [
  'w-[350px]', 'h-[calc(100%-2rem)]', 'max-w-[40rem]', 'min-h-[50vh]', 'size-[3.5rem]', 'p-[13px]', 'px-[2vw]', '-mt-[7px]', 'gap-[1.25rem]',
  'top-[3px]', '-left-[10%]', 'inset-[5%]', 'z-[60]', 'order-[13]', 'basis-[30%]', 'grow-[2]', 'flex-[2_2_0%]',
  'grid-cols-[200px_1fr]', 'grid-rows-[auto_1fr_auto]', 'col-[2/4]', 'row-span-[3]', 'auto-cols-[minmax(0,2fr)]',
  'bg-[#1da1f2]', 'bg-[rgb(10_20_30)]', 'bg-[url(/x.png)]', 'bg-[length:20px_20px]', 'bg-[position:10%_20%]', 'text-[#bada55]', 'text-[22px]',
  'text-[length:1.3rem]', 'text-[color:var(--brand)]', 'font-[Inter]', 'font-[650]', 'leading-[1.7]', 'tracking-[0.2em]', '-tracking-[0.01em]',
  'border-[3px]', 'border-[#ccc]', 'border-t-[6px]', 'rounded-[12px]', 'rounded-t-[1rem]', 'shadow-[0_0_0_3px_red]', 'shadow-[0_4px_8px_rgb(0_0_0/0.2)]',
  'ring-[3px]', 'ring-[#f00]', 'opacity-[0.33]', 'blur-[3px]', 'brightness-[1.3]', 'drop-shadow-[0_2px_2px_red]', 'backdrop-blur-[6px]',
  'rotate-[17deg]', 'translate-x-[13px]', '-translate-y-[50%]', 'scale-[1.15]', 'skew-x-[7deg]', 'origin-[20%_80%]',
  'duration-[1234ms]', 'delay-[50ms]', 'ease-[cubic-bezier(0.1,0.7,1,0.1)]', 'aspect-[4/3]', 'columns-[3]', 'line-clamp-[4]',
  'outline-[3px]', 'outline-offset-[5px]', 'decoration-[3px]', 'underline-offset-[6px]', 'indent-[2em]', 'fill-[#123456]', 'stroke-[3]',
  'p-(--gutter)', 'w-(--sidebar)', 'bg-(--brand)', 'text-(length:--size)', 'mask-[url(/m.svg)]', 'will-change-[top]', "content-['x']",
  'list-[upper-roman]', 'object-[25%_75%]', 'perspective-[750px]', 'cursor-[crosshair]', 'scroll-mt-[72px]', 'space-x-[18px]', 'divide-x-[3px]',
  'from-[#f00] to-[#00f] bg-linear-to-r', 'bg-linear-[25deg] from-red-500 to-blue-500', '[mask-type:luminance]', '[--x:1px] w-(--x)'
];
let classes = [...ds.getClassList().map(([n]) => n), ...COMBOS, ...ARBITRARY];
if (FILTER) classes = classes.filter((c) => FILTER.test(c));

// Convert every class; group SenangStart attributes per class.
const converted = classes.map((cls) => {
  const res = convertClasses(cls, { exact: true });
  const attrs = {};
  for (const k of ['layout', 'space', 'visual']) if (res[k].length) attrs[k] = res[k];
  return { cls, attrs };
});

const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;');
const cell = (i, attrHtml) => `<div class="cell"><div id="e${i}" ${attrHtml}><span>a</span><span>b</span></div></div>`;
const shell = (css, body) => `<!doctype html><html><head><meta charset="utf-8"><style>
.cell{width:400px;height:60px;position:relative;overflow:hidden;font-size:16px;line-height:1.5;font-family:Arial,sans-serif}
/* freeze animations at the same frame in both renders */
.cell *{animation-play-state:paused!important;animation-delay:-0.3s!important}
${css}</style></head><body style="margin:0">${body}</body></html>`;

const twBase = await compile('@import "tailwindcss/theme.css" theme(static); @import "tailwindcss/preflight.css"; @import "tailwindcss/utilities.css";', { base: process.cwd(), onDependency() {} });

const BROWSERS = { chromium, firefox, webkit };
const browser = await (BROWSERS[opt('--browser') || 'chromium'] || chromium).launch();
const page = await browser.newPage();

async function measure(html, count) {
  await page.setContent(html, { waitUntil: 'load' });
  return page.evaluate((n) => {
    const ctx = document.createElement('canvas').getContext('2d');
    const hex = (c) => { ctx.fillStyle = '#010203'; ctx.fillStyle = c; return ctx.fillStyle; };
    const COLOR = /(?:oklch|oklab|lab|lch|rgba?|hsla?|color)\([^()]*\)|#[0-9a-f]{3,8}\b/gi;
    const norm = (p, v) => {
      if (/color|fill|stroke|^background-image$|shadow|^border-image|^mask-image$|^filter$/.test(p)) v = v.replace(COLOR, (m) => hex(m));
      if (p === 'box-shadow' && v !== 'none') {
        v = v.split(/,(?![^(]*\))/).map((l) => l.trim()).filter((l) => !/^#000000 0px 0px 0px 0px$|^rgba\(0, 0, 0, 0\) 0px 0px 0px 0px$/.test(l) && !/^#000000 0px 0px$/.test(l)).join(', ') || 'none';
      }
      if (/radius$/.test(p) && parseFloat(v) >= 9000) v = 'round';
      return v;
    };
    const snap = (el) => {
      const cs = getComputedStyle(el);
      const o = {};
      for (let i = 0; i < cs.length; i++) { const p = cs[i]; if (!p.startsWith('--')) o[p] = norm(p, cs.getPropertyValue(p)); }
      return o;
    };
    const base = { self: snap(document.getElementById('base')), child: snap(document.getElementById('base').children[0]), child2: snap(document.getElementById('base').children[1]) };
    const out = [];
    for (let i = 0; i < n; i++) {
      const el = document.getElementById(`e${i}`);
      const diff = {};
      for (const [k, node] of [['self', el], ['child', el.children[0]], ['child2', el.children[1]]]) {
        const s = snap(node);
        for (const p in s) if (s[p] !== base[k][p]) diff[`${k}:${p}`] = s[p];
      }
      out.push(diff);
    }
    return out;
  }, count);
}

// Properties derived from others or engine-internal (compared through their source)
const IGNORE = /^(self|child|child2):(-webkit-|perspective-origin|transform-origin|inline-size|block-size|min-inline-size|max-inline-size|min-block-size|max-block-size|inset-(block|inline)-(start|end)|margin-(block|inline)-(start|end)|padding-(block|inline)-(start|end)|border-(block|inline)-(start|end)-(color|style|width)|border-(start|end)-(start|end)-radius|scroll-(margin|padding)-(block|inline)-(start|end)|outline-color|text-decoration|text-emphasis-color|caret-color|column-rule-color|-webkit-text-fill-color|-webkit-text-stroke-color|text-decoration-color|border-(top|right|bottom|left)-color|d|cx|cy|r|rx|ry|x|y|width|height)$/;
// …but colour/size longhands are compared when they are the point of the class
const KEEP_FOR = [
  [/^(border|divide)/, /border-(top|right|bottom|left)-color|border-(block|inline)-(start|end)-(color|width|style)/],
  [/^outline/, /outline-color/], [/^decoration/, /text-decoration-color/], [/^caret/, /caret-color/],
  [/^(w|h|size|min|max|inline|block|basis)-/, /width|height|inline-size|block-size/],
  [/^-?(inset|start|end)/, /inset-/], [/^-?(m[sebt]?|mbs|mbe|ps|pe|pbs|pbe)-/, /margin-|padding-/],
  [/^-?scroll-[mp]/, /scroll-/], [/^rounded/, /radius/], [/^(origin|perspective-origin)/, /origin/]
];

function comparable(cls, key) {
  if (!IGNORE.test(key)) return true;
  const prop = key.split(':')[1];
  return KEEP_FOR.some(([c, p]) => c.test(cls) && p.test(prop));
}

// ---- colour-space aware comparison (oklab / oklch / color(srgb) / rgb / hex → sRGB 0-255 + alpha)
function oklabToRgb(L, A, B) {
  const l_ = L + 0.3963377774 * A + 0.2158037573 * B;
  const m_ = L - 0.1055613458 * A - 0.0638541728 * B;
  const s_ = L - 0.0894841775 * A - 1.2914855480 * B;
  const l = l_ ** 3, m = m_ ** 3, sv = s_ ** 3;
  const lin = [4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * sv, -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * sv, -0.0041960863 * l - 0.7034186147 * m + 1.7076147010 * sv];
  return lin.map((c) => Math.round(Math.min(1, Math.max(0, c <= 0.0031308 ? 12.92 * c : 1.055 * Math.pow(Math.max(c, 0), 1 / 2.4) - 0.055)) * 255));
}
const COLOR_TOKEN = /(?:oklch|oklab|rgba?|color)\([^()]*\)|#[0-9a-f]{6}(?:[0-9a-f]{2})?\b/gi;
function toRgba(t) {
  const nums = (t.match(/-?\d*\.?\d+%?/g) || []).map((n) => (n.endsWith('%') ? parseFloat(n) / 100 : parseFloat(n)));
  let rgb, alpha = 1;
  const slash = t.includes('/') ? parseFloat(t.split('/')[1]) * (t.split('/')[1].includes('%') ? 0.01 : 1) : null;
  if (t.startsWith('#')) { rgb = [1, 3, 5].map((i) => parseInt(t.slice(i, i + 2), 16)); if (t.length === 9) alpha = parseInt(t.slice(7, 9), 16) / 255; }
  else if (/^rgba?/.test(t)) { rgb = nums.slice(0, 3); if (nums.length > 3) alpha = nums[3]; }
  else if (/^color\(srgb/.test(t)) { rgb = nums.slice(0, 3).map((n) => Math.round(n * 255)); if (slash !== null) alpha = slash; }
  else if (/^oklab/.test(t)) { rgb = oklabToRgb(nums[0], nums[1], nums[2]); if (slash !== null) alpha = slash; }
  else if (/^oklch/.test(t)) { const h = (nums[2] * Math.PI) / 180; rgb = oklabToRgb(nums[0], nums[1] * Math.cos(h), nums[1] * Math.sin(h)); if (slash !== null) alpha = slash; }
  return rgb ? [...rgb, alpha] : null;
}
function sameColor(x, y) {
  const a = toRgba(x), b = toRgba(y);
  if (!a || !b) return x === y;
  return a.slice(0, 3).every((v, i) => Math.abs(v - b[i]) <= 3) && Math.abs(a[3] - b[3]) <= 0.02;
}

function close(a, b) {
  if (a === b) return true;
  // engine-internal variable names differ only by prefix (--tw-gradient-from vs --ss-gradient-from)
  a = a.replace(/--tw-/g, '--ss-'); b = b.replace(/--tw-/g, '--ss-');
  if (a === b) return true;
  // a gradient made only of transparent stops paints nothing, like Tailwind's stop-less (invalid) gradient
  const invisible = (v) => v === '(unset)' || /^(linear|radial|conic)-gradient\([^,]*?,?\s*rgba\(0, 0, 0, 0\)\)$/.test(v);
  if (invisible(a) && invisible(b)) return true;
  const ca = a.match(COLOR_TOKEN), cb = b.match(COLOR_TOKEN);
  if (ca && cb && ca.length === cb.length && a.replace(COLOR_TOKEN, 'C') === b.replace(COLOR_TOKEN, 'C')) {
    return ca.every((x, i) => sameColor(x, cb[i]));
  }
  // numbers within 0.02px / 0.1% (calc rounding)
  const na = a.match(/-?\d*\.?\d+/g), nb = b.match(/-?\d*\.?\d+/g);
  if (na && nb && na.length === nb.length && a.replace(/-?\d*\.?\d+/g, 'N') === b.replace(/-?\d*\.?\d+/g, 'N')) {
    return na.every((x, i) => Math.abs(parseFloat(x) - parseFloat(nb[i])) <= Math.max(0.05, Math.abs(parseFloat(x)) * 0.002));
  }
  // hex colours within ±3 per channel
  const ha = a.match(/#[0-9a-f]{6}/gi), hb = b.match(/#[0-9a-f]{6}/gi);
  if (ha && hb && ha.length === hb.length && a.replace(/#[0-9a-f]{6}/gi, 'C') === b.replace(/#[0-9a-f]{6}/gi, 'C')) {
    return ha.every((x, i) => [1, 3, 5].every((j) => Math.abs(parseInt(x.slice(j, j + 2), 16) - parseInt(hb[i].slice(j, j + 2), 16)) <= 3));
  }
  return false;
}

const results = [];
for (let start = 0; start < converted.length; start += CHUNK) {
  const chunk = converted.slice(start, start + CHUNK);
  const twCss = twBase.build(chunk.flatMap((c) => c.cls.split(' ')));
  const twBody = `<div class="cell"><div id="base"><span>a</span><span>b</span></div></div>` + chunk.map((c, i) => cell(i, `class="${esc(c.cls)}"`)).join('');
  const ssBody = `<div class="cell"><div id="base"><span>a</span><span>b</span></div></div>` + chunk.map((c, i) => cell(i, Object.entries(c.attrs).map(([k, v]) => `${k}="${esc(v.join(' '))}"`).join(' '))).join('');
  const ssCss = compileSource(ssBody, { preflight: true, theme: { palette: 'oklch' } }).css;
  const tw = await measure(shell(twCss, twBody), chunk.length);
  const ss = await measure(shell(ssCss, ssBody), chunk.length);
  chunk.forEach((c, i) => {
    const keys = new Set([...Object.keys(tw[i]), ...Object.keys(ss[i])].filter((k) => comparable(c.cls, k)));
    const bad = [];
    for (const k of keys) {
      const a = tw[i][k] ?? '(unset)', b = ss[i][k] ?? '(unset)';
      if (!close(a, b)) bad.push({ prop: k, tailwind: a, senang: b });
    }
    results.push({ cls: c.cls, ok: bad.length === 0, empty: Object.keys(tw[i]).length === 0, bad });
  });
  process.stderr.write(`\r${Math.min(start + CHUNK, converted.length)}/${converted.length}`);
}
await browser.close();
process.stderr.write('\n');

const ok = results.filter((r) => r.ok).length;
console.log(`Computed-style conformance: ${ok}/${results.length} classes identical (${(100 * ok / results.length).toFixed(1)} %)`);
const byRoot = new Map();
for (const r of results.filter((x) => !x.ok)) {
  const root = r.cls.replace(/^-/, '').replace(/-(\[.*\]|\(.*\)|[\d./%]+|[a-z]+-\d+|black|white|current|transparent|inherit|xs|sm|md|lg|xl|\dxl|2xs|3xs|px|full|auto|none)$/, '');
  if (!byRoot.has(root)) byRoot.set(root, []);
  byRoot.get(root).push(r);
}
for (const [root, rs] of [...byRoot.entries()].sort((a, b) => b[1].length - a[1].length).slice(0, LIST ? Infinity : 40)) {
  const ex = rs[0];
  console.log(`  ${root.padEnd(24)} ${String(rs.length).padStart(4)}  e.g. ${ex.cls}: ${ex.bad.slice(0, 2).map((b) => `${b.prop} tw=${b.tailwind} ss=${b.senang}`).join(' | ')}`);
}
if (JSON_OUT) writeFileSync(JSON_OUT, JSON.stringify(results.filter((r) => !r.ok), null, 2));
const MIN = opt('--min');
if (MIN !== null && 100 * ok / results.length < Number(MIN)) { console.error(`below --min ${MIN}`); process.exit(1); }
