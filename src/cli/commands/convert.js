/**
 * `senangstart convert` — Tailwind → SenangStart migration.
 *   sen convert input.html -o output.html
 *   sen convert --string '<div class="flex p-4">'
 *   sen convert "src/*.html" --write  (in place; globs are supported)
 */
import { readFileSync, writeFileSync } from 'fs';
import { resolve } from 'path';
import { isUtf8 } from 'node:buffer';
import { convertHTML, rewriteClassAttributes, convertCSS, themeFromCSS } from '../../converter/index.js';
import { logger } from '../../utils/logger.js';
import { findFiles } from '../lib/files.js';

export async function convert(inputs, opts = {}) {
  const options = { exact: !!opts.exact, prefix: opts.prefix || '', keepClass: !!opts.keepClass };
  if (opts.check && (opts.write || opts.output || opts.string !== undefined)) {
    logger.error('--check is read-only and accepts file inputs only; do not combine it with --write, --output, or --string.');
    return 1;
  }
  if (opts.write && opts.output) {
    logger.error('--write and --output cannot be used together.');
    return 1;
  }
  if (opts.string !== undefined) {
    if (inputs.length || opts.write || opts.output) {
      logger.error('--string cannot be combined with input files, --write, or --output.');
      return 1;
    }
    if (opts.string === true || opts.string === '') {
      logger.error('Error: --string requires an HTML string argument');
      return 1;
    }
    process.stdout.write(convertHTML(opts.string, options) + '\n');
    return 0;
  }
  const cwd = resolve(opts.cwd || process.cwd());
  // Never fall back to the compiler's default content globs for a rewrite.
  const files = inputs.length ? await findFiles(inputs, { cwd }) : [];
  if (!files.length) {
    logger.error('Error: Input file required (pass file paths/globs, or --string <html>)');
    return 1;
  }
  if (files.length > 1 && opts.output) {
    logger.error('-o/--output only works with a single input file; use --write for many files.');
    return 1;
  }
  if (files.length > 1 && !opts.write && !opts.check) {
    logger.error('Multiple input files require --write.');
    return 1;
  }
  // Project tokens declared in Tailwind @theme blocks (bg-brand, font-display, …)
  // from the stylesheets being converted and/or --theme-css files.
  const themeFiles = [...files.filter((f) => /\.(css|pcss|postcss)$/i.test(f)), ...[].concat(opts.themeCss || []).map((f) => resolve(cwd, f))];
  for (const f of themeFiles) {
    try {
      const t = themeFromCSS(readFileSync(f, 'utf8'));
      options.theme = options.theme || {};
      for (const [k, set] of Object.entries(t)) options.theme[k] = new Set([...(options.theme[k] || []), ...set]);
    } catch { /* unreadable: reported below */ }
  }
  const stdoutOnly = !opts.write && !opts.output && !opts.check;
  let wouldChange = false;
  let invalidInput = false;
  const unknownTotal = new Map();
  for (const file of files) {
    const bytes = readFileSync(file);
    if (bytes.includes(0) || !isUtf8(bytes)) {
      logger.error(`${file}: not UTF-8 text; left untouched`);
      invalidInput = true;
      continue;
    }
    const src = bytes.toString('utf8');
    // Stylesheets: @import "tailwindcss", @apply, @variant … ; everything else: class attributes
    const isCSS = /\.(css|pcss|postcss)$/i.test(file);
    const { html, converted, unknown } = isCSS
      ? (({ css, converted: n, unknown: u }) => ({ html: css, converted: n, unknown: u }))(convertCSS(src, { exact: true, theme: options.theme }))
      : rewriteClassAttributes(src, options);
    for (const [k, n] of unknown) unknownTotal.set(k, (unknownTotal.get(k) || 0) + n);
    if (opts.check) {
      if (src !== html) {
        wouldChange = true;
        process.stdout.write(`${file}\n`);
      }
      continue;
    }
    if (opts.write) {
      if (src !== html) writeFileSync(file, html);
    }
    else if (opts.output) writeFileSync(resolve(cwd, opts.output), html);
    else if (files.length === 1) process.stdout.write(html);
    if (!stdoutOnly) {
      logger.info(`${file}: ${converted} class attribute(s) converted${unknown.size ? `, ${unknown.size} unknown class(es) kept` : ''}`);
    }
  }
  if (unknownTotal.size) {
    const list = [...unknownTotal.entries()].sort((a, b) => b[1] - a[1]).slice(0, 30).map(([k, n]) => `${k} (×${n})`).join(', ');
    logger.warn(`Unconverted Tailwind classes kept in class="": ${list}`);
  }
  return invalidInput || wouldChange ? 1 : 0;
}

export default { convert };
