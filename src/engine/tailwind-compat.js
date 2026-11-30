/**
 * SenangStart CSS - Tailwind v4 compatibility layer for the registry
 *
 * Applied once, after the registry is built from the definitions. It does two
 * things:
 *
 *  1. Composition. Like Tailwind, every filter function, backdrop-filter
 *     function and box-shadow layer is held in its own non-inheriting custom
 *     property, and the real property is assembled from all of them, so
 *     `blur:small brightness:dim` or `shadow:big ring:regular` stack instead of
 *     the last one winning.
 *
 *  2. Value coverage. Tailwind's value grammar (`tw-*` theme keys, any spacing
 *     multiple, fractions, viewport units, negative values) is added to the
 *     existing utilities without changing what the semantic SenangStart values
 *     resolve to.
 *
 * Values are Tailwind v4.3's defaults (tailwindcss/theme.css); see
 * scripts/tw-css.mjs to compare any class against Tailwind.
 */

// ---------------------------------------------------------------------------
// Tailwind v4 theme values used by the `tw-*` keys
// ---------------------------------------------------------------------------

export const TW_CONTAINER = {
  '3xs': '16rem', '2xs': '18rem', xs: '20rem', sm: '24rem', md: '28rem', lg: '32rem', xl: '36rem',
  '2xl': '42rem', '3xl': '48rem', '4xl': '56rem', '5xl': '64rem', '6xl': '72rem', '7xl': '80rem'
};

export const TW_BREAKPOINT = { sm: '40rem', md: '48rem', lg: '64rem', xl: '80rem', '2xl': '96rem' };

export const TW_BLUR = { xs: '4px', sm: '8px', md: '12px', lg: '16px', xl: '24px', '2xl': '40px', '3xl': '64px' };

/** v4 shadow names. SenangStart's historical `tw-sm`/`tw-DEFAULT` keys keep their v3 meaning. */
export const TW_SHADOW_V4 = {
  '2xs': '0 1px rgb(0 0 0 / 0.05)',
  xs: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
  sm: '0 1px 3px 0 rgb(0 0 0 / 0.1), 0 1px 2px -1px rgb(0 0 0 / 0.1)',
  md: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
  lg: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)',
  xl: '0 20px 25px -5px rgb(0 0 0 / 0.1), 0 8px 10px -6px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 50px -12px rgb(0 0 0 / 0.25)'
};

export const TW_INSET_SHADOW = {
  '2xs': 'inset 0 1px rgb(0 0 0 / 0.05)',
  xs: 'inset 0 1px 1px rgb(0 0 0 / 0.05)',
  sm: 'inset 0 2px 4px rgb(0 0 0 / 0.05)'
};

export const TW_DROP_SHADOW = {
  xs: '0 1px 1px rgb(0 0 0 / 0.05)',
  sm: '0 1px 2px rgb(0 0 0 / 0.15)',
  md: '0 3px 3px rgb(0 0 0 / 0.12)',
  lg: '0 4px 4px rgb(0 0 0 / 0.15)',
  xl: '0 9px 7px rgb(0 0 0 / 0.1)',
  '2xl': '0 25px 25px rgb(0 0 0 / 0.15)'
};

export const TW_TEXT_SHADOW = {
  '2xs': '0px 1px 0px rgb(0 0 0 / 0.15)',
  xs: '0px 1px 1px rgb(0 0 0 / 0.2)',
  sm: '0px 1px 0px rgb(0 0 0 / 0.075), 0px 1px 1px rgb(0 0 0 / 0.075), 0px 2px 2px rgb(0 0 0 / 0.075)',
  md: '0px 1px 1px rgb(0 0 0 / 0.1), 0px 1px 2px rgb(0 0 0 / 0.1), 0px 2px 4px rgb(0 0 0 / 0.1)',
  lg: '0px 1px 2px rgb(0 0 0 / 0.1), 0px 3px 2px rgb(0 0 0 / 0.1), 0px 4px 8px rgb(0 0 0 / 0.1)'
};

export const TW_RADIUS_V4 = {
  xs: '0.125rem', sm: '0.25rem', md: '0.375rem', lg: '0.5rem', xl: '0.75rem', '2xl': '1rem', '3xl': '1.5rem', '4xl': '2rem'
};

