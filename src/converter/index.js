/**
 * SenangStart CSS - Tailwind → SenangStart converter (single implementation
 * shared by the CLI script, the Node API and the browser bundle).
 *
 *   convertClass('md:hover:bg-blue-500')  → { cat: 'visual', val: 'tw-md:hover:bg:blue-500' }
 *   convertClasses('flex p-4 bg-blue-500') → { layout: [...], space: [...], visual: [...], interact, listens, unknown }
 *   convertHTML('<div class="flex p-4">')  → '<div layout="flex" space="p:medium">'
 *
 * options: { exact?: boolean, theme?: {...} }  exact keeps Tailwind's numeric scale (`p:tw-4`);
 * theme lists project token names from a Tailwind `@theme` block (see themeFromCSS).
 */
import { convertBase } from './base.js';
import { convertVariant, splitClass } from './variants.js';
import { convertExtra, convertArbitrary } from './extra.js';
import { convertTailwind } from './tailwind.js';

export { convertHTML, rewriteClassAttributes } from './html.js';
export { convertCSS } from './css.js';
export { spacingScale, radiusScale, shadowScale, fontSizeScale, layoutMappings, visualKeywords } from './base.js';

function normalizeOptions(options) {
  if (typeof options === 'boolean') return { exact: options };
  return { exact: false, ...(options || {}) };
}

/**
 * Convert one Tailwind class.
 * @param {string} twClass
 * @param {{exact?: boolean}|boolean} [options]
 * @returns {Array<{cat: string, val: string}>|null} null when the class cannot be converted
 */
export function convertClass(twClass, options) {
  const { exact } = normalizeOptions(options);
  if (typeof twClass !== 'string' || !twClass) return null;

  const { variants, base, important } = splitClass(twClass);

  // Variants
  let prefix = '';
  const extras = [];
  let needsGroup = false;
  for (const v of variants) {
    const r = convertVariant(v);
    if (!r) return null;
    prefix += `${r.prefix}:`;
    if (r.extra) extras.push(r.extra);
    if (r.needsGroup) needsGroup = true;
  }

  // Base class. Exact mode follows Tailwind v4 precisely, so the spec-driven
  // table wins; semantic mode keeps the hand-tuned adjective mappings first.
  let result;
  const theme = normalizeOptions(options).theme;
  if (exact && !/^\[(?:--)?[a-zA-Z][\w-]*:.+\]$/.test(base) && !/^prose(-|$)/.test(base)) result = convertTailwind(base, true, theme);
  if (!result) {
    result = convertExtra(base, exact);
    if (result === undefined) result = convertBase(base, exact);
  }
  if (!result) result = convertTailwind(base, exact, theme);
  if (!result) result = convertArbitrary(base, exact);
  if (!result) return null;
  const list = Array.isArray(result) ? result : [result];

  const out = [];
  for (const r of list) {
    if (!r || !r.val) continue;
    if (r.cat === 'interact' || r.cat === 'listens') { out.push(r); continue; }
    // multi-token values (e.g. `group` → capabilities) get the prefix on every token
    const val = r.val.split(/\s+/).filter(Boolean)
      .map((t) => `${important ? '!' : ''}${prefix}${t}`)
      .join(' ');
    out.push({ cat: r.cat, val });
  }
  for (const e of extras) out.push(e);
  if (needsGroup) out.push({ cat: 'meta', val: 'needs-group' });
  return out.length ? out : null;
}

/**
 * Convert a class attribute value.
 * @param {string} classString
 * @param {{exact?: boolean}|boolean} [options]
 */
export function convertClasses(classString, options) {
  const classes = String(classString || '').trim().split(/\s+/).filter(Boolean);
  const out = { layout: [], space: [], visual: [], interact: [], listens: [], unknown: [] };
  out.unrecognized = out.unknown; // legacy alias
  const push = (arr, val) => { for (const t of val.split(/\s+/)) if (t && !arr.includes(t)) arr.push(t); };
  for (const cls of classes) {
    const res = convertClass(cls, options);
    if (!res) { out.unknown.push(cls); continue; }
    for (const r of res) {
      if (r.cat === 'meta') continue;
      if (out[r.cat]) push(out[r.cat], r.val);
    }
  }
  // Tailwind v4 rings default to currentColor; SenangStart's default ring colour is
  // the theme primary. Exact mode keeps Tailwind's look when no base colour is set.
  if (normalizeOptions(options).exact
    && out.visual.some((t) => /(^|:)ring:/.test(t))
    && !out.visual.some((t) => /^!?ring-color:/.test(t))) {
    push(out.visual, 'ring-color:current');
  }
  return out;
}

/**
 * Token names declared in Tailwind `@theme` blocks, for the converter's `theme` option.
 * @param {string} css
 */
export function themeFromCSS(css) {
  const map = { '--color-': 'colors', '--spacing-': 'spacing', '--font-': 'fontFamily', '--radius-': 'radius', '--shadow-': 'shadow', '--text-': 'fontSize', '--breakpoint-': 'screens' };
  const out = {};
  for (const block of String(css).matchAll(/@theme[^{]*\{([^}]*)\}/g)) {
    for (const m of block[1].matchAll(/(--[\w-]+)\s*:/g)) {
      const name = m[1];
      if (/--(line-height|letter-spacing|font-weight)$/.test(name) || name.startsWith('--font-weight-')) continue;
      for (const [prefix, key] of Object.entries(map)) {
        if (name.startsWith(prefix) && name.length > prefix.length && !name.endsWith('*')) {
          (out[key] = out[key] || new Set()).add(name.slice(prefix.length));
          break;
        }
      }
    }
  }
  // @utility glass { … } / @utility tab-* { … }  → classes `glass`, `tab-4`
  for (const m of String(css).matchAll(/@utility\s+([a-zA-Z][\w-]*?)(-\*)?\s*\{/g)) {
    (out[m[2] ? 'functionalUtilities' : 'utilities'] = out[m[2] ? 'functionalUtilities' : 'utilities'] || new Set()).add(m[1]);
  }
  return out;
}

export default { convertClass, convertClasses, themeFromCSS };
