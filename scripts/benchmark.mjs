/**
 * Tailwind v4 vs SenangStart: CSS generation time and output size for the same design.
 *
 *   node scripts/benchmark.mjs            # typical app + stress (all Tailwind classes)
 *   node scripts/benchmark.mjs --runs 10
 *
 * Scenarios
 *   typical : 400 components (≈ 6,000 class usages, ≈ 900 distinct classes incl. variants), the
 *             kind of class mix a product UI uses. The markup is converted with `sen convert --exact`.
 *   stress  : every class in Tailwind's design system (23k) at once.
 *
 * Measured
 *   generate : candidates/tokens → CSS. Tailwind: compile() + build(candidates) (the work Tailwind's
 *              Vite/PostCSS plugins do after scanning). SenangStart: tokenize + generate (compileSource
 *              minus HTML parsing) with a fresh config each run, so no rule cache is reused.
 *              Median of N runs after one warm-up run (JIT-compiled code, cold caches).
 *   output   : bytes of the generated CSS, minified with the same minifier, raw and gzip.
 */
import { gzipSync } from 'node:zlib';
import { createRequire } from 'node:module';
import { performance } from 'node:perf_hooks';
import { compile, __unstable__loadDesignSystem, optimize } from '@tailwindcss/node';
import { convertHTML } from '../src/converter/index.js';
import { parseSource } from '../src/compiler/parser.js';
import { tokenizeAll } from '../src/compiler/tokenizer.js';
import { generateCSS } from '../src/compiler/generators/css.js';
import { mergeConfig } from '../src/config/defaults.js';

const args = process.argv.slice(2);
const RUNS = Number(args[args.indexOf('--runs') + 1]) || 5;

// deterministic PRNG
let seed = 42;
const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 2 ** 32);
const pick = (arr) => arr[Math.floor(rand() * arr.length)];

const COLORS = ['slate', 'gray', 'zinc', 'red', 'orange', 'amber', 'green', 'emerald', 'teal', 'sky', 'blue', 'indigo', 'violet', 'pink', 'rose'];
const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
const SPACE = ['0', '0.5', '1', '1.5', '2', '3', '4', '5', '6', '8', '10', '12', '16', '20', '24'];
const VARIANTS = ['', '', '', '', 'hover:', 'focus:', 'md:', 'lg:', 'dark:', 'sm:', 'group-hover:', 'focus-visible:', 'disabled:'];
const GENERATORS = [
  () => `${pick(['p', 'px', 'py', 'pt', 'pb', 'm', 'mx', 'my', 'mt', 'mb', 'gap', 'space-y', 'space-x'])}-${pick(SPACE)}`,
  () => `${pick(['bg', 'text', 'border', 'ring', 'divide', 'from', 'to'])}-${pick(COLORS)}-${pick(SHADES)}`,
  () => pick(['flex', 'grid', 'block', 'inline-flex', 'hidden', 'relative', 'absolute', 'items-center', 'justify-between', 'justify-center', 'flex-col', 'flex-wrap', 'grow', 'shrink-0', 'truncate', 'underline', 'uppercase', 'italic', 'transition', 'sr-only']),
  () => `${pick(['w', 'h', 'min-w', 'max-w', 'size'])}-${pick(['full', 'screen', '4', '8', '12', '16', '32', '64', '1/2', '1/3', 'fit', 'md', 'lg', 'xl', '2xl'])}`,
  () => `text-${pick(['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl'])}`,
  () => `font-${pick(['medium', 'semibold', 'bold', 'mono'])}`,
  () => `rounded-${pick(['sm', 'md', 'lg', 'xl', '2xl', 'full', 'none'])}`,
  () => `shadow-${pick(['sm', 'md', 'lg', 'xl', 'none'])}`,
  () => `${pick(['opacity', 'z'])}-${pick(['0', '10', '20', '50', '75', '100'])}`,
  () => `grid-cols-${pick(['1', '2', '3', '4', '6', '12'])}`,
  () => `${pick(['duration', 'delay'])}-${pick(['150', '200', '300', '500'])}`,
  () => `${pick(['blur', 'backdrop-blur'])}-${pick(['sm', 'md', 'lg'])}`,
  () => `${pick(['translate-x', 'translate-y', 'rotate', 'scale'])}-${pick(['1', '2', '4', '45', '90', '95', '105', '110'])}`
];

function typicalMarkup() {
  let html = '';
  for (let c = 0; c < 400; c++) {
    html += '<section class="group">';
    for (let e = 0; e < 3; e++) {
      const classes = new Set();
      const n = 4 + Math.floor(rand() * 5);
      while (classes.size < n) classes.add(pick(VARIANTS) + pick(GENERATORS)());
      html += `<div class="${[...classes].join(' ')}">x</div>`;
    }
    html += '</section>\n';
  }
  return html;
}

const median = (xs) => xs.slice().sort((a, b) => a - b)[Math.floor(xs.length / 2)];
async function time(fn) {
  await fn();
  const out = [];
  for (let i = 0; i < RUNS; i++) { const t = performance.now(); await fn(); out.push(performance.now() - t); }
  return median(out);
}
const kb = (n) => `${(n / 1024).toFixed(1)} KB`;
function sizes(css) {
  const min = optimize(css, { minify: true }).code;
  return { min: min.length, gz: gzipSync(min).length };
}

async function scenario(name, twHtml) {
  const candidates = [...new Set([...twHtml.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)).filter(Boolean))];
  const ssHtml = convertHTML(twHtml, { exact: true });
  const remaining = [...ssHtml.matchAll(/class="([^"]*)"/g)].flatMap((m) => m[1].split(/\s+/)).filter((c) => c && c !== 'group');
  const parsed = parseSource(ssHtml);

  let twCss = '';
  const twMs = await time(async () => {
    const tw = await compile('@import "tailwindcss/theme.css" layer(theme); @import "tailwindcss/utilities.css" layer(utilities);', { base: process.cwd(), onDependency() {} });
    twCss = tw.build(candidates);
  });
  let ssCss = '';
  // fresh config per run: rules are memoised per config object, so this measures a cold generation
  const ssMs = await time(() => { const cfg = mergeConfig({ preflight: false }); ssCss = generateCSS(tokenizeAll(parsed, cfg), cfg); });

  const t = sizes(twCss);
  const s = sizes(ssCss);
  console.log(`\n${name}: ${candidates.length} distinct Tailwind classes (${remaining.length ? `${remaining.length} unconverted` : 'all converted'})`);
  console.log(`  generate (median of ${RUNS})   Tailwind ${twMs.toFixed(1)} ms   SenangStart ${ssMs.toFixed(1)} ms`);
  console.log(`  output min                     Tailwind ${kb(t.min)}   SenangStart ${kb(s.min)}`);
  console.log(`  output min + gzip              Tailwind ${kb(t.gz)}   SenangStart ${kb(s.gz)}`);
  return { name, classes: candidates.length, twMs, ssMs, tw: t, ss: s };
}

const ds = await __unstable__loadDesignSystem('@import "tailwindcss";', { base: process.cwd() });
const all = ds.getClassList().map(([c]) => c);
console.log(`Tailwind ${createRequire(import.meta.url)('tailwindcss/package.json').version} vs SenangStart, Node ${process.version}`);
await scenario('typical app', typicalMarkup());
await scenario('stress (every Tailwind class)', all.map((c) => `<div class="${c}"></div>`).join('\n'));