export const TW_TRACKING = { tighter: '-0.05em', tight: '-0.025em', normal: '0em', wide: '0.025em', wider: '0.05em', widest: '0.1em' };
export const TW_LEADING = { tight: '1.25', snug: '1.375', normal: '1.5', relaxed: '1.625', loose: '2' };
export const TW_PERSPECTIVE = { dramatic: '100px', near: '300px', normal: '500px', midrange: '800px', distant: '1200px' };
export const TW_FONT_FAMILY = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"',
  serif: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
  mono: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace'
};

export const TW_EASE = {
  linear: 'linear', in: 'cubic-bezier(0.4, 0, 1, 1)', out: 'cubic-bezier(0, 0, 0.2, 1)', 'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)'
};

// ---------------------------------------------------------------------------
// Composite declarations
// ---------------------------------------------------------------------------

export const FILTER_FUNCTIONS = ['blur', 'brightness', 'contrast', 'grayscale', 'hue-rotate', 'invert', 'saturate', 'sepia', 'drop-shadow'];
export const BACKDROP_FUNCTIONS = ['blur', 'brightness', 'contrast', 'grayscale', 'hue-rotate', 'invert', 'opacity', 'saturate', 'sepia'];

export const FILTER_DECL = `filter: ${FILTER_FUNCTIONS.map((f) => `var(--ss-${f},)`).join(' ')};`;
const BACKDROP_LIST = BACKDROP_FUNCTIONS.map((f) => `var(--ss-backdrop-${f},)`).join(' ');
export const BACKDROP_DECL = `-webkit-backdrop-filter: ${BACKDROP_LIST}; backdrop-filter: ${BACKDROP_LIST};`;

const NO_SHADOW = '0 0 #0000';
export const BOX_SHADOW_LAYERS = ['--ss-inset-shadow', '--ss-inset-ring-shadow', '--ss-ring-offset-shadow', '--ss-ring-shadow', '--ss-shadow'];
export const BOX_SHADOW_DECL = `box-shadow: ${BOX_SHADOW_LAYERS.map((v) => `var(${v}, ${NO_SHADOW})`).join(', ')};`;

/** Variables the gradient-mask utilities set (definitions/modern.js). */
export const MASK_VARIABLES = [
  '--ss-mask-linear', '--ss-mask-radial', '--ss-mask-conic',
  ...['top', 'right', 'bottom', 'left'].flatMap((s) => [`--ss-mask-${s}`, ...['from', 'to'].flatMap((e) => [`--ss-mask-${s}-${e}-position`, `--ss-mask-${s}-${e}-color`])]),
  ...['linear', 'radial', 'conic'].flatMap((l) => [`--ss-mask-${l}-stops`, `--ss-mask-${l}-position`, ...['from', 'to'].flatMap((e) => [`--ss-mask-${l}-${e}-position`, `--ss-mask-${l}-${e}-color`])]),
  '--ss-mask-radial-shape', '--ss-mask-radial-size'
];

/** Non-inheriting @property registrations for the composition variables (emitted only when used). */
export const COMPAT_PROPERTIES = {
  ...Object.fromEntries(FILTER_FUNCTIONS.map((f) => [`--ss-${f}`, null])),
  ...Object.fromEntries(BACKDROP_FUNCTIONS.map((f) => [`--ss-backdrop-${f}`, null])),
  ...Object.fromEntries(BOX_SHADOW_LAYERS.map((v) => [v, NO_SHADOW])),
  '--ss-shadow-color': null,
  '--ss-inset-shadow-color': null,
  '--ss-inset-ring-color': null,
  '--ss-drop-shadow-color': null,
  '--ss-text-shadow-color': null,
  '--ss-ring-offset-width': '0px',
  '--ss-scale-z': '1',
  '--ss-scroll-snap-strictness': 'proximity',
  '--ss-border-style': 'solid',
  '--ss-scrollbar-thumb': null,
  '--ss-scrollbar-track': null,
  ...Object.fromEntries(MASK_VARIABLES.map((v) => [v, null]))
};

/**
 * Wrap every colour inside a shadow value in `var(<name>, <colour>)` so a
 * `*-color` utility can recolour it (Tailwind's replaceShadowColors).
 * @param {string} value
 * @param {string} varName
 */
