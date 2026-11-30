/**
 * Tailwind v4 → SenangStart parity audit.
 *
 * Enumerates every class Tailwind's design system knows (getClassList), plus a
 * set of variant probes, converts each with the SenangStart converter (exact
 * mode) and compiles the result. A class counts as "supported" when it
 * converts AND the compiled SenangStart CSS is non-empty with no diagnostics.
 *
 *   node scripts/parity-audit.mjs                 # summary by group
 *   node scripts/parity-audit.mjs --list          # every unsupported class
 *   node scripts/parity-audit.mjs --json out.json # machine-readable report
 *   node scripts/parity-audit.mjs --min 95        # exit 1 when below 95 %
 */
import { writeFileSync } from 'node:fs';
import { __unstable__loadDesignSystem } from '@tailwindcss/node';
import { convertClass } from '../src/converter/index.js';
import { compileSource } from '../src/index.js';

const args = process.argv.slice(2);
const LIST = args.includes('--list');
const jsonIdx = args.indexOf('--json');
const JSON_OUT = jsonIdx >= 0 ? args[jsonIdx + 1] : null;
const minIdx = args.indexOf('--min');
const MIN = minIdx >= 0 ? Number(args[minIdx + 1]) : null;
const filterIdx = args.indexOf('--filter');
const FILTER = filterIdx >= 0 ? new RegExp(args[filterIdx + 1]) : null;

const ds = await __unstable__loadDesignSystem('@import "tailwindcss";', { base: process.cwd() });

// Base classes (no variants). Skip deprecated / negative duplicates that Tailwind
// itself lists only for intellisense.
let classes = ds.getClassList().map(([name]) => name);

// Variant probes: every variant Tailwind exposes, applied to a simple utility.
const variantProbes = [];
for (const v of ds.getVariants()) {
  if (v.isArbitrary) continue;
  if (v.values && v.values.length) {
    for (const val of v.values.slice(0, 50)) variantProbes.push(`${v.name}-${val}:flex`);
  } else {
    variantProbes.push(`${v.name}:flex`);
  }
}
classes = [...new Set([...classes, ...variantProbes])];
if (FILTER) classes = classes.filter((c) => FILTER.test(c));

function group(cls) {
  if (cls.includes(':')) return 'variant:' + cls.split(':')[0].replace(/-.*$/, '');
  const base = cls.replace(/^-/, '');
  // group by utility root: longest known prefix before a value-ish segment
  const parts = base.split('-');
  return parts.length > 1 && !/^(\d|\[|\()/.test(parts[1]) ? `${parts[0]}-${parts[1]}` : parts[0];
}

function check(cls) {
  let res;
  try { res = convertClass(cls, { exact: true }); } catch (e) { return { ok: false, why: 'convert-throw: ' + e.message }; }
  if (!res) return { ok: false, why: 'no-convert' };
  const attrs = { layout: [], space: [], visual: [] };
  for (const r of res) if (attrs[r.cat]) attrs[r.cat].push(r.val);
  const html = `<div${Object.entries(attrs).filter(([, v]) => v.length).map(([k, v]) => ` ${k}="${v.join(' ')}"`).join('')}></div>`;
  if (html === '<div></div>') {
    // interact/listens-only conversions (e.g. `group`, `peer`) have no CSS of their own
    return res.some((r) => r.cat === 'interact' || r.cat === 'listens') ? { ok: true, html } : { ok: false, why: 'empty-attrs' };
  }
  let out;
  try { out = compileSource(html, { preflight: false, theme: { palette: 'oklch' } }); } catch (e) { return { ok: false, why: 'compile-throw: ' + e.message, html }; }
  const diags = (out.errors || []).concat(out.diagnostics || []);
  if (diags.length) return { ok: false, why: 'diag: ' + diags.map((d) => d.code || d.message || String(d)).join(','), html };
  const body = out.css.replace(/@layer[^{]*;/g, '');
  if (!/\{[^}]*:[^}]*\}/.test(body)) return { ok: false, why: 'no-css', html };
  return { ok: true, html };
}

const groups = new Map();
const failures = [];
let ok = 0;
for (const cls of classes) {
  const r = check(cls);
  const g = group(cls);
  if (!groups.has(g)) groups.set(g, { total: 0, ok: 0, fails: [] });
  const s = groups.get(g);
  s.total++;
  if (r.ok) { ok++; s.ok++; } else { s.fails.push(cls); failures.push({ cls, ...r }); }
}

const pct = (a, b) => (b ? (100 * a / b).toFixed(1) : '100.0');
console.log(`Tailwind v4 parity: ${ok}/${classes.length} classes supported (${pct(ok, classes.length)} %)`);
const worst = [...groups.entries()].filter(([, s]) => s.ok < s.total).sort((a, b) => (b[1].total - b[1].ok) - (a[1].total - a[1].ok));
console.log(`\nGroups with gaps (${worst.length}):`);
for (const [g, s] of worst.slice(0, LIST ? Infinity : 60)) {
  console.log(`  ${g.padEnd(28)} ${String(s.ok).padStart(5)}/${String(s.total).padEnd(5)} e.g. ${s.fails.slice(0, 4).join(' ')}`);
}
if (LIST) for (const f of failures) console.log(`${f.cls}\t${f.why}${f.html ? '\t' + f.html : ''}`);
if (JSON_OUT) writeFileSync(JSON_OUT, JSON.stringify({ total: classes.length, ok, failures, groups: Object.fromEntries(groups) }, null, 2));
if (MIN !== null && 100 * ok / classes.length < MIN) { console.error(`below --min ${MIN}`); process.exit(1); }
