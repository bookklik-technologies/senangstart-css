/**
 * SenangStart CSS - Modern CSS utility definitions
 *
 * Utilities that close the gap with Tailwind CSS v4: logical properties,
 * composable shadow layers, filter/backdrop resets, scrollbar styling,
 * fragmentation, extra display types, typography details and 3D helpers.
 *
 * Every definition here declares its registry entries explicitly through
 * `engine.utilities` / `engine.keywords` (with `engine.prefixes: []`), so the
 * documentation `values` are free-form examples.
 */

import { BOX_SHADOW_DECL, TW_INSET_SHADOW } from '../engine/tailwind-compat.js';

const PERCENT = {
  full: '100%', half: '50%', third: '33.333333%', 'third-2x': '66.666667%', quarter: '25%', 'quarter-3x': '75%',
  '1/2': '50%', '1/3': '33.333333%', '2/3': '66.666667%', '1/4': '25%', '3/4': '75%'
};
const spacing = (template, extra = {}) => ({ template, scale: 'spacing', arbitrary: true, ...extra });
const color = (template) => ({ template, scale: 'colors', color: true, arbitrary: true });
const keyword = (prop, map) => ({
  template: `${prop}: {value};`,
  arbitrary: true,
  enum: Object.fromEntries(Object.entries(map).map(([k, v]) => [k, `${prop}: ${v};`]))
});

/**
 * Documentation rows. Rows written as full tokens (`shadow-color:primary/50`)
 * become `property` rows (prefix + example), so the generated reference,
 * syntax data and IDE completions only ever contain real prefixes/values.
 */
function docValues(values = []) {
  if (!values.some((v) => (v.value || '').includes(':'))) return values;
  return values.map((v) => {
    if (v.property) return v;
    const token = v.value;
    const prefix = token.includes(':') ? token.slice(0, token.indexOf(':')) : token;
    return { property: prefix, css: v.css, description: `\`${token}\` — ${v.description}`, descriptionMs: `\`${token}\` — ${v.descriptionMs}` };
  });
}

function define(name, attr, spec) {
  return {
    name,
    property: attr,
    category: attr,
    syntax: spec.syntax,
    description: spec.description,
    descriptionMs: spec.descriptionMs,
    values: docValues(spec.values),
    examples: spec.examples,
    ...(spec.footnotes ? { footnotes: spec.footnotes } : {}),
    ...(spec.preview ? { preview: spec.preview } : {}),
    engine: { explicit: true, prefixes: [], ...(spec.generate ? { generate: spec.generate } : {}), ...(spec.utilities ? { utilities: spec.utilities } : {}), ...(spec.keywords ? { keywords: spec.keywords } : {}) }
  };
}

const TW_FOOTNOTE = (link) => [{
  title: 'Tailwind CSS equivalent',
  titleMs: 'Setara Tailwind CSS',
  content: 'Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.',
  contentMs: 'Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.',
  link
}];

// ===========================================================================
// SPACE
// ===========================================================================

