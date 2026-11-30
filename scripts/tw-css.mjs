/**
 * Print the CSS Tailwind v4 generates for some classes (reference when adding
 * Tailwind-parity utilities), optionally next to SenangStart's output for the
 * converted markup.
 *   node scripts/tw-css.mjs shadow-lg ring-2           # Tailwind only
 *   node scripts/tw-css.mjs --compare shadow-lg ring-2 # + converted SenangStart
 */
import { compile } from '@tailwindcss/node';
import { convertClass } from '../src/converter/index.js';
import { compileSource } from '../src/index.js';

const args = process.argv.slice(2);
const compare = args.includes('--compare');
const classes = args.filter((a) => a !== '--compare');

// Drop comments, @property registrations, the properties fallback layer and
// theme variables so only the utility rules remain.
function strip(css) {
  let out = css.replace(/\/\*[^]*?\*\//g, '');
  out = out.replace(/@property [^{]+\{[^}]*\}\s*/g, '');
  out = out.replace(/@layer properties \{[^]*?\n\}\n?/g, '');
  out = out.replace(/@layer theme \{[^]*?\n\}\n?/g, '');
  out = out.replace(/@layer (theme|base|properties|components|utilities)(, *\w+)*;\s*/g, '');
  return out.trim();
}

for (const cls of classes) {
  console.log(`\n=== ${cls}`);
  // fresh compiler per class: tw.build() is cumulative
  const tw = await compile('@import "tailwindcss/theme.css" theme(inline); @import "tailwindcss/utilities.css";', { base: process.cwd(), onDependency() {} });
  console.log(strip(tw.build([cls])) || '(no output)');
  if (compare) {
    const res = convertClass(cls, { exact: true });
    if (!res) { console.log('--- senangstart: (no conversion)'); continue; }
    const attrs = {};
    for (const r of res) if (['layout', 'space', 'visual'].includes(r.cat)) (attrs[r.cat] = attrs[r.cat] || []).push(r.val);
    const html = `<div${Object.entries(attrs).map(([k, v]) => ` ${k}="${v.join(' ')}"`).join('')}></div>`;
    const out = compileSource(html, { preflight: false, theme: { palette: 'oklch' } });
    const util = (out.css.split('/* SenangStart CSS - Utilities */')[1] || '').replace(/\}\s*$/, '').trim();
    console.log(`--- senangstart ${html}\n${util}${out.errors && out.errors.length ? '\n!! ' + JSON.stringify(out.errors) : ''}`);
  }
}
