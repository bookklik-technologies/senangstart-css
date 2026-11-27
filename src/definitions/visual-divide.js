/**
 * SenangStart CSS - Divide Utility Definitions
 * Adds borders between child elements
 */

// ======================
// DIVIDE COLOR (ALL DIRECTIONS)
// ======================

export const divideColor = {
  name: 'divide',
  property: 'visual',
  syntax: 'visual="divide:[color]/[opacity]" | visual="divide-{x|y}:[color]/[opacity]" | visual="divide-{x|y}:reverse"',
  engine: { prefixes: ['divide', 'divide-x', 'divide-y'], templates: { 'divide': 'border-color: {value}; border-style: solid;', 'divide-x': 'border-left-color: {value}; border-right-color: {value}; border-left-style: solid; border-right-style: solid;', 'divide-y': 'border-top-color: {value}; border-bottom-color: {value}; border-top-style: solid; border-bottom-style: solid;' } },
  description: 'Add borders between child elements',
  descriptionMs: 'Tambah sempadan antara elemen anak',
  category: 'visual',
  usesScale: 'colors',
  supportsArbitrary: true,
  values: [
    { value: 'primary', css: 'border-color: var(--c-primary); border-style: solid;', description: 'Primary color divider', descriptionMs: 'Pemisah warna utama' },
    { value: 'gray-300', css: 'border-color: var(--c-gray-300); border-style: solid;', description: 'Light gray divider', descriptionMs: 'Pemisah kelabu cerah' },
    { value: 'danger', css: 'border-color: var(--c-danger); border-style: solid;', description: 'Danger/error divider', descriptionMs: 'Pemisah bahaya/ralat' }
  ],
  examples: [
    { code: '<div visual="divide:primary divide-w:thin">', description: 'Divide with primary color' },
    { code: '<div visual="divide-y:gray-300 divide-y-w:regular">', description: 'Vertical dividers only' },
    { code: '<div visual="divide-x:danger divide-x-w:thin">', description: 'Horizontal dividers only' },
    { code: '<div layout="flex row-reverse" visual="divide-x:primary divide-x-w:thin divide-x:reverse">', description: 'Reverse dividers for flex-reverse' },
    { code: '<div visual="divide:primary/50 divide-w:thin">', description: '50% opacity divide' }
  ],
  preview: [
    {
      title: 'Divide Colors',
      titleMs: 'Warna Pemisah',
      description: 'Add dividers between flex/grid items',
      descriptionMs: 'Tambah pemisah antara item flex/grid',
      html: `<div layout="flex col" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium divide-y-w:thin divide:primary">
  <div space="p:medium" visual="bg:white dark:bg:neutral-800">Item 1</div>
  <div space="p:medium" visual="bg:white dark:bg:neutral-800">Item 2</div>
  <div space="p:medium" visual="bg:white dark:bg:neutral-800">Item 3</div>
</div>
<div layout="flex" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium divide:red-500 divide-x-w:thin">
  <div space="p:medium" visual="bg:white dark:bg:neutral-800">Item 1</div>
  <div space="p:medium" visual="bg:white dark:bg:neutral-800">Item 2</div>
  <div space="p:medium" visual="bg:white dark:bg:neutral-800">Item 3</div>
</div>`,
      highlightValue: 'divide:primary'
    },
    {
      title: 'Directional Divides',
      titleMs: 'Pemisah Arah',
      description: 'Divide on specific axes',
      descriptionMs: 'Pemisah pada paksi tertentu',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex col" space="p:medium" visual="bg:white dark:bg:neutral-800 rounded:small divide-y:gray-300 divide-y-w:thin">
    <div space="p:small">Item 1</div>
    <div space="p:small">Item 2</div>
    <div space="p:small">Item 3</div>
  </div>
  <div layout="flex" space="p:medium" visual="bg:white dark:bg:neutral-800 rounded:small divide-x:primary divide-x-w:thin">
    <div space="p:small">Item 1</div>
    <div space="p:small">Item 2</div>
    <div space="p:small">Item 3</div>
  </div>
</div>`,
      highlightValue: 'divide-y:gray-300'
    }
  ]
};

// ======================
// DIVIDE WIDTH (ALL DIRECTIONS)
// ======================

export const divideWidth = {
  name: 'divide-width',
  property: 'visual',
  syntax: 'visual="divide-w:[value]" | visual="divide-{x|y}-w:[value]"',
  engine: { templates: { 'divide-w': 'border-top-width: calc({value} * (1 - var(--ss-divide-y-reverse))); border-bottom-width: calc({value} * var(--ss-divide-y-reverse)); border-left-width: calc({value} * (1 - var(--ss-divide-x-reverse))); border-right-width: calc({value} * var(--ss-divide-x-reverse));', 'divide-x-w': 'border-right-width: calc({value} * var(--ss-divide-x-reverse)); border-left-width: calc({value} * (1 - var(--ss-divide-x-reverse)));', 'divide-y-w': 'border-bottom-width: calc({value} * var(--ss-divide-y-reverse)); border-top-width: calc({value} * (1 - var(--ss-divide-y-reverse)));' } },
  description: 'Set divider width',
  descriptionMs: 'Tetapkan lebar pemisah',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  values: [
    { value: 'none', css: 'border-width: var(--s-none);', description: 'No divider (0px)', descriptionMs: 'Tiada pemisah (0px)' },
    { value: 'thin', css: 'border-width: var(--s-thin);', description: 'Thin divider (1px)', descriptionMs: 'Pemisah nipis (1px)' },
    { value: 'regular', css: 'border-width: var(--s-regular);', description: 'Standard divider (2px)', descriptionMs: 'Pemisah standard (2px)' },
    { value: 'thick', css: 'border-width: var(--s-thick);', description: 'Thick divider (3px)', descriptionMs: 'Pemisah tebal (3px)' }
  ],
  examples: [
    { code: '<div visual="divide:gray-300 divide-w:thin">', description: 'Thin dividers (1px)' },
    { code: '<div visual="divide:gray-300 divide-w:regular">', description: 'Regular dividers (2px)' },
    { code: '<div visual="divide:gray-300 divide-w:thick">', description: 'Thick dividers (3px)' },
    { code: '<div visual="divide-y:primary divide-y-w:regular">', description: 'Vertical dividers with width' },
    { code: '<div visual="divide-x:primary divide-x-w:thin">', description: 'Horizontal dividers with width' }
  ],
  preview: [
    {
      title: 'Divide Widths',
      titleMs: 'Lebar Pemisah',
      description: 'Different divider width options',
      descriptionMs: 'Pilihan lebar pemisah berbeza',
      html: `<div layout="flex col" space="p:medium g:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:thin">
    <div space="p:medium">thin (1px)</div>
    <div space="p:medium">thin (1px)</div>
    <div space="p:medium">thin (1px)</div>
  </div>
  <div layout="flex" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:regular">
    <div space="p:medium">regular (2px)</div>
    <div space="p:medium">regular (2px)</div>
    <div space="p:medium">regular (2px)</div>
  </div>
  <div layout="flex" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:thick">
    <div space="p:medium">thick (3px)</div>
    <div space="p:medium">thick (3px)</div>
    <div space="p:medium">thick (3px)</div>
  </div>
</div>`,
      highlightValue: 'divide-w:regular'
    }
  ]
};

// ======================
// DIVIDE REVERSE
// ======================

export const divideReverse = {
  name: 'divide-reverse',
  property: 'visual',
  syntax: 'visual="divide-{x|y}:reverse"',
  engine: { prefixes: [] },
  description: 'Reverse border side for flex-reverse',
  descriptionMs: 'Songsangkan sisi sempadan untuk flex-reverse',
  category: 'visual',
  values: [
    { value: 'divide-x:reverse', css: '--ss-divide-x-reverse: 1;', description: 'Reverse X-axis divider', descriptionMs: 'Songsangkan pemisah paksi-X' },
    { value: 'divide-y:reverse', css: '--ss-divide-y-reverse: 1;', description: 'Reverse Y-axis divider', descriptionMs: 'Songsangkan pemisah paksi-Y' }
  ],
  examples: [
    { code: '<div layout="flex row-reverse" visual="divide-x:gray-300 divide-x-w:thin divide-x:reverse">', description: 'Reverse X divider' },
    { code: '<div layout="flex col-reverse" visual="divide-y:gray-300 divide-y-w:thin divide-y:reverse">', description: 'Reverse Y divider' }
  ],
  preview: [
    {
      title: 'Reverse vs Normal',
      titleMs: 'Songsang vs Biasa',
      description: 'Comparison of normal flow vs reverse flow dividers',
      descriptionMs: 'Perbandingan pemisah aliran biasa vs songsang',
      html: `<div layout="flex col" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex" space="p:medium" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:regular">
    <div space="p:small">1</div>
    <div space="p:small">2</div>
    <div space="p:small">3</div>
  </div>
  <div layout="flex row-reverse" space="p:medium" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:regular divide-x:reverse">
    <div space="p:small">1(R)</div>
    <div space="p:small">2(R)</div>
    <div space="p:small">3(R)</div>
  </div>
</div>`,
      highlightValue: 'divide-x:reverse'
    }
  ]
};

// ======================
// DIVIDE STYLE
// ======================

export const divideStyle = {
  name: 'divide-style',
  property: 'visual',
  syntax: 'visual="divide-style:[value]"',
  description: 'Set divider style',
  descriptionMs: 'Tetapkan gaya pemisah',
  category: 'visual',
  values: [
    { value: 'solid', css: 'border-style: solid;', description: 'Solid divider', descriptionMs: 'Pemisah pepejal' },
    { value: 'dashed', css: 'border-style: dashed;', description: 'Dashed divider', descriptionMs: 'Pemisah putus-putus' },
    { value: 'dotted', css: 'border-style: dotted;', description: 'Dotted divider', descriptionMs: 'Pemisah bertitik' },
    { value: 'double', css: 'border-style: double;', description: 'Double divider', descriptionMs: 'Pemisah berganda' },
    { value: 'none', css: 'border-style: none;', description: 'No divider', descriptionMs: 'Tiada pemisah' }
  ],
  examples: [
    { code: '<div visual="divide:gray-300 divide-style:dashed">', description: 'Dashed dividers' },
    { code: '<div visual="divide:gray-300 divide-style:dotted">', description: 'Dotted dividers' },
    { code: '<div visual="divide:gray-300 divide-style:double">', description: 'Double dividers' }
  ],
  preview: [
    {
      title: 'Divide Styles',
      titleMs: 'Gaya Pemisah',
      description: 'Different divider style options',
      descriptionMs: 'Pilihan gaya pemisah berbeza',
      html: `<div layout="flex col" space="p:medium g:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:regular divide-style:solid border:neutral-500 border-w:regular border-style:solid">
    <div space="p:medium">solid</div>
    <div space="p:medium">solid</div>
    <div space="p:medium">solid</div>
  </div>
  <div layout="flex" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:regular divide-style:dashed border:neutral-500 border-w:regular border-style:dashed">
    <div space="p:medium">dashed</div>
    <div space="p:medium">dashed</div>
    <div space="p:medium">dashed</div>
  </div>
  <div layout="flex" visual="bg:white dark:bg:neutral-800 rounded:small divide:neutral-500 divide-x-w:regular divide-style:dotted border:neutral-500 border-w:regular border-style:dotted">
    <div space="p:medium">dotted</div>
    <div space="p:medium">dotted</div>
    <div space="p:medium">dotted</div>
  </div>
</div>`,
      highlightValue: 'divide-style:dashed'
    }
  ]
};

// ======================
// SPACE BETWEEN CHILDREN (space-x / space-y)
// ======================

export const spaceBetween = {
  name: 'space-between',
  property: 'visual',
  syntax: 'visual="space-x:[value]" or visual="space-y:[value]"',
  description: 'Add space between direct children (margin on every child after the first), like Tailwind space-x/space-y',
  descriptionMs: 'Tambah ruang antara anak langsung (margin pada setiap anak selepas yang pertama)',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  engine: {
    utilities: {
      'space-x': { template: 'margin-left: {value};', scale: 'spacing', arbitrary: true, negatable: true },
      'space-y': { template: 'margin-top: {value};', scale: 'spacing', arbitrary: true, negatable: true }
    }
  },
  values: [
    { property: 'space-x', css: 'margin-left: var(--s-{value});', description: 'Horizontal space between children', descriptionMs: 'Ruang mendatar antara anak' },
    { property: 'space-y', css: 'margin-top: var(--s-{value});', description: 'Vertical space between children', descriptionMs: 'Ruang menegak antara anak' }
  ],
  scaleValues: ['none', 'tiny', 'small', 'medium', 'large', 'big', 'giant'],
  examples: [
    { code: '<ul visual="space-y:small"><li>a</li><li>b</li></ul>', description: 'Vertical rhythm between list items' },
    { code: '<nav layout="flex" visual="space-x:medium">…</nav>', description: 'Horizontal spacing without gap' }
  ],
  preview: [
    {
      title: 'Vertical Space Between',
      titleMs: 'Ruang Menegak Antara',
      description: 'Every child after the first gets a top margin',
      descriptionMs: 'Setiap anak selepas yang pertama menerima margin atas',
      html: `<div visual="space-y:small" space="p:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small">First</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">Second</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">Third</div>
</div>`,
      highlightValue: 'space-y:small'
    },
    {
      title: 'Horizontal Space Between',
      titleMs: 'Ruang Mendatar Antara',
      description: 'Space inline children without using gap',
      descriptionMs: 'Jarakkan anak sebaris tanpa menggunakan gap',
      html: `<div layout="flex" visual="space-x:medium">
  <span space="p:small" visual="bg:success text:white rounded:small">One</span>
  <span space="p:small" visual="bg:success text:white rounded:small">Two</span>
  <span space="p:small" visual="bg:success text:white rounded:small">Three</span>
</div>`,
      highlightValue: 'space-x:medium'
    }
  ]
};

// Export all divide definitions
export const divideDefinitions = {
  divideColor,
  divideWidth,
  divideStyle,
  divideReverse,
  spaceBetween
};

export default divideDefinitions;