export function replaceShadowColors(value, varName) {
  if (!value || value === 'none' || value.includes(`var(${varName}`)) return value;
  return splitTopLevel(value).map((shadow) => {
    const tokens = splitTopLevelSpaces(shadow);
    const idx = tokens.findIndex((t) => /^#[0-9a-fA-F]{3,8}$/.test(t)
      || /^(?:rgba?|hsla?|oklch|oklab|lab|lch|hwb|color|color-mix|light-dark|var)\(/.test(t)
      || (/^[a-zA-Z]+$/.test(t) && t !== 'inset'));
    if (idx === -1) return shadow;
    tokens[idx] = `var(${varName}, ${tokens[idx]})`;
    return tokens.join(' ');
  }).join(', ');
}

function splitTopLevelSpaces(value) {
  const out = [];
  let depth = 0;
  let cur = '';
  for (const ch of value) {
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    if (/\s/.test(ch) && depth === 0) { if (cur) out.push(cur); cur = ''; } else cur += ch;
  }
  if (cur) out.push(cur);
  return out;
}

/** Split a comma-separated shadow list on top-level commas. */
export function splitTopLevel(value) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < value.length; i++) {
    const ch = value[i];
    if (ch === '(') depth++;
    else if (ch === ')') depth--;
    else if (ch === ',' && depth === 0) { out.push(value.slice(start, i).trim()); start = i + 1; }
  }
  out.push(value.slice(start).trim());
  return out.filter(Boolean);
}

// ---------------------------------------------------------------------------
// Generated utility families (referenced by definitions via engine.generate so
// the long templates are built in code instead of shipped as data)
// ---------------------------------------------------------------------------

const maskColor = (template) => ({ template, scale: 'colors', color: true, arbitrary: true });

const WHITE_LAYER = 'linear-gradient(#fff, #fff)';
const MASK_IMAGE = `mask-image: var(--ss-mask-linear, ${WHITE_LAYER}), var(--ss-mask-radial, ${WHITE_LAYER}), var(--ss-mask-conic, ${WHITE_LAYER}); mask-composite: intersect;`;
const EDGE_NAMES = { t: ['top'], r: ['right'], b: ['bottom'], l: ['left'], x: ['left', 'right'], y: ['top', 'bottom'] };
const EDGE_LINEAR = `--ss-mask-linear: ${['left', 'right', 'bottom', 'top'].map((s) => `var(--ss-mask-${s}, ${WHITE_LAYER})`).join(', ')};`;
const edgeGradient = (side) => `--ss-mask-${side}: linear-gradient(to ${side}, var(--ss-mask-${side}-from-color, black) var(--ss-mask-${side}-from-position, 0%), var(--ss-mask-${side}-to-color, transparent) var(--ss-mask-${side}-to-position, 100%));`;
const STOP_OPTS = { arbitrary: true, numeric: { unit: '%', divide: null }, twSpacing: true };
const LAYER = {
  linear: {
    stops: 'var(--ss-mask-linear-position, 0deg), var(--ss-mask-linear-from-color, black) var(--ss-mask-linear-from-position, 0%), var(--ss-mask-linear-to-color, transparent) var(--ss-mask-linear-to-position, 100%)',
    fn: 'linear-gradient'
  },
  radial: {
    stops: 'var(--ss-mask-radial-shape, ellipse) var(--ss-mask-radial-size, farthest-corner) at var(--ss-mask-radial-position, center), var(--ss-mask-radial-from-color, black) var(--ss-mask-radial-from-position, 0%), var(--ss-mask-radial-to-color, transparent) var(--ss-mask-radial-to-position, 100%)',
    fn: 'radial-gradient'
  },
  conic: {
    stops: 'from var(--ss-mask-conic-position, 0deg), var(--ss-mask-conic-from-color, black) var(--ss-mask-conic-from-position, 0%), var(--ss-mask-conic-to-color, transparent) var(--ss-mask-conic-to-position, 100%)',
    fn: 'conic-gradient'
  }
};

