/**
 * SenangStart CSS - Tailwind v4 utility → SenangStart token (spec-driven).
 *
 * Covers the whole Tailwind v4 utility surface (`getClassList()` of
 * tailwindcss 4.3) plus arbitrary `[..]` and `(--var)` values. In exact mode it
 * runs first and keeps Tailwind's numbers (`p-4` → `p:tw-4`); in semantic mode
 * the hand-tuned mappings in base.js run first and this table is the fallback.
 *
 * convertTailwind(base, exact) → {cat,val} | Array<{cat,val}> | null (unknown)
 */

import { spacingScale } from './base.js';

// ---------------------------------------------------------------------------
// helpers
// ---------------------------------------------------------------------------

/**
 * Project theme names (from a Tailwind `@theme` block), so `bg-brand`, `p-gutter`,
 * `font-display`, `rounded-card` … convert. Set per convertTailwind() call.
 * @type {{colors?: Set<string>, spacing?: Set<string>, fontFamily?: Set<string>, radius?: Set<string>, shadow?: Set<string>, fontSize?: Set<string>}}
 */
let THEME = {};
const inTheme = (key, v) => !!(THEME[key] && THEME[key].has(v));

const L = (val) => ({ cat: 'layout', val });
const S = (val) => ({ cat: 'space', val });
const V = (val) => ({ cat: 'visual', val });

