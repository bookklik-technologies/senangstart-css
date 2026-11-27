/** Comparable CSS transfer sizes for one fixed corpus. Not a speed benchmark. */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
import { compile } from '@tailwindcss/node';
import { transform } from 'esbuild';
import { compileSource } from '../src/compiler/index.js';
import { rewriteClassAttributes } from '../src/converter/index.js';

const fixtures = new URL('../tests/conformance/fixtures/', import.meta.url);
const names = readdirSync(fixtures).filter(f => f.endsWith('.html')).sort();
const markup = names.map(name => readFileSync(new URL(name, fixtures), 'utf8')).join('\n');
// Our conformance fixtures use static, double-quoted class attributes only.
const candidates = [...new Set([...markup.matchAll(/\bclass="([^"]+)"/g)].flatMap(m => m[1].split(/\s+/)).filter(Boolean))];
const tw = await compile('@import "tailwindcss";', { base: fileURLToPath(new URL('..', import.meta.url)), onDependency() {} });
const { html, unknown } = rewriteClassAttributes(markup, { exact: true });
if (unknown.size) throw new Error(`Unsupported fixture classes: ${[...unknown.keys()].join(', ')}`);
const ss = compileSource(html, { theme: { palette: 'oklch' }, preflight: true });
if (ss.errors) throw new Error(JSON.stringify(ss.errors));
const results = [];
for (const [framework, raw] of [['Tailwind CSS', tw.build(candidates)], ['SenangStart CSS', ss.css]]) {
  const { code } = await transform(raw, { loader: 'css', minify: true, legalComments: 'none' });
  results.push({ framework, minifiedBytes: Buffer.byteLength(code), gzipBytes: gzipSync(code, { level: 9 }).length });
}
console.log(JSON.stringify({ fixtures: names, uniqueTailwindCandidates: candidates.length, preflight: true, results }, null, 2));