export function maskUtilities() {
  const out = {};
  for (const [edge, sides] of Object.entries(EDGE_NAMES)) {
    const base = `${MASK_IMAGE} ${EDGE_LINEAR} ${sides.map(edgeGradient).join(' ')}`;
    for (const end of ['from', 'to']) {
      out[`mask-${edge}-${end}`] = { template: `${base} ${sides.map((s) => `--ss-mask-${s}-${end}-position: {value};`).join(' ')}`, ...STOP_OPTS };
      out[`mask-${edge}-${end}-color`] = maskColor(`${base} ${sides.map((s) => `--ss-mask-${s}-${end}-color: {value};`).join(' ')}`);
    }
  }
  for (const [layer, { stops, fn }] of Object.entries(LAYER)) {
    const base = `${MASK_IMAGE} --ss-mask-${layer}-stops: ${stops}; --ss-mask-${layer}: ${fn}(var(--ss-mask-${layer}-stops));`;
    for (const end of ['from', 'to']) {
      out[`mask-${layer}-${end}`] = { template: `${base} --ss-mask-${layer}-${end}-position: {value};`, ...STOP_OPTS };
      out[`mask-${layer}-${end}-color`] = maskColor(`${base} --ss-mask-${layer}-${end}-color: {value};`);
    }
  }
  for (const layer of ['linear', 'conic']) {
    out[`mask-${layer}`] = {
      template: `${MASK_IMAGE} --ss-mask-${layer}: ${LAYER[layer].fn}(var(--ss-mask-${layer}-stops, var(--ss-mask-${layer}-position, 0deg))); --ss-mask-${layer}-position: {value};`,
      arbitrary: true, negatable: true, numeric: { unit: 'deg', divide: null }
    };
  }
  out['mask-radial'] = {
    template: `${MASK_IMAGE} --ss-mask-radial: radial-gradient(var(--ss-mask-radial-stops, var(--ss-mask-radial-size, farthest-corner))); --ss-mask-radial-size: {value};`,
    arbitrary: true
  };
  const POS = { center: 'center', top: 'top', bottom: 'bottom', left: 'left', right: 'right', 'top-left': 'top left', 'top-right': 'top right', 'bottom-left': 'bottom left', 'bottom-right': 'bottom right' };
  out['mask-radial-at'] = { template: '--ss-mask-radial-position: {value};', arbitrary: true, literals: POS };
  out['mask-radial-shape'] = { enum: { circle: '--ss-mask-radial-shape: circle;', ellipse: '--ss-mask-radial-shape: ellipse;' } };
  out['mask-radial-size'] = { template: '--ss-mask-radial-size: {value};', arbitrary: true, literals: { 'closest-side': 'closest-side', 'farthest-side': 'farthest-side', 'closest-corner': 'closest-corner', 'farthest-corner': 'farthest-corner' } };
  return out;
}


export const GENERATED_UTILITIES = { masks: maskUtilities };

// ---------------------------------------------------------------------------
// Registry patching
// ---------------------------------------------------------------------------

const prefixed = (table, prefix = 'tw-') => Object.fromEntries(Object.entries(table).map(([k, v]) => [`${prefix}${k}`, v]));

/** Rewrite `prop: X;` (not `-webkit-prop`/`backdrop-prop`) in every css string of an entry. */
function rewriteEntry(entry, fn) {
  if (entry.template) entry.template = fn(entry.template);
  if (entry.arbitraryTemplate) entry.arbitraryTemplate = fn(entry.arbitraryTemplate);
  if (entry.twTemplate) entry.twTemplate = fn(entry.twTemplate);
  if (entry.enum) for (const k of Object.keys(entry.enum)) entry.enum[k] = fn(entry.enum[k]);
  if (Array.isArray(entry.patterns)) entry.patterns = entry.patterns.map((p) => ({ ...p, template: fn(p.template) }));
}

function composeFilter(entry, varName, decl, property) {
  const re = property === 'filter'
    ? /(^|;\s*)filter:\s*([^;]+);/
    : /(^|;\s*)backdrop-filter:\s*([^;]+);/;
  rewriteEntry(entry, (css) => css.replace(re, (m, lead, val) => {
    const v = val.trim() === 'none' ? ' ' : val.trim();
    return `${lead}${varName}: ${v}; ${decl}`;
  }));
  entry.composes = property;
}

function withLiterals(entry, literals) {
  entry.literals = { ...(entry.literals || {}), ...literals };
}

const SIZE_KEYWORDS = { auto: 'auto', px: '1px', lh: '1lh' };
const VIEWPORT = {
  width: { screen: '100vw', dvw: '100dvw', svw: '100svw', lvw: '100lvw', dvh: '100dvh', svh: '100svh', lvh: '100lvh' },
  height: { screen: '100vh', dvw: '100dvw', svw: '100svw', lvw: '100lvw', dvh: '100dvh', svh: '100svh', lvh: '100lvh' }
};