const NUM = /^\d+(\.\d+)?$/;
const INT = /^\d+$/;
const FRACTION = /^\d+\/\d+$/;
const FAMILIES = 'slate|gray|zinc|neutral|stone|mauve|olive|mist|taupe|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose';
const COLOR_NAME = new RegExp(`^(?:(?:${FAMILIES})-(?:50|[1-9]00|950)|black|white|current|transparent|inherit)$`);
const CONTAINER = new Set(['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl']);
const BREAKPOINT = { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem', '2xl': '96rem' };
const ARB_COLOR = /^(#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color|color-mix|light-dark)\(|transparent$|currentcolor$|currentColor$)/;
const ARB_LENGTH = /^-?(\d*\.?\d+)(px|r?em|%|vh|vw|vmin|vmax|ch|ex|lh|rlh|dvh|svh|lvh|dvw|svw|lvw|cq[whib]|cqmin|cqmax|in|cm|mm|pt|pc|q)?$|^(calc|clamp|min|max)\(/;

/**
 * Parse a value segment.
 *  [..]           → { arb: '..', hint }        (hint: `color`, `length`, …)
 *  (--x)          → { arb: 'var(--x)', hint }
 *  name           → { name }
 */
function parseValue(raw) {
  if (raw === undefined || raw === null) return null;
  // `_` means a space in SenangStart arbitrary values; underscores inside a
  // custom-property name (`var(--my_curve)`) or escapes cannot be expressed.
  if (/--[\w-]*_/.test(raw) || raw.includes('\\')) return null;
  let m = /^\[(?:([a-z-]+):(?!:))?(.+)\]$/.exec(raw);
  if (m) {
    // `[color:red]` type hint vs `[mask-type:alpha]`-style values: hints are known words
    const hints = new Set(['color', 'length', 'percentage', 'number', 'integer', 'url', 'image', 'position', 'bg-size', 'line-width', 'absolute-size', 'relative-size', 'shadow', 'family-name', 'angle', 'ratio', 'vector', 'size']);
    if (m[1] && !hints.has(m[1])) return { arb: `${m[1]}:${m[2]}` };
    return { arb: m[2], hint: m[1] || null };
  }
  m = /^\((?:([a-z-]+):)?(--[\w-]+)\)$/.exec(raw);
  if (m) return { arb: `var(${m[2]})`, hint: m[1] || null };
  return { name: raw };
}

const arbToken = (css) => `[${css.replace(/ /g, '_')}]`;
const negArb = (css) => arbToken(`calc(${css} * -1)`);
const plain = (css) => css.replace(/_/g, ' ');
const isColorArb = (p) => p.hint === 'color' || (!p.hint && ARB_COLOR.test(plain(p.arb))) || (p.hint === null && /^var\(--(?:color|c)-/.test(p.arb));
const isLengthArb = (p) => ['length', 'percentage', 'number', 'line-width', 'absolute-size', 'relative-size'].includes(p.hint) || (!p.hint && ARB_LENGTH.test(plain(p.arb)));

/** Split a trailing `/modifier` that sits outside brackets/parens. */
function splitModifier(value) {
  let depth = 0;
  for (let i = value.length - 1; i >= 0; i--) {
    const ch = value[i];
    if (ch === ']' || ch === ')') depth++;
    else if (ch === '[' || ch === '(') depth--;
    else if (ch === '/' && depth === 0) return [value.slice(0, i), value.slice(i + 1)];
  }
  return [value, null];
}

/** Colour token (`red-500`, `red-500/50`, `[#fff]/25`) or null. */
function color(value) {
  const [base, mod] = splitModifier(value);
  let out;
  const p = parseValue(base);
  if (!p) return null;
  if (p.arb !== undefined) {
    if (p.hint && p.hint !== 'color') return null;
    if (!p.hint && !ARB_COLOR.test(plain(p.arb)) && !/^var\(/.test(p.arb)) return null;
    out = arbToken(p.arb);
  } else if (COLOR_NAME.test(p.name) || inTheme('colors', p.name)) {
    out = p.name;
  } else {
    return null;
  }
  if (mod === null) return out;
  if (/^\d+(\.\d+)?$/.test(mod)) return `${out}/${mod}`;
  const pm = parseValue(mod);
  if (pm && pm.arb !== undefined && !pm.arb.startsWith('var(')) return `${out}/[${pm.arb}]`;
  return null;
}

/**
 * Spacing-like value: numbers (tw-N / semantic), px, fractions, keywords, arbitrary.
 * @param {string} value
 * @param {boolean} exact
 * @param {{neg?: boolean, keywords?: Object, fractions?: boolean, container?: boolean}} [o]
 */
function spacing(value, exact, o = {}) {
  const p = parseValue(value);
  if (!p) return null;
  if (p.arb !== undefined) return o.neg ? negArb(p.arb) : arbToken(p.arb);
  const v = p.name;
  const sign = o.neg ? '-' : '';
  if (o.keywords && Object.prototype.hasOwnProperty.call(o.keywords, v)) {
    const k = o.keywords[v];
    if (k === null) return null;
    return o.neg ? (k === '0' ? '0' : `-${k}`) : k;
  }
  if (NUM.test(v)) {
    if (exact) return `${sign}tw-${v}`;
    const sem = spacingScale[v];
    return `${sign}${sem && !sem.startsWith('[') ? sem : `tw-${v}`}`;
  }
  if (v === 'px') return `${sign}${exact ? 'tw-px' : 'thin'}`;
  if (o.fractions !== false && FRACTION.test(v)) return `${sign}${v}`;
  if (o.container && CONTAINER.has(v)) return `tw-${v}`;
  if (inTheme('spacing', v)) return `${sign}${v}`;
  return null;
}

/** Plain number / arbitrary value with optional negation. */
function number(value, { neg = false, int = false } = {}) {
  const p = parseValue(value);
  if (!p) return null;
  if (p.arb !== undefined) return neg ? negArb(p.arb) : arbToken(p.arb);
  if (!(int ? INT : NUM).test(p.name)) return null;
  return `${neg ? '-' : ''}${p.name}`;
}

const SIZE_KEYWORDS = { full: 'full', auto: 'auto', screen: 'screen', svw: 'svw', lvw: 'lvw', dvw: 'dvw', svh: 'svh', lvh: 'lvh', dvh: 'dvh', min: 'min', max: 'max', fit: 'fit', lh: 'lh', none: 'none' };
const INSET_KEYWORDS = { full: 'full', auto: 'auto' };

// v4 radius names → SenangStart's tw-* (v3-named) radius keys
const RADIUS_EXACT = { '': 'tw-DEFAULT', none: 'tw-none', xs: 'tw-sm', sm: 'tw-DEFAULT', md: 'tw-md', lg: 'tw-lg', xl: 'tw-xl', '2xl': 'tw-2xl', '3xl': 'tw-3xl', '4xl': '[2rem]', full: 'tw-full' };
const RADIUS_SEMANTIC = { '': 'small', none: 'none', xs: '[0.125rem]', sm: 'small', md: 'small', lg: 'medium', xl: 'medium', '2xl': 'big', '3xl': 'big', '4xl': '[2rem]', full: 'round' };
// v4 shadow names → SenangStart tw-* keys (v3 names) — see engine/tailwind-compat.js
const SHADOW_EXACT = { '': 'tw-DEFAULT', '2xs': 'tw-2xs', xs: 'tw-sm', sm: 'tw-DEFAULT', md: 'tw-md', lg: 'tw-lg', xl: 'tw-xl', '2xl': 'tw-2xl', none: 'none', inner: 'tw-inner' };
const SHADOW_SEMANTIC = { '': 'small', '2xs': 'small', xs: 'small', sm: 'small', md: 'medium', lg: 'big', xl: 'giant', '2xl': 'giant', none: 'none' };
const BLUR_SEMANTIC = { none: 'none', xs: 'small', sm: 'medium', md: 'big', lg: 'big', xl: 'giant', '2xl': 'giant', '3xl': 'vast' };
const TEXT_SIZES = new Set(['xs', 'sm', 'base', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl', '8xl', '9xl']);
const FONT_SIZE_SEMANTIC = { xs: 'mini', sm: 'small', base: 'base', lg: 'large', xl: 'big', '2xl': 'huge', '3xl': 'grand', '4xl': 'giant', '5xl': 'mount', '6xl': 'mega', '7xl': 'giga', '8xl': 'tera', '9xl': 'hero' };
const WEIGHTS = new Set(['thin', 'extralight', 'light', 'normal', 'medium', 'semibold', 'bold', 'extrabold', 'black']);
const LEADING = new Set(['none', 'tight', 'snug', 'normal', 'relaxed', 'loose']);
const TRACKING = new Set(['tighter', 'tight', 'normal', 'wide', 'wider', 'widest']);
const PERSPECTIVE = new Set(['dramatic', 'near', 'normal', 'midrange', 'distant', 'none']);
const POSITIONS = { center: 'center', top: 'top', bottom: 'bottom', left: 'left', right: 'right', 'top-left': 'top-left', 'top-right': 'top-right', 'bottom-left': 'bottom-left', 'bottom-right': 'bottom-right', 'left-top': 'top-left', 'right-top': 'top-right', 'left-bottom': 'bottom-left', 'right-bottom': 'bottom-right' };
const BLEND = ['normal', 'multiply', 'screen', 'overlay', 'darken', 'lighten', 'color-dodge', 'color-burn', 'hard-light', 'soft-light', 'difference', 'exclusion', 'hue', 'saturation', 'color', 'luminosity', 'plus-darker', 'plus-lighter'];
const ALIGN_VALUES = ['start', 'end', 'center', 'between', 'around', 'evenly', 'stretch', 'baseline', 'normal', 'center-safe', 'end-safe', 'baseline-last'];
const SIDES = { '': '', x: '-x', y: '-y', t: '-t', r: '-r', b: '-b', l: '-l', s: '-s', e: '-e', bs: '-bs', be: '-be' };

/** border / outline / ring style keywords */
const LINE_STYLES = ['solid', 'dashed', 'dotted', 'double', 'none', 'hidden'];

// ---------------------------------------------------------------------------
// static classes
// ---------------------------------------------------------------------------

const STATIC = {
  // display
  block: L('block'), 'inline-block': L('inline-block'), inline: L('inline'), flex: L('flex'), 'inline-flex': L('inline-flex'),
  grid: L('grid'), 'inline-grid': L('inline-grid'), table: L('table'), 'inline-table': L('inline-table'), 'table-caption': L('table-caption'),
  'table-cell': L('table-cell'), 'table-column': L('table-column'), 'table-column-group': L('table-column-group'),
  'table-footer-group': L('table-footer-group'), 'table-header-group': L('table-header-group'), 'table-row-group': L('table-row-group'),
  'table-row': L('table-row'), 'flow-root': L('flow-root'), contents: L('contents'), 'list-item': L('list-item'), hidden: L('hidden'),
  container: L('container'), 'sr-only': L('sr-only'), 'not-sr-only': L('not-sr-only'),
  // position & visibility
  static: L('static'), fixed: L('fixed'), absolute: L('absolute'), relative: L('relative'), sticky: L('sticky'),
  visible: L('visible'), invisible: L('invisible'), collapse: V('[visibility:collapse]'),
  isolate: L('isolation:isolate'), 'isolation-auto': L('isolation:auto'),
  'box-border': L('box:border'), 'box-content': L('box:content'),
  'box-decoration-slice': L('box-decoration:slice'), 'box-decoration-clone': L('box-decoration:clone'),
  'decoration-slice': L('box-decoration:slice'), 'decoration-clone': L('box-decoration:clone'),
  // flexbox & grid
  'flex-row': L('row'), 'flex-row-reverse': L('row-reverse'), 'flex-col': L('col'), 'flex-col-reverse': L('col-reverse'),
  'flex-wrap': L('wrap'), 'flex-nowrap': L('nowrap'), 'flex-wrap-reverse': L('wrap-reverse'),
  'flex-auto': L('flex:auto'), 'flex-initial': L('flex:initial'), 'flex-none': L('flex:none'),
  grow: L('grow'), shrink: L('shrink'), 'flex-grow': L('grow'), 'flex-shrink': L('shrink'),
  'grid-flow-row': L('grid-flow:row'), 'grid-flow-col': L('grid-flow:col'), 'grid-flow-dense': L('grid-flow:dense'),
  'grid-flow-row-dense': L('grid-flow:row-dense'), 'grid-flow-col-dense': L('grid-flow:col-dense'),
  'border-collapse': L('collapse'), 'border-separate': L('separate'),
  'table-auto': L('table:auto'), 'table-fixed': L('table:fixed'), 'caption-top': L('caption:top'), 'caption-bottom': L('caption:bottom'),
  // typography
  italic: V('italic'), 'not-italic': V('not-italic'), antialiased: V('antialiased'), 'subpixel-antialiased': V('subpixel-antialiased'),
  uppercase: V('uppercase'), lowercase: V('lowercase'), capitalize: V('capitalize'), 'normal-case': V('normal-case'),
  underline: V('underline'), overline: V('overline'), 'line-through': V('line-through'), 'no-underline': V('no-underline'),
  truncate: V('truncate'), 'text-ellipsis': V('text-ellipsis'), 'overflow-ellipsis': V('text-ellipsis'), 'text-clip': V('text-clip'),
  'text-wrap': V('text-wrap'), 'text-nowrap': V('text-nowrap'), 'text-balance': V('text-balance'), 'text-pretty': V('text-pretty'),
  'break-normal': V('break-normal'), 'break-words': V('wrap-break-word'), 'break-all': V('break-all'), 'break-keep': V('break-keep'),
  'wrap-anywhere': V('wrap-anywhere'), 'wrap-break-word': V('wrap-break-word'), 'wrap-normal': V('wrap-normal'),
  'normal-nums': V('normal-nums'), ordinal: V('ordinal'), 'slashed-zero': V('slashed-zero'), 'lining-nums': V('lining-nums'),
  'oldstyle-nums': V('oldstyle-nums'), 'proportional-nums': V('proportional-nums'), 'tabular-nums': V('tabular-nums'),
  'diagonal-fractions': V('diagonal-fractions'), 'stacked-fractions': V('stacked-fractions'),
  'list-inside': V('list:inside'), 'list-outside': V('list:outside'),
  // borders & effects
  'ring-inset': V('ring-inset'), 'outline-hidden': V('outline:hidden'), 'outline-none': V('outline:none'),
  'divide-x-reverse': V('divide-x:reverse'), 'divide-y-reverse': V('divide-y:reverse'),
  'space-x-reverse': V('space-x:reverse'), 'space-y-reverse': V('space-y:reverse'),
  'filter-none': V('filter:none'), 'backdrop-filter-none': V('backdrop-filter:none'),
  'transform-none': V('transform-none'), 'transform-gpu': V('transform-gpu'), 'transform-cpu': V('transform-cpu'),
  'transform-flat': V('transform-style:flat'), 'transform-3d': V('transform-style:preserve-3d'),
  'transform-content': V('transform-box:content'), 'transform-border': V('transform-box:border'), 'transform-fill': V('transform-box:fill'),
  'transform-stroke': V('transform-box:stroke'), 'transform-view': V('transform-box:view'),
  'backface-visible': V('backface:visible'), 'backface-hidden': V('backface:hidden'),
  'scale-3d': V('scale-3d'), 'translate-3d': V('translate-z:0'),
  'transition-discrete': V('transition-behavior:allow-discrete'), 'transition-normal': V('transition-behavior:normal'),
  // interactivity
  resize: V('resize:both'), 'snap-mandatory': V('snap-mandatory'), 'snap-proximity': V('snap-proximity'),
  'snap-start': V('snap-align:start'), 'snap-end': V('snap-align:end'), 'snap-center': V('snap-align:center'), 'snap-align-none': V('snap-align:none'),
  'snap-normal': V('snap-stop:normal'), 'snap-always': V('snap-stop:always'),
  'scroll-auto': V('scroll:auto'), 'scroll-smooth': V('scroll:smooth'),
  'field-sizing-content': V('field-sizing:content'), 'field-sizing-fixed': V('field-sizing:fixed'),
  'forced-color-adjust-auto': V('forced-color:auto'), 'forced-color-adjust-none': V('forced-color:none'),
  'pointer-events-none': V('pointer-events:none'), 'pointer-events-auto': V('pointer-events:auto'),
  'appearance-none': V('appearance:none'), 'appearance-auto': V('appearance:auto'),
  '@container': L('container-type:inline'), '@container-normal': L('container-type:normal'),
  'bg-none': V('bg-image:none'), 'bg-fixed': V('bg-attachment:fixed'), 'bg-local': V('bg-attachment:local'), 'bg-scroll': V('bg-attachment:scroll'),
  'bg-repeat': V('bg-repeat:repeat'), 'bg-no-repeat': V('bg-repeat:no-repeat'), 'bg-repeat-x': V('bg-repeat:repeat-x'), 'bg-repeat-y': V('bg-repeat:repeat-y'),
  'bg-repeat-round': V('bg-repeat:round'), 'bg-repeat-space': V('bg-repeat:space'),
  'bg-auto': V('bg-size:auto'), 'bg-cover': V('bg-size:cover'), 'bg-contain': V('bg-size:contain'),
  'bg-radial': V('bg-image:radial'), 'bg-conic': V('bg-image:conic'), 'via-none': V('via:transparent'),
  'mask-none': V('mask-image:none'), 'mask-add': V('mask-composite:add'), 'mask-subtract': V('mask-composite:subtract'),
  'mask-intersect': V('mask-composite:intersect'), 'mask-exclude': V('mask-composite:exclude'),
  'mask-alpha': V('mask-mode:alpha'), 'mask-luminance': V('mask-mode:luminance'), 'mask-match': V('mask-mode:match-source'),
  'mask-type-alpha': V('mask-type:alpha'), 'mask-type-luminance': V('mask-type:luminance'),
  'mask-auto': V('mask-size:auto'), 'mask-cover': V('mask-size:cover'), 'mask-contain': V('mask-size:contain'),
  'mask-repeat': V('mask-repeat:repeat'), 'mask-no-repeat': V('mask-repeat:no-repeat'), 'mask-repeat-x': V('mask-repeat:repeat-x'),
  'mask-repeat-y': V('mask-repeat:repeat-y'), 'mask-repeat-round': V('mask-repeat:round'), 'mask-repeat-space': V('mask-repeat:space'),
  'mask-no-clip': V('mask-clip:no-clip'), 'mask-circle': V('mask-radial-shape:circle'), 'mask-ellipse': V('mask-radial-shape:ellipse')
};
for (const box of ['border', 'padding', 'content', 'fill', 'stroke', 'view']) {
  STATIC[`mask-clip-${box}`] = V(`mask-clip:${box}`);
  STATIC[`mask-origin-${box}`] = V(`mask-origin:${box}`);
}
for (const [tw, ss] of Object.entries(POSITIONS)) {
  STATIC[`bg-${tw}`] = V(`bg-pos:${ss}`);
  STATIC[`object-${tw}`] = L(`object-pos:${ss}`);
  STATIC[`mask-${tw}`] = V(`mask-position:${ss}`);
  STATIC[`mask-radial-at-${tw}`] = V(`mask-radial-at:${ss}`);
}
for (const s of ['closest-side', 'farthest-side', 'closest-corner', 'farthest-corner']) STATIC[`mask-radial-${s}`] = V(`mask-radial-size:${s}`);

// ---------------------------------------------------------------------------
// functional roots
// ---------------------------------------------------------------------------

/** Handlers receive (value, exact, neg, root) and return a result or null. */
const F = {};
const def = (roots, fn) => { for (const r of [].concat(roots)) F[r] = fn; };

// ---- layout ----------------------------------------------------------------
for (const [tw, ss] of Object.entries({ inset: 'inset', 'inset-x': 'inset-x', 'inset-y': 'inset-y', top: 'top', right: 'right', bottom: 'bottom', left: 'left', start: 'inset-s', end: 'inset-e', 'inset-s': 'inset-s', 'inset-e': 'inset-e', 'inset-bs': 'inset-bs', 'inset-be': 'inset-be' })) {
  def(tw, (v, x, neg) => { const t = spacing(v, x, { neg, keywords: INSET_KEYWORDS }); return t && L(`${ss}:${t}`); });
}
def('z', (v, x, neg) => (v === 'auto' && !neg ? L('z:auto') : ((t) => t && L(`z:${t}`))(number(v, { neg, int: true }))));
def('order', (v, x, neg) => (['first', 'last', 'none'].includes(v) && !neg ? L(`order:${v}`) : ((t) => t && L(`order:${t}`))(number(v, { neg, int: true }))));
for (const axis of ['col', 'row']) {
  def(axis, (v, x, neg) => {
    if (neg) return ((t) => t && L(`${axis}:${t}`))(number(v, { neg, int: true }));
    if (v === 'auto') return L(`${axis}:auto`);
    if (v === 'span-full') return L(`${axis}:full`);
    const m = /^span-(\d+)$/.exec(v);
    if (m) return L(`${axis}:span-${m[1]}`);
    const t = number(v, { int: true });
    return t && L(`${axis}:${t}`);
  });
  def(`${axis}-span`, (v, x, neg) => (neg ? null : v === 'full' ? L(`${axis}-span:full`) : ((t) => t && L(`${axis}-span:${t}`))(number(v, { int: true }))));
  for (const edge of ['start', 'end']) {
    def(`${axis}-${edge}`, (v, x, neg) => (v === 'auto' && !neg ? L(`[grid-${axis === 'col' ? 'column' : 'row'}-${edge}:auto]`) : ((t) => t && L(`${axis}-${edge}:${t}`))(number(v, { neg, int: true }))));
  }
  def(`grid-${axis === 'col' ? 'cols' : 'rows'}`, (v, x, neg) => {
    if (neg) return null;
    const key = `grid-${axis === 'col' ? 'cols' : 'rows'}`;
    if (['none', 'subgrid'].includes(v)) return L(`${key}:${v}`);
    const t = number(v, { int: true });
    return t && L(`${key}:${t}`);
  });
  def(`auto-${axis === 'col' ? 'cols' : 'rows'}`, (v, x, neg) => {
    const key = `auto-${axis === 'col' ? 'cols' : 'rows'}`;
    if (neg) return null;
    if (['auto', 'min', 'max', 'fr'].includes(v)) return L(`${key}:${v}`);
    const p = parseValue(v);
    return p && p.arb !== undefined ? L(`${key}:${arbToken(p.arb)}`) : null;
  });
}
def('flex', (v, x, neg) => {
  if (neg) return null;
  if (['1', 'auto', 'initial', 'none'].includes(v)) return L(`flex:${v}`);
  if (INT.test(v)) return L(`flex:${v}`);
  if (FRACTION.test(v)) return L(`[flex:calc(${v}*100%)]`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? L(`flex:${arbToken(p.arb)}`) : null;
});
def(['grow', 'flex-grow'], (v, x, neg) => (neg ? null : v === '0' ? L('grow-0') : ((t) => t && L(`[flex-grow:${t.replace(/^\[|\]$/g, '')}]`))(number(v))));
def(['shrink', 'flex-shrink'], (v, x, neg) => (neg ? null : v === '0' ? L('shrink-0') : ((t) => t && L(`[flex-shrink:${t.replace(/^\[|\]$/g, '')}]`))(number(v))));
def('basis', (v, x, neg) => (neg ? null : ((t) => t && L(`basis:${t}`))(spacing(v, x, { keywords: { full: 'full', auto: 'auto' }, container: true }))));
def('columns', (v, x, neg) => {
  if (neg) return null;
  if (v === 'auto') return L('cols:auto');
  if (INT.test(v)) return L(`cols:${v}`);
  if (CONTAINER.has(v)) return L(`cols:tw-${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? L(`cols:${arbToken(p.arb)}`) : null;
});
def('aspect', (v, x, neg) => {
  if (neg) return null;
  if (['square', 'video', 'auto'].includes(v)) return L(`aspect:${v}`);
  if (FRACTION.test(v)) return L(`aspect:${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? L(`aspect:${arbToken(p.arb)}`) : null;
});
def('object', (v) => {
  if (['contain', 'cover', 'fill', 'none', 'scale-down'].includes(v)) return L(`object:${v}`);
  if (POSITIONS[v]) return L(`object-pos:${POSITIONS[v]}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? L(`object-pos:${arbToken(p.arb)}`) : null;
});
for (const k of ['overflow', 'overflow-x', 'overflow-y']) def(k, (v) => (['auto', 'hidden', 'clip', 'visible', 'scroll'].includes(v) ? L(`${k}:${v}`) : null));
for (const k of ['overscroll', 'overscroll-x', 'overscroll-y']) def(k, (v) => (['auto', 'contain', 'none'].includes(v) ? L(`${k}:${v}`) : null));
def('float', (v) => (['left', 'right', 'none', 'start', 'end'].includes(v) ? L(`float:${v}`) : null));
def('clear', (v) => (['left', 'right', 'both', 'none', 'start', 'end'].includes(v) ? L(`clear:${v}`) : null));
for (const k of ['justify', 'items', 'self', 'content', 'justify-items', 'justify-self', 'place-content', 'place-items', 'place-self']) {
  def(k, (v, x, neg) => {
    if (neg) return null;
    if (k === 'content' && (v === 'none' || /^[[(]/.test(v))) {
      if (v === 'none') return V('content:none');
      const p = parseValue(v);
      return p && p.arb !== undefined ? V(`content:${arbToken(p.arb)}`) : null;
    }
    if (k === 'justify-self' && (v === 'start' || v === 'end')) return L(`justify-self:flex-${v}`);
    if (ALIGN_VALUES.includes(v) || v === 'auto') return L(`${k}:${v}`);
    return null;
  });
}
for (const k of ['break-before', 'break-after', 'break-inside']) def(k, (v) => (/^[a-z-]+$/.test(v) ? L(`${k}:${v}`) : null));
def('border-spacing', (v, x, neg) => (neg ? null : ((t) => t && L(`border-spacing:${t}`))(spacing(v, x))));
def('border-spacing-x', (v, x, neg) => (neg ? null : ((t) => t && L(`border-spacing-x:${t}`))(spacing(v, x))));
def('border-spacing-y', (v, x, neg) => (neg ? null : ((t) => t && L(`border-spacing-y:${t}`))(spacing(v, x))));
def('@container', (v) => (/^[a-zA-Z][\w-]*$/.test(v) ? [L('container-type:inline'), L(`container-name:${v}`)] : null));

// ---- spacing ---------------------------------------------------------------
for (const [tw, side] of Object.entries({ p: '', px: 'x', py: 'y', pt: 't', pr: 'r', pb: 'b', pl: 'l', ps: 's', pe: 'e', pbs: 'bs', pbe: 'be' })) {
  def(tw, (v, x, neg) => (neg ? null : ((t) => t && S(`p${SIDES[side]}:${t}`))(spacing(v, x, { fractions: false }))));
}
for (const [tw, side] of Object.entries({ m: '', mx: 'x', my: 'y', mt: 't', mr: 'r', mb: 'b', ml: 'l', ms: 's', me: 'e', mbs: 'bs', mbe: 'be' })) {
  def(tw, (v, x, neg) => ((t) => t && S(`m${SIDES[side]}:${t}`))(spacing(v, x, { neg, fractions: false, keywords: { auto: neg ? null : 'auto' } })));
}
for (const [tw, ss] of Object.entries({ gap: 'g', 'gap-x': 'g-x', 'gap-y': 'g-y' })) {
  def(tw, (v, x, neg) => (neg ? null : ((t) => t && S(`${ss}:${t}`))(spacing(v, x, { fractions: false }))));
}
const WIDTH_LIKE = ['w', 'min-w', 'max-w', 'size', 'inline', 'min-inline', 'max-inline'];
for (const k of [...WIDTH_LIKE, 'h', 'min-h', 'max-h', 'block', 'min-block', 'max-block']) {
  def(k, (v, x, neg) => {
    if (neg) return null;
    if (k === 'max-w' && v === 'prose') return S('max-w:[65ch]');
    const m = /^screen-(sm|md|lg|xl|2xl)$/.exec(v);
    if (m && k.startsWith('max')) return S(`${k}:[${BREAKPOINT[m[1]]}]`);
    const t = spacing(v, x, { keywords: SIZE_KEYWORDS, container: WIDTH_LIKE.includes(k) });
    return t && S(`${k}:${t}`);
  });
}
for (const axis of ['x', 'y']) {
  def(`space-${axis}`, (v, x, neg) => ((t) => t && V(`space-${axis}:${t}`))(spacing(v, x, { neg, fractions: false })));
}

// ---- typography ------------------------------------------------------------
def('text', (v, x, neg) => {
  if (neg) return null;
  if (['left', 'center', 'right', 'justify', 'start', 'end'].includes(v)) return V(`text:${v}`);
  const [size, lh] = splitModifier(v);
  if (inTheme('fontSize', size)) return V(`text-size:${size}`);
  if (TEXT_SIZES.has(size)) {
    const out = [V(`text-size:${x ? `tw-${size}` : FONT_SIZE_SEMANTIC[size]}`)];
    if (lh !== null) {
      const l = leading(lh, x);
      if (!l) return null;
      out.push(V(`leading:${l}`));
    }
    return out.length === 1 ? out[0] : out;
  }
  const c = color(v);
  if (c) return V(`text:${c}`);
  const p = parseValue(size);
  if (p && p.arb !== undefined && isLengthArb(p)) {
    const out = [V(`text-size:${arbToken(p.arb)}`)];
    if (lh !== null) { const l = leading(lh, x); if (!l) return null; out.push(V(`leading:${l}`)); }
    return out.length === 1 ? out[0] : out;
  }
  return null;
});
function leading(v) {
  if (LEADING.has(v)) return v;
  if (NUM.test(v)) return `tw-${v}`;
  if (v === 'px') return '[1px]';
  const p = parseValue(v);
  return p && p.arb !== undefined ? arbToken(p.arb) : null;
}
def('leading', (v, x, neg) => (neg ? null : ((t) => t && V(`leading:${t}`))(leading(v, x))));
def('tracking', (v, x, neg) => {
  if (TRACKING.has(v)) return V(`tracking:${neg ? '-' : ''}${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`tracking:${neg ? negArb(p.arb) : arbToken(p.arb)}`) : null;
});
def('font', (v, x, neg) => {
  if (neg) return null;
  if (WEIGHTS.has(v)) return V(`font:tw-${v}`);
  if (inTheme('fontFamily', v)) return V(`font-family:${v}`);
  if (['sans', 'serif', 'mono'].includes(v)) return V(`font:${v}`);
  const p = parseValue(v);
  if (!p || p.arb === undefined) return null;
  if (p.hint === 'number' || /^\d+$/.test(p.arb)) return V(`font:${arbToken(p.arb)}`);
  return V(`font-family:${arbToken(p.arb)}`);
});
def('font-stretch', (v) => {
  if (/^\d+%$/.test(v)) return V(`font-stretch:${v.slice(0, -1)}`);
  if (/^[a-z-]+$/.test(v)) return V(`font-stretch:${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`font-stretch:${arbToken(p.arb)}`) : null;
});
def('font-features', (v) => { const p = parseValue(v); return p && p.arb !== undefined ? V(`font-features:${arbToken(p.arb)}`) : null; });
def('decoration', (v, x, neg) => {
  if (neg) return null;
  if (['solid', 'double', 'dotted', 'dashed', 'wavy'].includes(v)) return V(`decoration-${v}`);
  if (['auto', 'from-font'].includes(v)) return V(`decoration-thickness:${v}`);
  if (INT.test(v)) return V(`decoration-thickness:${v}`);
  const c = color(v);
  if (c) return V(`decoration:${c}`);
  const p = parseValue(v);
  if (p && p.arb !== undefined && isLengthArb(p)) return V(`decoration-thickness:${arbToken(p.arb)}`);
  return null;
});
def('underline-offset', (v, x, neg) => (v === 'auto' && !neg ? V('underline-offset:auto') : ((t) => t && V(`underline-offset:${t}`))(number(v, { neg }))));
def('indent', (v, x, neg) => ((t) => t && V(`indent:${t}`))(spacing(v, x, { neg, fractions: false })));
def('align', (v) => (['baseline', 'top', 'middle', 'bottom', 'text-top', 'text-bottom', 'sub', 'super'].includes(v) ? V(`align:${v}`) : ((p) => p && p.arb !== undefined ? V(`[vertical-align:${p.arb}]`) : null)(parseValue(v))));
def('whitespace', (v) => (['normal', 'nowrap', 'pre', 'pre-line', 'pre-wrap', 'break-spaces'].includes(v) ? V(`whitespace:${v}`) : null));
def('hyphens', (v) => (['none', 'manual', 'auto'].includes(v) ? V(`hyphens:${v}`) : null));
def('line-clamp', (v, x, neg) => (neg ? null : v === 'none' ? V('line-clamp:none') : ((t) => t && V(`line-clamp:${t}`))(number(v, { int: true }))));
def('list', (v) => {
  if (['inside', 'outside'].includes(v)) return V(`list:${v}`);
  if (/^[a-z-]+$/.test(v)) return V(`list:${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`list:${arbToken(p.arb)}`) : null;
});
def('list-image', (v) => (v === 'none' ? V('list-image:none') : ((p) => p && p.arb !== undefined ? V(`list-image:${arbToken(p.arb)}`) : null)(parseValue(v))));
def('tab', (v) => ((t) => t && V(`tab-size:${t}`))(number(v, { int: true })));
def('placeholder', (v) => ((c) => c && V(`placeholder:text:${c}`))(color(v)));

// ---- backgrounds -----------------------------------------------------------
def('bg', (v, x, neg) => {
  if (neg) return null;
  const c = color(v);
  if (c) return V(`bg:${c}`);
  const p = parseValue(v);
  if (!p || p.arb === undefined) return null;
  const val = plain(p.arb);
  if (p.hint === 'url' || p.hint === 'image' || /^(url\(|(repeating-)?(linear|radial|conic)-gradient\(|image-set\()/.test(val)) return V(`bg-image:${arbToken(p.arb)}`);
  if (p.hint === 'position') return V(`bg-pos:${arbToken(p.arb)}`);
  if (p.hint === 'length' || p.hint === 'size' || p.hint === 'bg-size') return V(`bg-size:${arbToken(p.arb)}`);
  return V(`bg:${arbToken(p.arb)}`);
});
def('bg-size', (v) => ((p) => p && p.arb !== undefined ? V(`bg-size:${arbToken(p.arb)}`) : null)(parseValue(v)));
def('bg-position', (v) => ((p) => p && p.arb !== undefined ? V(`bg-pos:${arbToken(p.arb)}`) : null)(parseValue(v)));
def('bg-linear', (v, x, neg) => {
  const m = /^to-(t|tr|r|br|b|bl|l|tl)$/.exec(v);
  if (m && !neg) return V(`bg-image:linear-to-${m[1]}`);
  if (INT.test(v)) return V(`bg-image:linear-${neg ? '-' : ''}${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined && !neg ? V(`bg-image:gradient-${arbToken(p.arb)}`) : null;
});
def('bg-radial', (v, x, neg) => ((p) => p && p.arb !== undefined && !neg ? V(`bg-image:radial-${arbToken(p.arb)}`) : null)(parseValue(v)));
def('bg-conic', (v, x, neg) => {
  if (INT.test(v)) return V(`bg-image:conic-${neg ? '-' : ''}${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined && !neg ? V(`bg-image:conic-${arbToken(p.arb)}`) : null;
});
def('bg-gradient-to', (v) => (/^(t|tr|r|br|b|bl|l|tl)$/.test(v) ? V(`bg-image:gradient-to-${v}`) : null));
for (const stop of ['from', 'via', 'to']) {
  def(stop, (v, x, neg) => {
    if (neg) return null;
    if (/^\d+(\.\d+)?%$/.test(v)) return V(`${stop}-pos:${v.slice(0, -1)}`);
    const c = color(v);
    if (c) return V(`${stop}:${c}`);
    const p = parseValue(v);
    if (p && p.arb !== undefined && (p.hint === 'length' || p.hint === 'percentage' || /^\d+(\.\d+)?(%|px|rem|em)$/.test(p.arb))) return V(`${stop}-pos:${arbToken(p.arb)}`);
    return null;
  });
}
def('bg-blend', (v) => (BLEND.includes(v) ? V(`bg-blend:${v}`) : null));
def('mix-blend', (v) => (BLEND.includes(v) ? V(`mix-blend:${v}`) : null));
def('bg-clip', (v) => (['text', 'border', 'padding', 'content'].includes(v) ? V(`bg-clip:${v}`) : null));
def('bg-origin', (v) => (['border', 'padding', 'content'].includes(v) ? V(`bg-origin:${v}`) : null));

// ---- borders ---------------------------------------------------------------
function borderWidth(v, x) {
  if (v === '') return x ? '1' : 'thin';
  if (INT.test(v)) return x ? v : ({ 0: 'none', 1: 'thin', 2: 'regular', 3: 'thick', 4: 'tiny', 8: 'small' }[v] || v);
  const p = parseValue(v);
  if (p && p.arb !== undefined && isLengthArb(p)) return arbToken(p.arb);
  return null;
}
for (const [twSide, ssSide] of Object.entries(SIDES)) {
  const root = `border${twSide ? `-${twSide}` : ''}`;
  def(root, (v, x, neg) => {
    if (neg) return null;
    if (LINE_STYLES.includes(v) && !twSide) return V(`border-style:${v}`);
    const w = borderWidth(v, x);
    if (w !== null) {
      if (twSide === 'x' || twSide === 'y') return V(`border${ssSide}-w:${w}`);
      return V(`border${ssSide}-w:${w}`);
    }
    const c = color(v);
    return c ? V(`border${ssSide}:${c}`) : null;
  });
}
def('divide', (v, x, neg) => {
  if (neg) return null;
  if (LINE_STYLES.includes(v)) return V(`divide-style:${v}`);
  const c = color(v);
  return c ? V(`divide:${c}`) : null;
});
for (const axis of ['x', 'y']) {
  def(`divide-${axis}`, (v, x, neg) => {
    if (neg) return null;
    const w = borderWidth(v, x);
    if (w !== null) return V(`divide-${axis}-w:${w}`);
    const c = color(v);
    return c ? V(`divide-${axis}:${c}`) : null;
  });
}
for (const corner of ['', 's', 'e', 't', 'r', 'b', 'l', 'ss', 'se', 'ee', 'es', 'tl', 'tr', 'br', 'bl']) {
  const root = `rounded${corner ? `-${corner}` : ''}`;
  def(root, (v, x, neg) => {
    if (neg) return null;
    const table = x ? RADIUS_EXACT : RADIUS_SEMANTIC;
    let t = Object.prototype.hasOwnProperty.call(table, v) ? table[v] : (inTheme('radius', v) ? v : null);
    if (t === null) {
      const p = parseValue(v);
      if (!p || p.arb === undefined) return null;
      t = arbToken(p.arb);
    }
    return V(`${root}:${t}`);
  });
}
def('outline', (v, x, neg) => {
  if (neg) return null;
  if (v === '') return V(`outline-w:${x ? '1' : 'thin'}`);
  if (['solid', 'dashed', 'dotted', 'double'].includes(v)) return V(`outline-style:${v}`);
  if (v === 'hidden') return V('outline:hidden');
  if (v === 'none') return V('outline:none');
  const w = INT.test(v) ? v : null;
  if (w !== null) return V(`outline-w:${w}`);
  const c = color(v);
  if (c) return V(`outline:${c}`);
  const p = parseValue(v);
  if (p && p.arb !== undefined && isLengthArb(p)) return V(`outline-w:${arbToken(p.arb)}`);
  return null;
});
def('outline-offset', (v, x, neg) => ((t) => t && V(`outline-offset:${t}`))(number(v, { neg })));

// ---- effects ---------------------------------------------------------------
function shadowLike(prefix, sizes, colorPrefix) {
  return (v, x, neg) => {
    if (neg) return null;
    if (v === 'initial') return V(`${colorPrefix}:initial`);
    const [size] = splitModifier(v);
    if (Object.prototype.hasOwnProperty.call(sizes, size) && size === v) {
      const t = sizes[size];
      return t === null ? null : V(`${prefix}:${t}`);
    }
    const c = color(v);
    if (c) return V(`${colorPrefix}:${c}`);
    const p = parseValue(v);
    if (!p || p.arb === undefined) return null;
    if (isColorArb(p)) return V(`${colorPrefix}:${arbToken(p.arb)}`);
    return V(`${prefix}:${arbToken(p.arb)}`);
  };
}
F.shadow = (v, x, neg) => (inTheme('shadow', v) ? V(`shadow:${v}`) : shadowLike('shadow', x ? SHADOW_EXACT : SHADOW_SEMANTIC, 'shadow-color')(v, x, neg));
def('inset-shadow', shadowLike('inset-shadow', { '': 'tw-sm', '2xs': 'tw-2xs', xs: 'tw-xs', sm: 'tw-sm', none: 'none' }, 'inset-shadow-color'));
def('text-shadow', shadowLike('text-shadow', { '': 'tw-md', '2xs': 'tw-2xs', xs: 'tw-xs', sm: 'tw-sm', md: 'tw-md', lg: 'tw-lg', none: 'none' }, 'text-shadow-color'));
F['drop-shadow'] = (v, x, neg) => shadowLike('drop-shadow', x
  ? { '': 'tw-sm', xs: 'tw-xs', sm: 'tw-sm', md: 'tw-md', lg: 'tw-lg', xl: 'tw-xl', '2xl': 'tw-2xl', none: 'none' }
  : { '': 'small', xs: 'tiny', sm: 'small', md: 'medium', lg: 'big', xl: 'giant', '2xl': 'giant', none: 'none' }, 'drop-shadow-color')(v, x, neg);
function ringLike(prefix, colorPrefix) {
  return (v, x, neg) => {
    if (neg) return null;
    if (v === '') return V(`${prefix}:1`);
    if (INT.test(v)) return V(`${prefix}:${v}`);
    const c = color(v);
    if (c) return V(`${colorPrefix}:${c}`);
    const p = parseValue(v);
    if (!p || p.arb === undefined) return null;
    return V(isColorArb(p) ? `${colorPrefix}:${arbToken(p.arb)}` : `${prefix}:${arbToken(p.arb)}`);
  };
}
def('ring', ringLike('ring', 'ring-color'));
def('inset-ring', ringLike('inset-ring', 'inset-ring-color'));
def('ring-offset', (v, x, neg) => {
  if (neg) return null;
  if (INT.test(v)) return V(`ring-offset:${v}`);
  const c = color(v);
  if (c) return V(`ring-offset-color:${c}`);
  const p = parseValue(v);
  if (!p || p.arb === undefined) return null;
  return V(isColorArb(p) ? `ring-offset-color:${arbToken(p.arb)}` : `ring-offset:${arbToken(p.arb)}`);
});
def('opacity', (v, x, neg) => (neg ? null : ((t) => t && V(`opacity:${t}`))(number(v))));

// ---- filters ---------------------------------------------------------------
for (const pre of ['', 'backdrop-']) {
  def(`${pre}blur`, (v, x, neg) => {
    if (neg) return null;
    if (v === 'none') return V(`${pre}blur:none`);
    if (v === '') return V(`${pre}blur:${x ? 'tw-sm' : 'medium'}`);
    if (['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'].includes(v)) return V(`${pre}blur:${x ? `tw-${v}` : BLUR_SEMANTIC[v]}`);
    const p = parseValue(v);
    return p && p.arb !== undefined ? V(`${pre}blur:${arbToken(p.arb)}`) : null;
  });
  for (const f of ['brightness', 'contrast', 'saturate']) {
    def(`${pre}${f}`, (v, x, neg) => (neg ? null : ((t) => t && V(`${pre}${f}:${t}`))(number(v))));
  }
  for (const f of ['grayscale', 'invert', 'sepia']) {
    def(`${pre}${f}`, (v, x, neg) => (neg ? null : v === '' ? V(`${pre}${f}:100`) : ((t) => t && V(`${pre}${f}:${t}`))(number(v))));
  }
  def(`${pre}hue-rotate`, (v, x, neg) => ((t) => t && V(`${pre}hue-rotate:${t}`))(number(v, { neg })));
}
def('backdrop-opacity', (v, x, neg) => (neg ? null : ((t) => t && V(`backdrop-opacity:${t}`))(number(v))));
def('filter', (v) => (v === 'none' ? V('filter:none') : ((p) => p && p.arb !== undefined ? V(`filter:${arbToken(p.arb)}`) : null)(parseValue(v))));
def('backdrop-filter', (v) => (v === 'none' ? V('backdrop-filter:none') : ((p) => p && p.arb !== undefined ? V(`backdrop-filter:${arbToken(p.arb)}`) : null)(parseValue(v))));

// ---- transitions & animation ------------------------------------------------
def('transition', (v, x, neg) => {
  if (neg) return null;
  if (v === '') return V('transition:DEFAULT');
  if (['all', 'colors', 'opacity', 'shadow', 'transform', 'none'].includes(v)) return V(`transition:${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`[transition-property:${p.arb}]`) : null;
});
def('duration', (v, x, neg) => (neg ? null : v === 'initial' ? V('[transition-duration:initial]') : ((t) => t && V(`duration:${t}`))(number(v))));
def('delay', (v, x, neg) => (neg ? null : ((t) => t && V(`delay:${t}`))(number(v))));
def('ease', (v) => (v === 'initial' ? V('[transition-timing-function:initial]') : ['linear', 'in', 'out', 'in-out'].includes(v) ? V(`ease:${v}`) : ((p) => p && p.arb !== undefined ? V(`ease:${arbToken(p.arb)}`) : null)(parseValue(v))));
def('animate', (v) => (['none', 'spin', 'ping', 'pulse', 'bounce'].includes(v) ? V(`animate:${v}`) : ((p) => p && p.arb !== undefined ? V(`animate:${arbToken(p.arb)}`) : null)(parseValue(v))));
def('will-change', (v) => {
  const map = { auto: 'auto', scroll: 'scroll', contents: 'contents', transform: 'transform' };
  if (map[v]) return V(`will-change:${map[v]}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`will-change:${arbToken(p.arb)}`) : null;
});

// ---- transforms ------------------------------------------------------------
const TRANSLATE_KW = { full: 'full', px: null };
for (const [tw, ss] of Object.entries({ translate: 'translate', 'translate-x': 'translate-x', 'translate-y': 'translate-y', 'translate-z': 'translate-z' })) {
  def(tw, (v, x, neg) => {
    if (v === 'none' && !neg && tw === 'translate') return V('translate:none');
    if (v === 'px') return V(`${ss}:${neg ? '-' : ''}${x ? 'tw-px' : 'thin'}`);
    const t = spacing(v, x, { neg, keywords: TRANSLATE_KW, fractions: tw !== 'translate-z' });
    return t && V(`${ss}:${t}`);
  });
}
for (const k of ['scale', 'scale-x', 'scale-y', 'scale-z']) {
  def(k, (v, x, neg) => (v === 'none' && k === 'scale' && !neg ? V('scale:none') : ((t) => t && V(`${k}:${t}`))(number(v, { neg }))));
}
for (const k of ['rotate', 'rotate-x', 'rotate-y', 'rotate-z']) {
  def(k, (v, x, neg) => (v === 'none' && k === 'rotate' && !neg ? V('rotate:none') : ((t) => t && V(`${k}:${t}`))(number(v, { neg }))));
}
for (const k of ['skew', 'skew-x', 'skew-y']) def(k, (v, x, neg) => ((t) => t && V(`${k}:${t}`))(number(v, { neg })));
def('transform', (v) => (v === '' ? V('transform-cpu') : ((p) => p && p.arb !== undefined ? V(`[transform:${p.arb}]`) : null)(parseValue(v))));
def('origin', (v) => {
  const map = { center: 'center', top: 'top', 'top-right': 'top-right', right: 'right', 'bottom-right': 'bottom-right', bottom: 'bottom', 'bottom-left': 'bottom-left', left: 'left', 'top-left': 'top-left' };
  if (map[v]) return V(`origin:${map[v]}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`origin:${arbToken(p.arb)}`) : null;
});
def('perspective', (v) => {
  if (PERSPECTIVE.has(v)) return V(`perspective:${v}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`perspective:${arbToken(p.arb)}`) : null;
});
def('perspective-origin', (v) => {
  if (POSITIONS[v]) return V(`perspective-origin:${POSITIONS[v]}`);
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`perspective-origin:${arbToken(p.arb)}`) : null;
});
def('zoom', (v, x, neg) => (neg ? null : ((t) => t && V(`zoom:${t}`))(number(v))));

// ---- interactivity ---------------------------------------------------------
def('accent', (v) => (v === 'auto' ? V('accent:auto') : ((c) => c && V(`accent:${c}`))(color(v))));
def('caret', (v) => ((c) => c && V(`caret:${c}`))(color(v)));
def('cursor', (v) => (/^[a-z-]+$/.test(v) ? V(`cursor:${v}`) : ((p) => p && p.arb !== undefined ? V(`cursor:${arbToken(p.arb)}`) : null)(parseValue(v))));
def('touch', (v) => (['auto', 'none', 'manipulation', 'pan-x', 'pan-left', 'pan-right', 'pan-y', 'pan-up', 'pan-down', 'pinch-zoom'].includes(v) ? V(`touch:${v}`) : null));
def('select', (v) => (['none', 'text', 'all', 'auto'].includes(v) ? V(`select:${v}`) : null));
def('resize', (v) => (['none', 'x', 'y'].includes(v) ? V(`resize:${v}`) : null));
def('scheme', (v) => (['normal', 'dark', 'light', 'light-dark', 'only-dark', 'only-light'].includes(v) ? V(`color-scheme:${v}`) : null));
def('snap', (v) => (['none', 'x', 'y', 'both'].includes(v) ? V(`snap-axis:${v}`) : null));
def('scrollbar', (v) => {
  if (['auto', 'thin', 'none'].includes(v)) return V(`scrollbar:${v}`);
  return null;
});
def('scrollbar-gutter', (v) => (['auto', 'stable', 'both'].includes(v) ? V(`scrollbar-gutter:${v}`) : null));
def('scrollbar-thumb', (v) => ((c) => c && V(`scrollbar-thumb:${c}`))(color(v)));
def('scrollbar-track', (v) => ((c) => c && V(`scrollbar-track:${c}`))(color(v)));
for (const [tw, side] of Object.entries({ '': '', x: 'x', y: 'y', t: 't', r: 'r', b: 'b', l: 'l', s: 's', e: 'e', bs: 'bs', be: 'be' })) {
  def(`scroll-m${tw}`, (v, x, neg) => ((t) => t && V(`scroll-m${side ? `-${side}` : ''}:${t}`))(spacing(v, x, { neg, fractions: false })));
  def(`scroll-p${tw}`, (v, x, neg) => (neg ? null : ((t) => t && V(`scroll-p${side ? `-${side}` : ''}:${t}`))(spacing(v, x, { fractions: false }))));
}
def('contain', (v) => (['none', 'content', 'strict', 'size', 'inline-size', 'layout', 'paint', 'style'].includes(v) ? V(`contain:${v}`) : ((p) => p && p.arb !== undefined ? V(`contain:${arbToken(p.arb)}`) : null)(parseValue(v))));
def('fill', (v) => (v === 'none' ? V('fill:none') : ((c) => c && V(`fill:${c}`))(color(v))));
def('stroke', (v, x, neg) => {
  if (neg) return null;
  if (v === 'none') return V('stroke:none');
  if (NUM.test(v)) return V(`stroke-w:${v}`);
  const c = color(v);
  if (c) return V(`stroke:${c}`);
  const p = parseValue(v);
  if (p && p.arb !== undefined) return V(isLengthArb(p) ? `stroke-w:${arbToken(p.arb)}` : `stroke:${arbToken(p.arb)}`);
  return null;
});

// ---- masks -----------------------------------------------------------------
def('mask', (v) => {
  const p = parseValue(v);
  return p && p.arb !== undefined ? V(`mask-image:${arbToken(p.arb)}`) : null;
});
def('mask-size', (v) => ((p) => p && p.arb !== undefined ? V(`mask-size:${arbToken(p.arb)}`) : null)(parseValue(v)));
def('mask-position', (v) => ((p) => p && p.arb !== undefined ? V(`mask-position:${arbToken(p.arb)}`) : null)(parseValue(v)));
/** mask stop: percentage / spacing number / colour / arbitrary */
function maskStop(v, x) {
  if (/^\d+(\.\d+)?%$/.test(v)) return { pos: v.slice(0, -1) + '%' };
  if (NUM.test(v)) return { pos: x ? `tw-${v}` : `tw-${v}` };
  const c = color(v);
  if (c) return { color: c };
  const p = parseValue(v);
  if (!p || p.arb === undefined) return null;
  return isColorArb(p) ? { color: arbToken(p.arb) } : { pos: arbToken(p.arb) };
}
for (const edge of ['t', 'r', 'b', 'l', 'x', 'y', 'linear', 'radial', 'conic']) {
  for (const end of ['from', 'to']) {
    def(`mask-${edge}-${end}`, (v, x, neg) => {
      if (neg) return null;
      const s = maskStop(v, x);
      if (!s) return null;
      return s.color !== undefined ? V(`mask-${edge}-${end}-color:${s.color}`) : V(`mask-${edge}-${end}:${s.pos.replace(/%$/, '')}`);
    });
  }
}
for (const k of ['mask-linear', 'mask-conic']) {
  def(k, (v, x, neg) => {
    if (INT.test(v)) return V(`${k}:${neg ? '-' : ''}${v}`);
    const p = parseValue(v);
    return p && p.arb !== undefined && !neg ? V(`${k}:${arbToken(p.arb)}`) : null;
  });
}
def('mask-radial', (v) => ((p) => p && p.arb !== undefined ? V(`mask-radial:${arbToken(p.arb)}`) : null)(parseValue(v)));
def('mask-radial-at', (v) => ((p) => p && p.arb !== undefined ? V(`mask-radial-at:${arbToken(p.arb)}`) : null)(parseValue(v)));

// ---------------------------------------------------------------------------
// entry point
// ---------------------------------------------------------------------------

/**
 * @param {string} base - class without variants / important marker
 * @param {boolean} exact
 * @returns {{cat:string,val:string}|Array<{cat:string,val:string}>|null}
 */
export function convertTailwind(base, exact, theme) {
  if (!base) return null;
  THEME = theme || {};
  const neg = base.startsWith('-');
  const b = neg ? base.slice(1) : base;
  // project utilities declared with @utility (registered in every attribute; visual is the default home)
  if (!neg && inTheme('utilities', b)) return V(b);
  if (THEME.functionalUtilities) {
    for (const p of THEME.functionalUtilities) {
      if (b.startsWith(`${p}-`)) {
        const pv = parseValue(b.slice(p.length + 1));
        if (pv) return V(`${p}:${pv.arb !== undefined ? arbToken(pv.arb) : pv.name}`);
      }
    }
  }
  if (!neg && Object.prototype.hasOwnProperty.call(STATIC, b)) return STATIC[b];

  // Root = longest known prefix of the part before any `[` / `(`.
  const cut = b.search(/[[(]/);
  const head = cut === -1 ? b : b.slice(0, cut);
  const parts = head.split('-');
  for (let i = parts.length; i >= 1; i--) {
    const root = parts.slice(0, i).join('-');
    const handler = F[root];
    if (!handler) continue;
    let value = b.slice(root.length);
    if (value && !value.startsWith('-')) continue; // `inset` vs `insetx`
    value = value.slice(1);
    // `border` (no value) is a value, `border-` is not
    if (!value && b.length !== root.length) continue;
    const res = handler(value, !!exact, neg, root);
    if (res) return res;
  }
  return null;
}

export default { convertTailwind };