export const logicalPadding = define('logical-padding', 'space', {
  syntax: 'space="p-{s|e|bs|be}:[value]"',
  description: 'Padding on logical sides (inline start/end, block start/end) that follows writing direction',
  descriptionMs: 'Padding pada sisi logik (mula/akhir sebaris, mula/akhir blok) yang mengikut arah tulisan',
  values: [
    { property: 'p-s', css: 'padding-inline-start: var(--s-{value});', description: 'Inline start (left in LTR)', descriptionMs: 'Mula sebaris (kiri dalam LTR)' },
    { property: 'p-e', css: 'padding-inline-end: var(--s-{value});', description: 'Inline end (right in LTR)', descriptionMs: 'Akhir sebaris (kanan dalam LTR)' },
    { property: 'p-bs', css: 'padding-block-start: var(--s-{value});', description: 'Block start (top)', descriptionMs: 'Mula blok (atas)' },
    { property: 'p-be', css: 'padding-block-end: var(--s-{value});', description: 'Block end (bottom)', descriptionMs: 'Akhir blok (bawah)' }
  ],
  utilities: {
    'p-s': spacing('padding-inline-start: {value};'),
    'p-e': spacing('padding-inline-end: {value};'),
    'p-bs': spacing('padding-block-start: {value};'),
    'p-be': spacing('padding-block-end: {value};')
  },
  preview: [{ title: 'Logical padding', titleMs: 'Padding logik', description: 'Logical padding', descriptionMs: 'Padding logik', html: `<div layout="flex" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p-s:big p-e:small p-bs:tiny p-be:tiny" visual="bg:primary text:white rounded:small">p-s:big</div>
  <div dir="rtl" space="p-s:big p-e:small p-bs:tiny p-be:tiny" visual="bg:primary text:white rounded:small">RTL p-s:big</div>
</div>`, highlightValue: 'p-s:big' }],
  examples: [
    { code: '<div space="p-s:medium p-e:small">Direction-aware padding</div>', description: 'Start/end padding (flips in RTL)' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/padding')
});

export const logicalMargin = define('logical-margin', 'space', {
  syntax: 'space="m-{s|e|bs|be}:[value]"',
  description: 'Margin on logical sides that follows writing direction (supports negative values and auto)',
  descriptionMs: 'Margin pada sisi logik yang mengikut arah tulisan (menyokong nilai negatif dan auto)',
  values: [
    { property: 'm-s', css: 'margin-inline-start: var(--s-{value});', description: 'Inline start', descriptionMs: 'Mula sebaris' },
    { property: 'm-e', css: 'margin-inline-end: var(--s-{value});', description: 'Inline end', descriptionMs: 'Akhir sebaris' },
    { property: 'm-bs', css: 'margin-block-start: var(--s-{value});', description: 'Block start', descriptionMs: 'Mula blok' },
    { property: 'm-be', css: 'margin-block-end: var(--s-{value});', description: 'Block end', descriptionMs: 'Akhir blok' }
  ],
  utilities: Object.fromEntries([['m-s', 'margin-inline-start'], ['m-e', 'margin-inline-end'], ['m-bs', 'margin-block-start'], ['m-be', 'margin-block-end']]
    .map(([k, p]) => [k, spacing(`${p}: {value};`, { negatable: true, literals: { auto: 'auto' } })])),
  preview: [{ title: 'Logical margin', titleMs: 'Margin logik', description: 'Logical margin', descriptionMs: 'Margin logik', html: `<div layout="flex" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small">Start</span>
  <span space="m-s:auto p:small" visual="bg:primary text:white rounded:small">m-s:auto</span>
</div>`, highlightValue: 'm-s:auto' }],
  examples: [
    { code: '<span space="m-s:auto">Pushed to the end</span>', description: 'Auto margin on the inline start' },
    { code: '<div space="m-bs:-small">Pulled up</div>', description: 'Negative block-start margin' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/margin')
});

export const logicalSize = define('logical-size', 'space', {
  syntax: 'space="{inline|block|min-inline|max-inline|min-block|max-block}:[value]"',
  description: 'Inline size (width in horizontal writing) and block size (height), with min/max variants',
  descriptionMs: 'Saiz sebaris (lebar dalam tulisan mendatar) dan saiz blok (tinggi), dengan varian min/maks',
  values: [
    { property: 'inline', css: 'inline-size: var(--s-{value});', description: 'Inline size', descriptionMs: 'Saiz sebaris' },
    { property: 'block', css: 'block-size: var(--s-{value});', description: 'Block size', descriptionMs: 'Saiz blok' },
    { property: 'min-inline', css: 'min-inline-size: var(--s-{value});', description: 'Minimum inline size', descriptionMs: 'Saiz sebaris minimum' },
    { property: 'max-inline', css: 'max-inline-size: var(--s-{value});', description: 'Maximum inline size', descriptionMs: 'Saiz sebaris maksimum' },
    { property: 'min-block', css: 'min-block-size: var(--s-{value});', description: 'Minimum block size', descriptionMs: 'Saiz blok minimum' },
    { property: 'max-block', css: 'max-block-size: var(--s-{value});', description: 'Maximum block size', descriptionMs: 'Saiz blok maksimum' }
  ],
  utilities: {
    // sizing keywords, viewport units and tw-* container sizes are added by engine/tailwind-compat.js
    inline: spacing('inline-size: {value};', { literals: PERCENT }),
    block: spacing('block-size: {value};', { literals: PERCENT }),
    'min-inline': spacing('min-inline-size: {value};', { literals: PERCENT }),
    'max-inline': spacing('max-inline-size: {value};', { literals: PERCENT }),
    'min-block': spacing('min-block-size: {value};', { literals: PERCENT }),
    'max-block': spacing('max-block-size: {value};', { literals: PERCENT })
  },
  preview: [{ title: 'Inline & block size', titleMs: 'Saiz sebaris & blok', description: 'Inline & block size', descriptionMs: 'Saiz sebaris & blok', html: `<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="inline:half block:tw-16" visual="bg:primary text:white rounded:small">inline:half block:tw-16</div>
</div>`, highlightValue: 'inline:half' }],
  examples: [
    { code: '<div space="inline:full max-inline:tw-2xl">Readable column</div>', description: 'Full inline size capped at 42rem' },
    { code: '<div space="min-block:dvh">Full viewport height</div>', description: 'Dynamic viewport block size' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/width')
});

// ===========================================================================
// LAYOUT
// ===========================================================================

export const logicalInset = define('logical-inset', 'layout', {
  syntax: 'layout="inset-{s|e|bs|be}:[value]"',
  description: 'Position offsets on logical sides (inset-inline-start/end, inset-block-start/end)',
  descriptionMs: 'Ofset kedudukan pada sisi logik (inset-inline-start/end, inset-block-start/end)',
  values: [
    { property: 'inset-s', css: 'inset-inline-start: var(--s-{value});', description: 'Inline start (left in LTR)', descriptionMs: 'Mula sebaris' },
    { property: 'inset-e', css: 'inset-inline-end: var(--s-{value});', description: 'Inline end (right in LTR)', descriptionMs: 'Akhir sebaris' },
    { property: 'inset-bs', css: 'inset-block-start: var(--s-{value});', description: 'Block start (top)', descriptionMs: 'Mula blok' },
    { property: 'inset-be', css: 'inset-block-end: var(--s-{value});', description: 'Block end (bottom)', descriptionMs: 'Akhir blok' }
  ],
  utilities: Object.fromEntries([['inset-s', 'inset-inline-start'], ['inset-e', 'inset-inline-end'], ['inset-bs', 'inset-block-start'], ['inset-be', 'inset-block-end']]
    .map(([k, p]) => [k, spacing(`${p}: {value};`, { negatable: true, literals: { ...PERCENT, 0: '0', auto: 'auto' } })])),
  preview: [{ title: 'Logical inset', titleMs: 'Inset logik', description: 'Logical inset', descriptionMs: 'Inset logik', html: `<div layout="relative" space="h:tw-24" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="absolute inset-e:0 inset-bs:0" space="p:tiny" visual="bg:danger text:white rounded:small">inset-e:0</span>
</div>`, highlightValue: 'inset-e:0' }],
  examples: [
    { code: '<span layout="absolute inset-e:0 inset-bs:0">Badge</span>', description: 'Corner badge that flips in RTL' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/top-right-bottom-left')
});

const DISPLAY_EXTRA = {
  'inline-table': 'display: inline-table;',
  'table-caption': 'display: table-caption;',
  'table-column': 'display: table-column;',
  'table-column-group': 'display: table-column-group;',
  'table-footer-group': 'display: table-footer-group;',
  'table-header-group': 'display: table-header-group;',
  'table-row-group': 'display: table-row-group;',
  'flow-root': 'display: flow-root;'
};

export const displayExtended = define('display-extended', 'layout', {
  syntax: 'layout="flow-root | inline-table | table-caption | table-column | table-column-group | table-header-group | table-row-group | table-footer-group"',
  description: 'Additional display types: flow-root (new block formatting context) and the remaining table parts',
  descriptionMs: 'Jenis paparan tambahan: flow-root (konteks pemformatan blok baharu) dan bahagian jadual yang lain',
  values: Object.entries(DISPLAY_EXTRA).map(([value, css]) => ({ value, css, description: css.replace('display: ', '').replace(';', ''), descriptionMs: css.replace('display: ', '').replace(';', '') })),
  keywords: DISPLAY_EXTRA,
  preview: [{ title: 'flow-root', titleMs: 'flow-root', description: 'flow-root', descriptionMs: 'flow-root', html: `<div layout="flow-root" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="float:left" space="p:small m-r:small" visual="bg:primary text:white rounded:small">float</div>
  <p>The flow-root parent grows to contain its float.</p>
</div>`, highlightValue: 'flow-root' }],
  examples: [
    { code: '<div layout="flow-root">Contains its floats</div>', description: 'Clearfix without hacks' },
    { code: '<thead layout="table-header-group">…</thead>', description: 'Table header group' }
  ]
});

const SR_ONLY = 'position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border-width: 0;';
const NOT_SR_ONLY = 'position: static; width: auto; height: auto; padding: 0; margin: 0; overflow: visible; clip-path: none; white-space: normal;';

export const screenReader = define('screen-reader', 'layout', {
  syntax: 'layout="sr-only | not-sr-only"',
  description: 'Hide an element visually while keeping it available to screen readers',
  descriptionMs: 'Sembunyikan elemen secara visual sambil kekal tersedia untuk pembaca skrin',
  values: [
    { value: 'sr-only', css: SR_ONLY, description: 'Visually hidden, still announced', descriptionMs: 'Tersembunyi secara visual, masih diumumkan' },
    { value: 'not-sr-only', css: NOT_SR_ONLY, description: 'Undo sr-only (e.g. on focus)', descriptionMs: 'Batalkan sr-only (cth. semasa fokus)' }
  ],
  keywords: { 'sr-only': SR_ONLY, 'not-sr-only': NOT_SR_ONLY },
  preview: [{ title: 'Screen-reader only', titleMs: 'Untuk pembaca skrin sahaja', description: 'Screen-reader only', descriptionMs: 'Untuk pembaca skrin sahaja', html: `<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded:small">♥ <span layout="sr-only">Add to favourites</span></button>
</div>`, highlightValue: 'sr-only' }],
  examples: [
    { code: '<a layout="sr-only focus:not-sr-only" href="#main">Skip to content</a>', description: 'Skip link that appears on focus' }
  ]
});

export const gridPlacement = define('grid-placement', 'layout', {
  syntax: 'layout="col:[n|auto|full|span-n] row:[n|auto|full|span-n]"',
  description: 'Shorthand grid-column / grid-row placement (line number, auto, full width or span)',
  descriptionMs: 'Singkatan penempatan grid-column / grid-row (nombor garisan, auto, lebar penuh atau rentang)',
  values: [
    { value: 'col:3', css: 'grid-column: 3;', description: 'Start at line 3 (col:3)', descriptionMs: 'Mula pada garisan 3 (col:3)' },
    { value: 'col:span-2', css: 'grid-column: span 2 / span 2;', description: 'Span two tracks (col:span-2)', descriptionMs: 'Rentang dua trek (col:span-2)' },
    { value: 'col:full', css: 'grid-column: 1 / -1;', description: 'Every track (col:full)', descriptionMs: 'Semua trek (col:full)' },
    { value: 'row:auto', css: 'grid-row: auto;', description: 'Automatic placement', descriptionMs: 'Penempatan automatik' }
  ],
  utilities: Object.fromEntries(['col', 'row'].map((k) => {
    const prop = k === 'col' ? 'grid-column' : 'grid-row';
    return [k, {
      template: `${prop}: {value};`,
      arbitrary: true,
      negatable: true,
      numeric: { unit: '', divide: null, integer: true },
      enum: { auto: `${prop}: auto;`, full: `${prop}: 1 / -1;` },
      patterns: [{ re: '^span-(\\d+)$', template: `${prop}: span $1 / span $1;` }]
    }];
  })),
  preview: [{ title: 'Grid placement', titleMs: 'Penempatan grid', description: 'Grid placement', descriptionMs: 'Penempatan grid', html: `<div layout="grid grid-cols:3" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="col:span-2" space="p:small" visual="bg:primary text:white rounded:small">col:span-2</div>
  <div space="p:small" visual="bg:neutral-300 rounded:small">1</div>
  <div layout="col:full" space="p:small" visual="bg:success text:white rounded:small">col:full</div>
</div>`, highlightValue: 'col:span-2' }],
  examples: [
    { code: '<div layout="col:span-2 row:2">Wide cell</div>', description: 'Span two columns on row 2' },
    { code: '<div layout="col:[2/4]">Lines 2 to 4</div>', description: 'Arbitrary placement' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/grid-column')
});

export const fragmentation = define('fragmentation', 'layout', {
  syntax: 'layout="break-before:[value] break-after:[value] break-inside:[value] box-decoration:[slice|clone]"',
  description: 'Control page/column breaks and how box decorations render across fragments',
  descriptionMs: 'Kawal pemisah halaman/lajur dan cara hiasan kotak dipaparkan merentasi serpihan',
  values: [
    { value: 'break-before:page', css: 'break-before: page;', description: 'break-before:page / break-after:page', descriptionMs: 'break-before:page / break-after:page' },
    { value: 'break-inside:avoid', css: 'break-inside: avoid;', description: 'break-inside:avoid keeps a block together', descriptionMs: 'break-inside:avoid mengekalkan blok bersama' },
    { value: 'box-decoration:clone', css: 'box-decoration-break: clone;', description: 'box-decoration:clone repeats padding/border per line', descriptionMs: 'box-decoration:clone mengulang padding/sempadan setiap baris' }
  ],
  utilities: {
    'break-before': keyword('break-before', Object.fromEntries(['auto', 'avoid', 'all', 'avoid-page', 'page', 'left', 'right', 'column'].map((v) => [v, v]))),
    'break-after': keyword('break-after', Object.fromEntries(['auto', 'avoid', 'all', 'avoid-page', 'page', 'left', 'right', 'column'].map((v) => [v, v]))),
    'break-inside': keyword('break-inside', Object.fromEntries(['auto', 'avoid', 'avoid-page', 'avoid-column'].map((v) => [v, v]))),
    'box-decoration': { enum: { slice: '-webkit-box-decoration-break: slice; box-decoration-break: slice;', clone: '-webkit-box-decoration-break: clone; box-decoration-break: clone;' } }
  },
  preview: [{ title: 'Fragment breaks', titleMs: 'Pemisah serpihan', description: 'Fragment breaks', descriptionMs: 'Pemisah serpihan', html: `<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="box-decoration:clone" space="p-x:small" visual="bg:primary text:white rounded:small leading:loose">box-decoration:clone keeps padding and radius on every wrapped line of this inline text</span>
</div>`, highlightValue: 'box-decoration:clone' }],
  examples: [
    { code: '<section layout="print:break-before:page">Chapter</section>', description: 'Start each chapter on a new printed page' },
    { code: '<figure layout="break-inside:avoid">…</figure>', description: 'Keep a figure in one column' }
  ]
});

// ===========================================================================
// VISUAL
// ===========================================================================

export const shadowLayers = define('shadow-layers', 'visual', {
  syntax: 'visual="shadow-color:[color] inset-shadow:[size] inset-shadow-color:[color] inset-ring:[width] inset-ring-color:[color]"',
  description: 'Recolour shadows and add inset shadows / inset rings. All box-shadow utilities (shadow, inset-shadow, ring, ring-offset, inset-ring) stack instead of overriding each other',
  descriptionMs: 'Warnakan semula bayang dan tambah bayang dalam / cincin dalam. Semua utiliti box-shadow (shadow, inset-shadow, ring, ring-offset, inset-ring) bertindan dan tidak saling menimpa',
  values: [
    { value: 'shadow-color:primary/50', css: '--ss-shadow-color: color-mix(in srgb, var(--c-primary) 50%, transparent);', description: 'Tint the element\'s shadow', descriptionMs: 'Warnakan bayang elemen' },
    { value: 'inset-shadow:tw-sm', css: '--ss-inset-shadow: inset 0 2px 4px rgb(0 0 0 / 0.05);', description: 'Inset shadow (tw-2xs, tw-xs, tw-sm, small, medium, big)', descriptionMs: 'Bayang dalam (tw-2xs, tw-xs, tw-sm, small, medium, big)' },
    { value: 'inset-ring:thin', css: '--ss-inset-ring-shadow: inset 0 0 0 1px var(--ss-inset-ring-color, currentcolor);', description: 'Inset ring (any number = px)', descriptionMs: 'Cincin dalam (sebarang nombor = px)' }
  ],
  utilities: {
    'shadow-color': color('--ss-shadow-color: {value};'),
    'inset-shadow': {
      template: `--ss-inset-shadow: {value}; ${BOX_SHADOW_DECL}`,
      arbitrary: true,
      shadowColorVar: '--ss-inset-shadow-color',
      literals: {
        small: TW_INSET_SHADOW['2xs'], medium: TW_INSET_SHADOW.xs, big: TW_INSET_SHADOW.sm,
        ...Object.fromEntries(Object.entries(TW_INSET_SHADOW).map(([k, v]) => [`tw-${k}`, v]))
      },
      enum: { none: `--ss-inset-shadow: inset 0 0 #0000; ${BOX_SHADOW_DECL}` }
    },
    'inset-shadow-color': color('--ss-inset-shadow-color: {value};'),
    'inset-ring': {
      template: `--ss-inset-ring-shadow: inset 0 0 0 {value} var(--ss-inset-ring-color, currentcolor); ${BOX_SHADOW_DECL}`,
      arbitrary: true,
      numeric: { unit: 'px', divide: null },
      literals: { thin: '1px', regular: '2px', thick: '3px' },
      enum: { none: `--ss-inset-ring-shadow: 0 0 #0000; ${BOX_SHADOW_DECL}` }
    },
    'inset-ring-color': color('--ss-inset-ring-color: {value};')
  },
  preview: [{ title: 'Stacked shadows', titleMs: 'Bayang bertindan', description: 'Stacked shadows', descriptionMs: 'Bayang bertindan', html: `<div layout="flex" space="g:big" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="bg:white shadow:big shadow-color:primary/40 ring:thin ring-color:primary rounded:medium">shadow + ring</div>
  <div space="p:medium" visual="bg:white inset-shadow:tw-sm inset-ring:thin inset-ring-color:neutral-300 rounded:medium">inset</div>
</div>`, highlightValue: 'shadow-color:primary/40' }],
  examples: [
    { code: '<div visual="shadow:big shadow-color:primary/40 ring:thin ring-color:primary">Glow card</div>', description: 'Coloured shadow plus a ring (both render)' },
    { code: '<input visual="inset-shadow:tw-xs inset-ring:thin inset-ring-color:neutral-300">', description: 'Inset field style' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/box-shadow')
});

export const effectColors = define('effect-colors', 'visual', {
  syntax: 'visual="text-shadow-color:[color] drop-shadow-color:[color]"',
  description: 'Recolour text shadows and drop shadows (sizes keep their offsets and blur)',
  descriptionMs: 'Warnakan semula bayang teks dan bayang jatuh (saiz mengekalkan ofset dan kabur)',
  values: [
    { value: 'text-shadow-color:primary', css: '--ss-text-shadow-color: var(--c-primary);', description: 'text-shadow-color:primary', descriptionMs: 'text-shadow-color:primary' },
    { value: 'drop-shadow-color:black/25', css: '--ss-drop-shadow-color: color-mix(in srgb, black 25%, transparent);', description: 'drop-shadow-color:black/25', descriptionMs: 'drop-shadow-color:black/25' }
  ],
  utilities: {
    'text-shadow-color': color('--ss-text-shadow-color: {value};'),
    'drop-shadow-color': color('--ss-drop-shadow-color: {value};')
  },
  preview: [{ title: 'Coloured text shadow', titleMs: 'Bayang teks berwarna', description: 'Coloured text shadow', descriptionMs: 'Bayang teks berwarna', html: `<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p visual="text-size:huge font:bold text-shadow:tw-lg text-shadow-color:primary">Glow</p>
</div>`, highlightValue: 'text-shadow-color:primary' }],
  examples: [
    { code: '<h1 visual="text-shadow:tw-lg text-shadow-color:primary/50">Glow</h1>', description: 'Coloured text shadow' },
    { code: '<img visual="drop-shadow:tw-xl drop-shadow-color:indigo-500/50">', description: 'Coloured drop shadow' }
  ]
});

export const filterReset = define('filter-reset', 'visual', {
  syntax: 'visual="filter:none backdrop-filter:none filter:[value] backdrop-filter:[value]"',
  description: 'Remove every filter / backdrop filter at once, or set a raw filter list',
  descriptionMs: 'Buang semua penapis / penapis latar sekaligus, atau tetapkan senarai penapis mentah',
  values: [
    { value: 'filter:none', css: 'filter: none;', description: 'Remove all filters', descriptionMs: 'filter:none' },
    { value: 'filter:[url(#goo)]', css: 'filter: url(#goo);', description: 'Arbitrary filter list', descriptionMs: 'Senarai penapis arbitrari' }
  ],
  utilities: {
    filter: { template: 'filter: {value};', arbitrary: true, enum: { none: 'filter: none;' } },
    'backdrop-filter': { template: '-webkit-backdrop-filter: {value}; backdrop-filter: {value};', arbitrary: true, enum: { none: '-webkit-backdrop-filter: none; backdrop-filter: none;' } }
  },
  preview: [{ title: 'Reset filters', titleMs: 'Set semula penapis', description: 'Reset filters', descriptionMs: 'Set semula penapis', html: `<div layout="flex" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white grayscale:100 blur:tiny rounded:small">filtered</div>
  <div space="p:small" visual="bg:primary text:white grayscale:100 blur:tiny filter:none rounded:small">filter:none</div>
</div>`, highlightValue: 'filter:none' }],
  examples: [
    { code: '<img visual="grayscale:100 blur:small hover:filter:none">', description: 'Clear all filters on hover' }
  ]
});

const LOGICAL_SIDES = [['s', 'inline-start'], ['e', 'inline-end'], ['bs', 'block-start'], ['be', 'block-end']];

export const logicalBorders = define('logical-borders', 'visual', {
  syntax: 'visual="border-{s|e|bs|be}:[color] border-{s|e|bs|be}-w:[width]"',
  description: 'Border colour and width on logical sides (follow writing direction)',
  descriptionMs: 'Warna dan lebar sempadan pada sisi logik (mengikut arah tulisan)',
  values: LOGICAL_SIDES.map(([s, side]) => ({ property: `border-${s}`, css: `border-${side}-color: …; border-${side}-width: …;`, description: `${side} side`, descriptionMs: `sisi ${side}` })),
  utilities: Object.fromEntries(LOGICAL_SIDES.flatMap(([s, side]) => [
    [`border-${s}`, color(`border-${side}-color: {value}; border-${side}-style: solid;`)],
    [`border-${s}-w`, spacing(`border-${side}-width: {value}; border-${side}-style: solid;`, { numeric: { unit: 'px', divide: null } })]
  ])),
  preview: [{ title: 'Start border', titleMs: 'Sempadan mula', description: 'Start border', descriptionMs: 'Sempadan mula', html: `<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <blockquote space="p-s:medium" visual="border-s-w:thick border-s:primary">A start-side accent border.</blockquote>
</div>`, highlightValue: 'border-s:primary' }],
  examples: [
    { code: '<blockquote visual="border-s-w:thick border-s:primary">Quote</blockquote>', description: 'Start-side accent border' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/border-width')
});

const CORNERS = {
  'rounded-s': ['start-start', 'end-start'], 'rounded-e': ['start-end', 'end-end'],
  'rounded-ss': ['start-start'], 'rounded-se': ['start-end'], 'rounded-es': ['end-start'], 'rounded-ee': ['end-end']
};

export const logicalRadius = define('logical-radius', 'visual', {
  syntax: 'visual="rounded-{s|e|ss|se|es|ee}:[value]"',
  description: 'Border radius on logical corners (start/end), mirroring in right-to-left layouts',
  descriptionMs: 'Jejari sempadan pada sudut logik (mula/akhir), dicerminkan dalam susun atur kanan-ke-kiri',
  values: Object.entries(CORNERS).map(([k, c]) => ({ property: k, css: c.map((x) => `border-${x}-radius: var(--r-{value});`).join(' '), description: `${k} corners`, descriptionMs: `sudut ${k}` })),
  utilities: Object.fromEntries(Object.entries(CORNERS).map(([k, c]) => [k, {
    template: c.map((x) => `border-${x}-radius: {value};`).join(' '), scale: 'radius', arbitrary: true
  }])),
  preview: [{ title: 'Logical corners', titleMs: 'Sudut logik', description: 'Logical corners', descriptionMs: 'Sudut logik', html: `<div layout="flex" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded-s:big">Left</button>
  <button space="p:small" visual="bg:primary/80 text:white rounded-e:big">Right</button>
</div>`, highlightValue: 'rounded-s:big' }],
  examples: [
    { code: '<button visual="rounded-s:big">Segment</button>', description: 'Round the start side only' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/border-radius')
});

const NUMERIC_FRACTIONS = {
  'diagonal-fractions': 'font-variant-numeric: diagonal-fractions;',
  'stacked-fractions': 'font-variant-numeric: stacked-fractions;'
};
const OVERFLOW_WRAP = {
  'wrap-anywhere': 'overflow-wrap: anywhere;',
  'wrap-break-word': 'overflow-wrap: break-word;',
  'wrap-normal': 'overflow-wrap: normal;'
};

export const typographyDetails = define('typography-details', 'visual', {
  syntax: 'visual="font-stretch:[value] font-features:[value] tab-size:[n] list-image:[url] wrap-anywhere diagonal-fractions"',
  description: 'Font stretch, OpenType features, tab size, list marker images, overflow wrapping and fraction glyphs',
  descriptionMs: 'Regangan fon, ciri OpenType, saiz tab, imej penanda senarai, pembalutan limpahan dan glif pecahan',
  values: [
    { value: 'font-stretch:condensed', css: 'font-stretch: condensed;', description: 'Keyword or percentage (font-stretch:75)', descriptionMs: 'Kata kunci atau peratusan (font-stretch:75)' },
    { value: 'font-features:["smcp"]', css: 'font-feature-settings: "smcp";', description: 'OpenType feature settings', descriptionMs: 'Tetapan ciri OpenType' },
    { value: 'font-family:[Inter,sans-serif]', css: 'font-family: Inter,sans-serif;', description: 'Any font stack (also font:[Inter] and font-family:sans|serif|mono)', descriptionMs: 'Sebarang tindanan fon' },
    { value: 'tab-size:4', css: 'tab-size: 4;', description: 'Width of tab characters', descriptionMs: 'Lebar aksara tab' },
    { value: 'list-image:[url(/check.svg)]', css: 'list-style-image: url(/check.svg);', description: 'Image list markers', descriptionMs: 'Penanda senarai imej' },
    { value: 'wrap-anywhere', css: 'overflow-wrap: anywhere;', description: 'Break long words anywhere (also wrap-break-word, wrap-normal)', descriptionMs: 'Pecahkan perkataan panjang di mana-mana' },
    { value: 'diagonal-fractions', css: 'font-variant-numeric: diagonal-fractions;', description: '1/2 → ½ (also stacked-fractions)', descriptionMs: '1/2 → ½ (juga stacked-fractions)' }
  ],
  keywords: { ...NUMERIC_FRACTIONS, ...OVERFLOW_WRAP },
  utilities: {
    'font-stretch': { template: 'font-stretch: {value};', arbitrary: true, passthrough: true, numeric: { unit: '%', divide: null } },
    'font-features': { template: 'font-feature-settings: {value};', arbitrary: true },
    'tab-size': { template: 'tab-size: {value};', arbitrary: true, numeric: { unit: '', divide: null } },
    'list-image': { template: 'list-style-image: {value};', arbitrary: true, enum: { none: 'list-style-image: none;' } },
    'font-family': { template: 'font-family: {value};', arbitrary: true, passthrough: true, enum: { sans: 'font-family: -apple-system, BlinkMacSystemFont, \"Segoe UI\", Roboto, \"Helvetica Neue\", \"Noto Sans\", Arial, sans-serif, \"Apple Color Emoji\", \"Segoe UI Emoji\", \"Segoe UI Symbol\", \"Noto Color Emoji\";', serif: 'font-family: ui-serif, Georgia, Cambria, \"Times New Roman\", Times, serif;', mono: 'font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, \"Liberation Mono\", \"Courier New\", monospace;' } }
  },
  preview: [{ title: 'Typography details', titleMs: 'Butiran tipografi', description: 'Typography details', descriptionMs: 'Butiran tipografi', html: `<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p visual="diagonal-fractions">1/2 3/4</p>
  <p visual="wrap-anywhere font-stretch:condensed">Pneumonoultramicroscopicsilicovolcanoconiosis</p>
</div>`, highlightValue: 'diagonal-fractions' }],
  examples: [
    { code: '<p visual="font-stretch:condensed wrap-anywhere">Supercalifragilistic</p>', description: 'Condensed text that never overflows' },
    { code: '<span visual="diagonal-fractions">1/2</span>', description: 'Typographic fractions' }
  ]
});

const T3 = 'translate: var(--ss-translate-x, 0) var(--ss-translate-y, 0) var(--ss-translate-z, 0);';
const TF_VARS = 'var(--ss-rotate-x,) var(--ss-rotate-y,) var(--ss-rotate-z,) var(--ss-skew-x,) var(--ss-skew-y,)';
const SCALE3 = 'scale: var(--ss-scale-x, 1) var(--ss-scale-y, 1) var(--ss-scale-z, 1);';

export const transformExtras = define('transform-extras', 'visual', {
  syntax: 'visual="translate:[value] skew:[deg] scale-z:[n] zoom:[n] transform-box:[box] transform-gpu | transform-cpu | transform-none | scale-3d"',
  description: 'Translate/skew both axes at once, 3D scale, zoom, transform-box and transform resets; all compose with the other transform utilities',
  descriptionMs: 'Translate/skew kedua-dua paksi sekaligus, skala 3D, zum, transform-box dan set semula transform; semuanya bergabung dengan utiliti transform lain',
  values: [
    { value: 'translate:tw-4', css: '--ss-translate-x: var(--tw-4); --ss-translate-y: var(--tw-4);', description: 'Move on both axes (negatives, fractions, none)', descriptionMs: 'Gerak pada kedua-dua paksi' },
    { value: 'skew:6', css: '--ss-skew-x: skewX(6deg); --ss-skew-y: skewY(6deg);', description: 'Skew both axes', descriptionMs: 'Condongkan kedua-dua paksi' },
    { value: 'scale-z:150', css: '--ss-scale-z: 1.5;', description: 'Scale along Z (with scale-3d)', descriptionMs: 'Skala sepanjang Z' },
    { value: 'zoom:125', css: 'zoom: 125%;', description: 'CSS zoom', descriptionMs: 'Zum CSS' },
    { value: 'transform-gpu', css: 'transform: translateZ(0) …;', description: 'Force GPU compositing', descriptionMs: 'Paksa komposit GPU' }
  ],
  keywords: {
    'transform-gpu': `transform: translateZ(0) ${TF_VARS};`,
    'transform-cpu': `transform: ${TF_VARS};`,
    'transform-none': 'transform: none;',
    'scale-3d': SCALE3
  },
  utilities: {
    translate: spacing(`--ss-translate-x: {value}; --ss-translate-y: {value}; ${T3}`, { negatable: true, literals: { ...PERCENT, 0: '0', px: '1px' }, enum: { none: 'translate: none;' } }),
    skew: { template: `--ss-skew-x: skewX({value}); --ss-skew-y: skewY({value}); transform: ${TF_VARS};`, arbitrary: true, negatable: true, numeric: { unit: 'deg', divide: null } },
    'scale-z': { template: `--ss-scale-z: {value}; ${SCALE3}`, arbitrary: true, negatable: true, numeric: { unit: '', divide: 100 } },
    zoom: { template: 'zoom: {value};', arbitrary: true, numeric: { unit: '%', divide: null } },
    'transform-box': { enum: { content: 'transform-box: content-box;', border: 'transform-box: border-box;', fill: 'transform-box: fill-box;', stroke: 'transform-box: stroke-box;', view: 'transform-box: view-box;' } }
  },
  preview: [{ title: 'Translate & skew', titleMs: 'Translate & skew', description: 'Translate & skew', descriptionMs: 'Translate & skew', html: `<div layout="flex" space="g:big" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white skew:6 rounded:small">skew:6</div>
  <div space="p:small" visual="bg:primary text:white translate:tw-2 rotate:6 rounded:small">translate + rotate</div>
</div>`, highlightValue: 'skew:6' }],
  examples: [
    { code: '<div visual="translate:-half rotate:45">Centered diamond</div>', description: 'Translate both axes, composed with rotate' },
    { code: '<div visual="hover:skew:3 transition:transform">Wobble</div>', description: 'Skew on hover' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/translate')
});

export const scrollExtras = define('scroll-extras', 'visual', {
  syntax: 'visual="scrollbar:[auto|thin|none] scrollbar-gutter:[auto|stable|both] scrollbar-thumb:[color] scrollbar-track:[color] snap-axis:[x|y|both|none] snap-mandatory | snap-proximity scroll-{m|p}-{s|e|bs|be}:[value]"',
  description: 'Scrollbar width, gutter and colours; composable scroll-snap axis and strictness; logical scroll margin/padding',
  descriptionMs: 'Lebar, ruang dan warna bar skrol; paksi dan ketegasan scroll-snap yang boleh digabung; margin/padding skrol logik',
  values: [
    { value: 'scrollbar:thin', css: 'scrollbar-width: thin;', description: 'Thin scrollbar', descriptionMs: 'Bar skrol nipis' },
    { value: 'scrollbar-thumb:neutral-400', css: '--ss-scrollbar-thumb: var(--c-neutral-400); scrollbar-color: …;', description: 'Thumb colour (scrollbar-track for the track)', descriptionMs: 'Warna ibu jari' },
    { value: 'snap-axis:x', css: 'scroll-snap-type: x var(--ss-scroll-snap-strictness, proximity);', description: 'Snap on x; add snap-mandatory to force', descriptionMs: 'Snap pada x; tambah snap-mandatory untuk memaksa' }
  ],
  keywords: {
    'snap-mandatory': '--ss-scroll-snap-strictness: mandatory;',
    'snap-proximity': '--ss-scroll-snap-strictness: proximity;'
  },
  utilities: {
    scrollbar: { enum: { auto: 'scrollbar-width: auto;', thin: 'scrollbar-width: thin;', none: 'scrollbar-width: none;' } },
    'scrollbar-gutter': { enum: { auto: 'scrollbar-gutter: auto;', stable: 'scrollbar-gutter: stable;', both: 'scrollbar-gutter: stable both-edges;' } },
    'scrollbar-thumb': color('--ss-scrollbar-thumb: {value}; scrollbar-color: var(--ss-scrollbar-thumb, #0000) var(--ss-scrollbar-track, #0000);'),
    'scrollbar-track': color('--ss-scrollbar-track: {value}; scrollbar-color: var(--ss-scrollbar-thumb, #0000) var(--ss-scrollbar-track, #0000);'),
    'snap-axis': {
      template: 'scroll-snap-type: {value} var(--ss-scroll-snap-strictness, proximity);',
      enum: { none: 'scroll-snap-type: none;', x: 'scroll-snap-type: x var(--ss-scroll-snap-strictness, proximity);', y: 'scroll-snap-type: y var(--ss-scroll-snap-strictness, proximity);', both: 'scroll-snap-type: both var(--ss-scroll-snap-strictness, proximity);' }
    },
    ...Object.fromEntries(LOGICAL_SIDES.flatMap(([s, side]) => [
      [`scroll-m-${s}`, spacing(`scroll-margin-${side}: {value};`, { negatable: true })],
      [`scroll-p-${s}`, spacing(`scroll-padding-${side}: {value};`)]
    ]))
  },
  preview: [{ title: 'Styled scrollbar', titleMs: 'Bar skrol bergaya', description: 'Styled scrollbar', descriptionMs: 'Bar skrol bergaya', html: `<div layout="flex overflow-x:auto" space="g:small" visual="scrollbar:thin scrollbar-thumb:primary snap-axis:x snap-mandatory bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">1</div>
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">2</div>
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">3</div>
</div>`, highlightValue: 'scrollbar-thumb:primary' }],
  examples: [
    { code: '<div visual="scrollbar:thin scrollbar-thumb:neutral-400 scrollbar-track:transparent">…</div>', description: 'Styled scrollbar' },
    { code: '<ul layout="flex" visual="snap-axis:x snap-mandatory">…</ul>', description: 'Mandatory horizontal snapping' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/scroll-snap-type')
});

// ---------------------------------------------------------------------------
// Gradient masks (Tailwind v4 mask-* utilities). Every mask layer lives in its
// own variable and the three layers (linear, radial, conic) are intersected, so
// edge fades, radial and conic masks combine freely.
// ---------------------------------------------------------------------------

export const gradientMasks = define('gradient-masks', 'visual', {
  syntax: 'visual="mask-{t|r|b|l|x|y}-{from|to}:[pos] mask-{linear|radial|conic}-{from|to}:[pos] …-color:[color] mask-linear:[deg] mask-radial-at:[position]"',
  description: 'Composable gradient masks: fade any edge, or mask with linear, radial and conic gradients. Layers intersect, so they combine',
  descriptionMs: 'Topeng kecerunan yang boleh digabung: pudarkan mana-mana tepi, atau topeng dengan kecerunan linear, jejari dan kon. Lapisan bersilang, jadi ia boleh digabung',
  values: [
    { value: 'mask-b-from:50', css: '--ss-mask-bottom-from-position: 50%;', description: 'Fade out the bottom edge from 50% (numbers are %, tw-N is spacing)', descriptionMs: 'Pudarkan tepi bawah dari 50%' },
    { value: 'mask-x-to:tw-8', css: '--ss-mask-left-to-position: calc(0.25rem * 8); --ss-mask-right-to-position: …;', description: 'Fade both horizontal edges', descriptionMs: 'Pudarkan kedua-dua tepi mendatar' },
    { value: 'mask-radial-from:40', css: '--ss-mask-radial-from-position: 40%;', description: 'Radial vignette (shape: mask-radial-shape, size: mask-radial-size, position: mask-radial-at)', descriptionMs: 'Vignet jejari' },
    { value: 'mask-linear:45', css: '--ss-mask-linear-position: 45deg;', description: 'Angle of the linear mask (use with mask-linear-from/to)', descriptionMs: 'Sudut topeng linear' },
    { value: 'mask-conic-from:75', css: '--ss-mask-conic-from-position: 75%;', description: 'Conic mask (pie / progress)', descriptionMs: 'Topeng kon (pai / kemajuan)' },
    { value: 'mask-t-from-color:black/50', css: '--ss-mask-top-from-color: …;', description: 'Colours set the mask alpha (black = visible)', descriptionMs: 'Warna menetapkan alfa topeng' }
  ],
  generate: 'masks',
  preview: [{ title: 'Edge fade mask', titleMs: 'Topeng pudar tepi', description: 'Edge fade mask', descriptionMs: 'Topeng pudar tepi', html: `<div layout="flex" space="g:medium" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="w:tw-32 h:tw-24" visual="bg-image:gradient-to-r from:primary to:danger mask-b-from:40 rounded:small"></div>
  <div space="w:tw-32 h:tw-24" visual="bg:primary mask-radial-from:20 mask-radial-to:70 rounded:small"></div>
</div>`, highlightValue: 'mask-b-from:40' }],
  examples: [
    { code: '<img visual="mask-b-from:60 mask-b-to:100">', description: 'Fade the bottom 40% of an image' },
    { code: '<div visual="mask-radial-from:30 mask-radial-to:80 mask-radial-at:top">Spotlight</div>', description: 'Radial spotlight from the top' }
  ],
  footnotes: TW_FOOTNOTE('https://tailwindcss.com/docs/mask-image')
});

// ===========================================================================
// Groups (merged by definitions/index.js)
// ===========================================================================

export const modernSpaceDefinitions = { logicalPadding, logicalMargin, logicalSize };
export const modernLayoutDefinitions = { logicalInset, displayExtended, screenReader, gridPlacement, fragmentation };
export const modernVisualDefinitions = { shadowLayers, effectColors, filterReset, logicalBorders, logicalRadius, typographyDetails, transformExtras, scrollExtras, gradientMasks };

export default { modernSpaceDefinitions, modernLayoutDefinitions, modernVisualDefinitions };