/**
 * Patch a registry in place.
 * @param {import('./registry.js').Registry} registry
 */
export function applyTailwindCompat(registry) {
  const get = (attr, key) => registry.utility(attr, key);
  const each = (attr, keys, fn) => { for (const k of keys) { const e = get(attr, k); if (e) fn(e, k); } };

  // ---- filters ------------------------------------------------------------
  each('visual', FILTER_FUNCTIONS, (e, f) => composeFilter(e, `--ss-${f}`, FILTER_DECL, 'filter'));
  each('visual', BACKDROP_FUNCTIONS.map((f) => `backdrop-${f}`), (e, k) => composeFilter(e, `--ss-${k}`, BACKDROP_DECL, 'backdrop-filter'));

  for (const prefix of ['', 'backdrop-']) {
    // percentage-style numbers: brightness:50 → brightness(50%) (Tailwind semantics)
    each('visual', ['brightness', 'contrast', 'saturate', 'grayscale', 'invert', 'sepia'].map((f) => prefix + f), (e) => {
      e.numeric = { unit: '%', divide: null };
    });
    each('visual', [`${prefix}blur`], (e) => withLiterals(e, prefixed(TW_BLUR)));
  }

  const drop = get('visual', 'drop-shadow');
  if (drop) {
    drop.dropShadowList = true;
    drop.shadowColorVar = '--ss-drop-shadow-color';
    drop.template = `--ss-drop-shadow: {value}; ${FILTER_DECL}`;
    drop.arbitraryTemplate = drop.template;
    drop.enum = { ...(drop.enum || {}), none: `--ss-drop-shadow: ; ${FILTER_DECL}` };
    withLiterals(drop, prefixed(TW_DROP_SHADOW));
    drop.composes = 'filter';
  }

  // ---- box-shadow layers ----------------------------------------------------
  const shadow = get('visual', 'shadow');
  if (shadow) {
    shadow.template = `--ss-shadow: {value}; ${BOX_SHADOW_DECL}`;
    shadow.arbitraryTemplate = shadow.template;
    shadow.twTemplate = null;
    shadow.varPrefix = null; // inline the value so its colours can be swapped
    shadow.shadowColorVar = '--ss-shadow-color';
    shadow.enum = { none: `--ss-shadow: ${NO_SHADOW}; ${BOX_SHADOW_DECL}` };
    // v3-named tw-* keys (historical) + the v4-only 2xs
    withLiterals(shadow, {
      'tw-2xs': TW_SHADOW_V4['2xs'],
      'tw-sm': '0 1px 2px 0 rgb(0 0 0 / 0.05)',
      'tw-DEFAULT': TW_SHADOW_V4.sm,
      'tw-md': TW_SHADOW_V4.md,
      'tw-lg': TW_SHADOW_V4.lg,
      'tw-xl': TW_SHADOW_V4.xl,
      'tw-2xl': TW_SHADOW_V4['2xl'],
      'tw-inner': 'inset 0 2px 4px 0 rgb(0 0 0 / 0.05)',
      'tw-none': NO_SHADOW
    });
    shadow.composes = 'box-shadow';
  }

  const RING = `--ss-ring-shadow: var(--ring-inset,) 0 0 0 calc(var(--ss-ring-width) + var(--ss-ring-offset-width, 0px)) var(--ss-ring-color, currentcolor); ${BOX_SHADOW_DECL}`;
  const ring = get('visual', 'ring');
  if (ring) {
    ring.template = `--ss-ring-width: {value}; ${RING}`;
    if (ring.arbitraryTemplate) ring.arbitraryTemplate = ring.template;
    ring.enum = { none: `--ss-ring-shadow: ${NO_SHADOW}; ${BOX_SHADOW_DECL}` };
    ring.composes = 'box-shadow';
  }
  const ringOffset = get('visual', 'ring-offset');
  if (ringOffset) {
    ringOffset.template = '--ss-ring-offset-width: {value}; --ss-ring-offset-shadow: var(--ring-inset,) 0 0 0 var(--ss-ring-offset-width) var(--ss-ring-offset-color, #fff);';
    ringOffset.arbitraryTemplate = ringOffset.template;
    ringOffset.enum = null;
    ringOffset.negatable = false;
  }

  const textShadow = get('visual', 'text-shadow');
  if (textShadow) {
    textShadow.shadowColorVar = '--ss-text-shadow-color';
    // semantic values become literals so they can be recoloured too
    textShadow.literals = { ...(textShadow.literals || {}), small: '0 1px 2px rgba(0,0,0,0.1)', medium: '0 2px 4px rgba(0,0,0,0.15)', big: '0 4px 8px rgba(0,0,0,0.2)', ...prefixed(TW_TEXT_SHADOW) };
    textShadow.enum = { none: 'text-shadow: none;' };
    if (!textShadow.template) textShadow.template = 'text-shadow: {value};';
  }

  // ---- numbers & negatives ----------------------------------------------------
  each('layout', ['z'], (e) => { e.numeric = { unit: '', divide: null, integer: true }; e.negatable = true; });
  each('layout', ['order', 'col-start', 'col-end', 'row-start', 'row-end'], (e) => { e.negatable = true; });
  each('visual', ['indent', 'scroll-m', 'scroll-m-x', 'scroll-m-y', 'scroll-m-t', 'scroll-m-r', 'scroll-m-b', 'scroll-m-l'], (e) => { e.negatable = true; });
  each('visual', ['outline-offset'], (e) => { e.numeric = { unit: 'px', divide: null }; e.negatable = true; });
  each('visual', ['outline-w'], (e) => { e.numeric = { unit: 'px', divide: null }; });
  each('visual', ['duration', 'delay', 'animation-duration', 'animation-delay'], (e) => { e.numeric = { unit: 'ms', divide: null }; });
  each('visual', ['tracking'], (e) => {
    // enum → literals so negative values work (-tight → 0.025em)
    const lit = {};
    for (const [k, css] of Object.entries(e.enum || {})) {
      const m = /^letter-spacing:\s*([^;]+);$/.exec(css.trim());
      if (m) lit[k] = m[1].trim();
    }
    e.literals = { ...lit, ...(e.literals || {}) };
    e.enum = null;
    e.negatable = true;
  });
  each('visual', ['leading', 'tracking', 'indent', 'text-size', 'underline-offset', 'outline-offset', 'outline-w', 'ring', 'ring-w', 'ring-offset', 'border-spacing'], (e) => { e.twSpacing = true; });
  each('layout', ['border-spacing', 'border-spacing-x', 'border-spacing-y'], (e) => { e.twSpacing = true; });
  each('visual', ['ease'], (e) => withLiterals(e, prefixed(TW_EASE)));

  // ---- sizing keywords ----------------------------------------------------------
  const widthLike = ['w', 'min-w', 'max-w', 'size', 'basis', 'inline', 'min-inline', 'max-inline'];
  const heightLike = ['h', 'min-h', 'max-h', 'block', 'min-block', 'max-block'];
  each('space', [...widthLike, ...heightLike], (e, k) => {
    withLiterals(e, SIZE_KEYWORDS);
    withLiterals(e, heightLike.includes(k) ? VIEWPORT.height : VIEWPORT.width);
    withLiterals(e, prefixed(TW_CONTAINER));
    if (!e.literals.fit) withLiterals(e, { min: 'min-content', max: 'max-content', fit: 'fit-content' });
    if (k.startsWith('max-')) withLiterals(e, { none: 'none' });
  });
  each('layout', ['basis'], (e) => {
    withLiterals(e, SIZE_KEYWORDS);
    withLiterals(e, prefixed(TW_CONTAINER));
  });
  each('layout', ['inset', 'inset-x', 'inset-y', 'top', 'right', 'bottom', 'left'], (e) => withLiterals(e, { auto: 'auto' }));

  // ---- keyword passthroughs ----------------------------------------------------
  each('visual', ['cursor', 'mix-blend', 'bg-blend', 'touch', 'will-change', 'list', 'snap-align'], (e) => { e.passthrough = true; e.arbitrary = true; if (!e.template) e.template = `${e.props[0]}: {value};`; });
  const list = get('visual', 'list');
  if (list) list.template = 'list-style-type: {value};';
  each('visual', ['text'], (e) => { e.enum = { ...(e.enum || {}), start: 'text-align: start;', end: 'text-align: end;' }; });
  each('visual', ['accent', 'caret'], (e) => { e.enum = { ...(e.enum || {}), auto: `${e.key === 'accent' ? 'accent-color' : 'caret-color'}: auto;` }; });
  each('visual', ['scale'], (e) => { e.enum = { ...(e.enum || {}), none: 'scale: none;' }; });
  each('visual', ['rotate'], (e) => { e.enum = { ...(e.enum || {}), none: 'rotate: none;' }; });
  each('layout', ['aspect'], (e) => { e.ratio = true; });
  each('layout', ['z'], (e) => withLiterals(e, { auto: 'auto' }));
  // Safari still needs the prefixed forms (as Tailwind emits them)
  for (const [key, prop] of [['select', 'user-select'], ['hyphens', 'hyphens']]) {
    each('visual', [key], (e) => rewriteEntry(e, (css) => css.replace(new RegExp(`(^|;\\s*)${prop}:\\s*([^;]+);`), (m, lead, v) => `${lead}-webkit-${prop}: ${v}; ${prop}: ${v};`)));
  }
  // theme scales fed by CSS @theme namespaces (--font-*, --leading-*, --tracking-*, --ease-*, --inset-shadow-*, --text-shadow-*)
  const inlineScale = (attr, key, scale) => each(attr, [key], (e) => { if (!e.scale) { e.scale = scale; e.varPrefix = null; } });
  inlineScale('visual', 'font-family', 'fontFamily');
  inlineScale('visual', 'leading', 'lineHeight');
  inlineScale('visual', 'tracking', 'letterSpacing');
  inlineScale('visual', 'ease', 'ease');
  inlineScale('visual', 'inset-shadow', 'insetShadow');
  inlineScale('visual', 'text-shadow', 'textShadow');
  each('visual', ['mask-clip', 'mask-origin'], (e) => withLiterals(e, { fill: 'fill-box', stroke: 'stroke-box', view: 'view-box', 'no-clip': 'no-clip' }));
  each('visual', ['backdrop-blur'], (e) => { e.enum = { ...(e.enum || {}), none: `--ss-backdrop-blur: ; ${BACKDROP_DECL}` }; });
  // font:[700] is a weight, font:[Inter,sans-serif] a family (like Tailwind's font-[…])
  each('visual', ['font'], (e) => { e.arbitraryTextTemplate = 'font-family: {value};'; });
  each('visual', ['transition'], (e) => { e.enum = { ...(e.enum || {}), none: 'transition-property: none;' }; });
  // space-x/y: margin on every child but the last; reversible (flex-row-reverse)
  // like Tailwind's --tw-space-*-reverse
  for (const [axis, start, end] of [['x', 'margin-inline-start', 'margin-inline-end'], ['y', 'margin-block-start', 'margin-block-end']]) {
    each('visual', [`space-${axis}`], (e) => {
      const rev = `var(--ss-space-${axis}-reverse, 0)`;
      e.template = `${start}: calc({value} * ${rev}); ${end}: calc({value} * calc(1 - ${rev}));`;
      if (e.arbitraryTemplate) e.arbitraryTemplate = e.template;
      e.enum = { ...(e.enum || {}), reverse: `--ss-space-${axis}-reverse: 1;` };
    });
  }
  each('layout', ['float', 'clear'], (e) => { e.enum = { ...(e.enum || {}), start: `${e.key}: inline-start;`, end: `${e.key}: inline-end;` }; });
  each('layout', ['cols'], (e) => withLiterals(e, prefixed(TW_CONTAINER)));
  each('visual', ['color-scheme'], (e) => { e.enum = { ...(e.enum || {}), 'light-dark': 'color-scheme: light dark;', 'only-dark': 'color-scheme: only dark;', 'only-light': 'color-scheme: only light;' }; });
  each('visual', ['contain'], (e) => { e.enum = { ...(e.enum || {}), 'inline-size': 'contain: inline-size;' }; });
  each('visual', ['outline'], (e) => { e.enum = { ...(e.enum || {}), hidden: '--ss-outline-style: none; outline-style: none;' }; });
  each('visual', ['border-style', 'outline-style', 'divide-style'], (e) => { e.passthrough = true; });
  // border / divide widths: bare numbers are pixels (border-w:2 → 2px), like Tailwind
  each('visual', ['border-w', 'border-t-w', 'border-r-w', 'border-b-w', 'border-l-w', 'border-x-w', 'border-y-w', 'divide-w', 'divide-x-w', 'divide-y-w'], (e) => {
    e.numeric = { unit: 'px', divide: null };
  });
  // Border style lives in --ss-border-style (default solid) so widths, colours
  // and border-style:dashed compose in any order, like Tailwind's --tw-border-style.
  const STYLE = 'var(--ss-border-style, solid)';
  const sides = { '': [''], t: ['-top'], r: ['-right'], b: ['-bottom'], l: ['-left'], x: ['-left', '-right'], y: ['-top', '-bottom'] };
  for (const [k, list] of Object.entries(sides)) {
    each('visual', [`border${k ? `-${k}` : ''}-w`], (e) => {
      const style = list.map((sd) => `border${sd}-style: ${STYLE};`).join(' ');
      rewriteEntry(e, (css) => (css.includes('-style:') ? css : `${style} ${css}`));
    });
  }
  each('visual', ['border', 'border-t', 'border-r', 'border-b', 'border-l', 'border-x', 'border-y', 'border-s', 'border-e', 'border-bs', 'border-be', 'border-s-w', 'border-e-w', 'border-bs-w', 'border-be-w', 'divide', 'divide-x', 'divide-y'], (e) => {
    rewriteEntry(e, (css) => css.replace(/(-style:\s*)solid;/g, `$1${STYLE};`));
  });
  each('visual', ['border-style', 'divide-style'], (e) => {
    e.template = '--ss-border-style: {value}; border-style: {value};';
    rewriteEntry(e, (css) => css.replace(/^border-style:\s*([a-z]+);$/, '--ss-border-style: $1; border-style: $1;'));
  });
  // divide widths (children but the last): end side = width, start side = width × reverse
  const DIV = {
    'divide-x-w': ['inline', 'x'], 'divide-y-w': ['block', 'y']
  };
  for (const [key, [axis, xy]] of Object.entries(DIV)) {
    each('visual', [key], (e) => {
      const rev = `var(--ss-divide-${xy}-reverse, 0)`;
      e.template = `border-${axis}-style: ${STYLE}; border-${axis}-start-width: calc({value} * ${rev}); border-${axis}-end-width: calc({value} * calc(1 - ${rev}));`;
      if (e.arbitraryTemplate) e.arbitraryTemplate = e.template;
      e.enum = null;
    });
  }
  each('visual', ['divide-w'], (e) => {
    const x = 'var(--ss-divide-x-reverse, 0)';
    const y = 'var(--ss-divide-y-reverse, 0)';
    e.template = `border-style: ${STYLE}; border-block-start-width: calc({value} * ${y}); border-block-end-width: calc({value} * calc(1 - ${y})); border-inline-start-width: calc({value} * ${x}); border-inline-end-width: calc({value} * calc(1 - ${x}));`;
    if (e.arbitraryTemplate) e.arbitraryTemplate = e.template;
    e.enum = null;
  });

  // Tailwind v4 gradient names: linear-to-r / linear-45 / conic-90 (interpolated in oklab)
  each('visual', ['bg-image'], (e) => {
    const STOPS = 'var(--ss-gradient-stops, transparent)';
    const dirs = { t: 'top', tr: 'top right', r: 'right', br: 'bottom right', b: 'bottom', bl: 'bottom left', l: 'left', tl: 'top left' };
    e.enum = { ...(e.enum || {}) };
    for (const [k, d] of Object.entries(dirs)) e.enum[`linear-to-${k}`] = `background-image: linear-gradient(to ${d} in oklab, ${STOPS});`;
    e.patterns = [
      ...(e.patterns || []),
      { re: '^linear-(-?\\d+)$', template: `background-image: linear-gradient($1deg in oklab, ${STOPS});` },
      { re: '^conic-(-?\\d+)$', template: `background-image: conic-gradient(from $1deg in oklab, ${STOPS});` }
    ];
  });
  for (const attr of ['layout']) {
    each(attr, ['justify', 'items', 'self', 'content', 'justify-items', 'justify-self', 'place-content', 'place-items', 'place-self'], (e) => {
      withLiterals(e, { 'center-safe': 'safe center', 'end-safe': 'safe flex-end', 'baseline-last': 'last baseline', normal: 'normal', baseline: 'baseline' });
      if (['justify-items', 'place-items', 'place-self', 'place-content'].includes(e.key)) withLiterals(e, { 'end-safe': 'safe end' });
    });
  }
}

export default { applyTailwindCompat, replaceShadowColors, COMPAT_PROPERTIES };
