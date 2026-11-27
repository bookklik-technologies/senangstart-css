/**
 * SenangStart CSS - Border & Outline Utility Definitions
 * Border color, width, style, outline (including directional variants)
 */

// ======================
// BORDER COLOR (ALL DIRECTIONS)
// ======================

export const borderColor = {
  name: 'border',
  property: 'visual',
  syntax: 'visual="border:[color]/[opacity]" | visual="border-{t|b|l|r|x|y}:[color]/[opacity]"',
  engine: { templates: { 'border': 'border-color: {value}; border-style: solid;', 'border-t': 'border-top-color: {value}; border-top-style: solid;', 'border-b': 'border-bottom-color: {value}; border-bottom-style: solid;', 'border-l': 'border-left-color: {value}; border-left-style: solid;', 'border-r': 'border-right-color: {value}; border-right-style: solid;', 'border-x': 'border-left-color: {value}; border-right-color: {value}; border-left-style: solid; border-right-style: solid;', 'border-y': 'border-top-color: {value}; border-bottom-color: {value}; border-top-style: solid; border-bottom-style: solid;' } },
  description: 'Set border color for all sides or specific sides',
  descriptionMs: 'Tetapkan warna sempadan untuk semua sisi atau sisi tertentu',
  category: 'visual',
  usesScale: 'colors',
  supportsArbitrary: true,
  values: [
    { value: 'primary', css: 'border-color: var(--c-primary); border-style: solid;', description: 'Primary color border', descriptionMs: 'Sempadan warna utama' },
    { value: 'gray-300', css: 'border-color: var(--c-gray-300); border-style: solid;', description: 'Light gray border', descriptionMs: 'Sempadan kelabu cerah' },
    { value: 'danger', css: 'border-color: var(--c-danger); border-style: solid;', description: 'Danger/error border', descriptionMs: 'Sempadan bahaya/ralat' }
  ],
  examples: [
    { code: '<div visual="border:primary border-w:thin">Primary border</div>', description: 'Border on all sides' },
    { code: '<div visual="border-t:primary border-t-w:regular">Top only</div>', description: 'Top border only' },
    { code: '<div visual="border-b:gray-300 border-b-w:thin">Bottom only</div>', description: 'Bottom border only' },
    { code: '<div visual="border-x:primary border-x-w:regular">Left & right</div>', description: 'Horizontal borders' },
    { code: '<div visual="border-y:gray-300 border-y-w:thin">Top & bottom</div>', description: 'Vertical borders' },
    { code: '<div visual="border:primary/50 border-w:thin">50% opacity</div>', description: 'With opacity modifier' }
  ],
  preview: [
    {
      title: 'Border Colors',
      titleMs: 'Warna Sempadan',
      description: 'Apply border with color on all sides',
      descriptionMs: 'Terapkan sempadan dengan warna pada semua sisi',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="border:primary border-w:regular rounded:small">primary</div>
  <div space="p:medium" visual="border:danger border-w:regular rounded:small">danger</div>
  <div space="p:medium" visual="border:neutral-400 border-w:regular rounded:small">neutral</div>
</div>`,
      highlightValue: 'border:primary'
    },
    {
      title: 'Directional Borders',
      titleMs: 'Sempadan Arah',
      description: 'Apply borders to specific sides',
      descriptionMs: 'Terapkan sempadan pada sisi tertentu',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="border-t:primary border-t-w:regular bg:white dark:bg:neutral-800 rounded:small">top</div>
  <div space="p:medium" visual="border-b:primary border-b-w:regular bg:white dark:bg:neutral-800 rounded:small">bottom</div>
  <div space="p:medium" visual="border-l:primary border-l-w:regular bg:white dark:bg:neutral-800 rounded:small">left</div>
</div>`,
      highlightValue: 'border-t:primary'
    }
  ]
};

// ======================
// BORDER WIDTH (ALL DIRECTIONS)
// ======================

export const borderWidth = {
  name: 'border-width',
  property: 'visual',
  syntax: 'visual="border-w:[value]" | visual="border-{t|b|l|r|x|y}-w:[value]"',
  engine: { templates: { 'border-w': 'border-width: {value};', 'border-t-w': 'border-top-width: {value};', 'border-b-w': 'border-bottom-width: {value};', 'border-l-w': 'border-left-width: {value};', 'border-r-w': 'border-right-width: {value};', 'border-x-w': 'border-left-width: {value}; border-right-width: {value};', 'border-y-w': 'border-top-width: {value}; border-bottom-width: {value};' } },
  description: 'Set border width for all sides or specific sides',
  descriptionMs: 'Tetapkan lebar sempadan untuk semua sisi atau sisi tertentu',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  values: [
    { value: 'none', css: 'border-width: var(--s-none);', description: 'No border (0px)', descriptionMs: 'Tiada sempadan (0px)' },
    { value: 'thin', css: 'border-width: var(--s-thin);', description: 'Thin border (1px)', descriptionMs: 'Sempadan nipis (1px)' },
    { value: 'regular', css: 'border-width: var(--s-regular);', description: 'Standard border (2px)', descriptionMs: 'Sempadan standard (2px)' },
    { value: 'thick', css: 'border-width: var(--s-thick);', description: 'Thick border (3px)', descriptionMs: 'Sempadan tebal (3px)' }
  ],
  examples: [
    { code: '<div visual="border:gray-300 border-w:thin">Thin 1px border</div>', description: 'Thin border (1px)' },
    { code: '<div visual="border:gray-300 border-w:regular">Standard 2px border</div>', description: 'Regular border (2px)' },
    { code: '<div visual="border:gray-300 border-w:thick">Thick 3px border</div>', description: 'Thick border (3px)' },
    { code: '<div visual="border-b:primary border-b-w:regular">Bottom border only</div>', description: 'Bottom border width' },
    { code: '<div visual="border-x:primary border-x-w:thin">Horizontal borders</div>', description: 'Horizontal border width' }
  ],
  preview: [
    {
      title: 'Border Widths',
      titleMs: 'Lebar Sempadan',
      description: 'Different border width options',
      descriptionMs: 'Pilihan lebar sempadan berbeza',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="border:neutral-500 border-w:thin rounded:small bg:white dark:bg:neutral-800">thin</div>
  <div space="p:medium" visual="border:neutral-500 border-w:regular rounded:small bg:white dark:bg:neutral-800">regular</div>
  <div space="p:medium" visual="border:neutral-500 border-w:thick rounded:small bg:white dark:bg:neutral-800">thick</div>
</div>`,
      highlightValue: 'border-w:regular'
    }
  ]
};

// ======================
// BORDER STYLE
// ======================

export const borderStyle = {
  name: 'border-style',
  property: 'visual',
  syntax: 'visual="border-style:[value]"',
  description: 'Set border style',
  descriptionMs: 'Tetapkan gaya sempadan',
  category: 'visual',
  values: [
    { value: 'solid', css: 'border-style: solid;', description: 'Solid border', descriptionMs: 'Sempadan pepejal' },
    { value: 'dashed', css: 'border-style: dashed;', description: 'Dashed border', descriptionMs: 'Sempadan putus-putus' },
    { value: 'dotted', css: 'border-style: dotted;', description: 'Dotted border', descriptionMs: 'Sempadan bertitik' },
    { value: 'double', css: 'border-style: double;', description: 'Double border', descriptionMs: 'Sempadan berganda' },
    { value: 'none', css: 'border-style: none;', description: 'No border', descriptionMs: 'Tiada sempadan' }
  ],
  examples: [
    { code: '<div visual="border:gray-300 border-style:dashed">Dashed border</div>', description: 'Dashed border' }
  ],
  preview: [
    {
      title: 'Border Styles',
      titleMs: 'Gaya Sempadan',
      description: 'Different border style options',
      descriptionMs: 'Pilihan gaya sempadan berbeza',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="border:neutral-500 border-w:regular border-style:solid rounded:small bg:white dark:bg:neutral-800">solid</div>
  <div space="p:medium" visual="border:neutral-500 border-w:regular border-style:dashed rounded:small bg:white dark:bg:neutral-800">dashed</div>
  <div space="p:medium" visual="border:neutral-500 border-w:regular border-style:dotted rounded:small bg:white dark:bg:neutral-800">dotted</div>
</div>`,
      highlightValue: 'border-style:dashed'
    }
  ]
};

// ======================
// OUTLINE
// ======================

export const outlineWidth = {
  name: 'outline-w',
  property: 'visual',
  syntax: 'visual="outline-w:[value]"',
  // Like Tailwind v4: a width alone draws a solid outline unless outline-style says otherwise.
  engine: { template: 'outline-style: var(--ss-outline-style, solid); outline-width: {value};' },
  description: 'Set outline width (draws a solid outline unless outline-style is set)',
  descriptionMs: 'Tetapkan lebar garis luar (melukis garis pepejal melainkan outline-style ditetapkan)',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  values: [
    { value: 'none', css: 'outline-style: var(--ss-outline-style, solid); outline-width: var(--s-none);', description: 'No outline width (0px)', descriptionMs: 'Tiada lebar garis luar (0px)' },
    { value: 'thin', css: 'outline-style: var(--ss-outline-style, solid); outline-width: var(--s-thin);', description: 'Thin outline (1px)', descriptionMs: 'Garis luar nipis (1px)' },
    { value: 'regular', css: 'outline-style: var(--ss-outline-style, solid); outline-width: var(--s-regular);', description: 'Regular outline (2px)', descriptionMs: 'Garis luar biasa (2px)' },
    { value: 'thick', css: 'outline-style: var(--ss-outline-style, solid); outline-width: var(--s-thick);', description: 'Thick outline (3px)', descriptionMs: 'Garis luar tebal (3px)' }
  ],
  examples: [
    { code: '<button visual="outline-w:regular outline:primary">Outlined button</button>', description: 'Regular width outline' }
  ],
  preview: [
    {
      title: 'Outline Widths',
      titleMs: 'Lebar Garis Luar',
      description: 'Different outline width options',
      descriptionMs: 'Pilihan lebar garis luar berbeza',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:thin rounded:small">thin</div>
  <div space="p:medium" visual="outline:primary outline-w:regular rounded:small">regular</div>
  <div space="p:medium" visual="outline:primary outline-w:thick rounded:small">thick</div>
</div>`,
      highlightValue: 'outline-w:regular'
    }
  ]
};

export const outlineColor = {
  name: 'outline',
  property: 'visual',
  syntax: 'visual="outline:[color]/[opacity]"',
  engine: { template: 'outline-color: {value};', enum: { none: 'outline: none;' } },
  description: 'Set outline color',
  descriptionMs: 'Tetapkan warna garis luar',
  category: 'visual',
  usesScale: 'colors',
  supportsArbitrary: true,
  values: [],
  examples: [
    { code: '<button visual="focus:outline-w:regular focus:outline:primary">Focus outline</button>', description: 'Focus outline' },
    { code: '<button visual="outline-w:regular outline:primary/50">50% opacity</button>', description: 'With opacity modifier' }
  ],
  preview: [
    {
      title: 'Outline',
      titleMs: 'Garis Luar',
      description: 'Outline does not affect layout',
      descriptionMs: 'Garis luar tidak mempengaruhi susun atur',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="outline:primary outline-w:regular bg:white dark:bg:neutral-800 rounded:small">outline:primary</button>
  <button space="p:small" visual="outline:danger outline-w:regular outline-style:dashed bg:white dark:bg:neutral-800 rounded:small">outline:danger</button>
</div>`,
      highlightValue: 'outline:primary'
    }
  ]
};

// ======================
// OUTLINE OFFSET
// ======================

export const outlineOffset = {
  name: 'outline-offset',
  property: 'visual',
  syntax: 'visual="outline-offset:[value]"',
  description: 'Set outline offset (gap between outline and element)',
  descriptionMs: 'Tetapkan offset garis luar (jarak antara garis luar dan elemen)',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  values: [
    { value: 'none', css: 'outline-offset: var(--s-none);', description: 'No offset (0px)', descriptionMs: 'Tiada offset (0px)' },
    { value: 'thin', css: 'outline-offset: var(--s-thin);', description: 'Thin offset (1px)', descriptionMs: 'Offset nipis (1px)' },
    { value: 'small', css: 'outline-offset: var(--s-small);', description: 'Small offset (4px)', descriptionMs: 'Offset kecil (4px)' },
    { value: 'medium', css: 'outline-offset: var(--s-medium);', description: 'Medium offset (16px)', descriptionMs: 'Offset sederhana (16px)' }
  ],
  examples: [
    { code: '<button visual="outline-w:regular outline:primary outline-offset:small">Offset outline</button>', description: 'Outline with offset' }
  ],
  preview: [
    {
      title: 'Outline Offset',
      titleMs: 'Offset Garis Luar',
      description: 'Offset creates space between outline and element',
      descriptionMs: 'Offset mewujudkan ruang antara garis luar dan elemen',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:none rounded:small">none</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:small rounded:small">small</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:medium rounded:small">medium</div>
</div>`,
      highlightValue: 'outline-offset:small'
    }
  ]
};

// ======================
// OUTLINE STYLE
// ======================

export const outlineStyle = {
  name: 'outline-style',
  property: 'visual',
  syntax: 'visual="outline-style:[value]"',
  description: 'Set outline style',
  descriptionMs: 'Tetapkan gaya garis luar',
  category: 'visual',
  values: [
    { value: 'solid', css: '--ss-outline-style: solid; outline-style: solid;', description: 'Solid outline', descriptionMs: 'Garis luar pepejal' },
    { value: 'dashed', css: '--ss-outline-style: dashed; outline-style: dashed;', description: 'Dashed outline', descriptionMs: 'Garis luar putus-putus' },
    { value: 'dotted', css: '--ss-outline-style: dotted; outline-style: dotted;', description: 'Dotted outline', descriptionMs: 'Garis luar bertitik' },
    { value: 'double', css: '--ss-outline-style: double; outline-style: double;', description: 'Double outline', descriptionMs: 'Garis luar berganda' },
    { value: 'none', css: '--ss-outline-style: none; outline-style: none;', description: 'No outline', descriptionMs: 'Tiada garis luar' }
  ],
  examples: [
    { code: '<button visual="outline-w:regular outline:primary outline-style:dashed">Dashed outline</button>', description: 'Dashed outline style' }
  ],
  preview: [
    {
      title: 'Outline Styles',
      titleMs: 'Gaya Garis Luar',
      description: 'Different outline style options',
      descriptionMs: 'Pilihan gaya garis luar berbeza',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:solid rounded:small">solid</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:dashed rounded:small">dashed</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:dotted rounded:small">dotted</div>
</div>`,
      highlightValue: 'outline-style:dashed'
    }
  ]
};

// ======================
// RING (Focus Ring)
// ======================

export const ring = {
  name: 'ring',
  property: 'visual',
  syntax: 'visual="ring:[size]"',
  engine: { keywords: { 'ring-inset': '--ring-inset: inset;' }, utilities: { 'ring-w': { template: '--ss-ring-width: {value};', scale: 'spacing', numeric: { unit: 'px' }, arbitrary: true } }, scale: 'spacing', valuesAreExamples: true, template: '--ss-ring-width: {value}; box-shadow: var(--ring-inset) 0 0 0 calc(var(--ss-ring-width) + var(--ss-ring-offset-width, 0px)) var(--ss-ring-color);', literals: { thin: '1px', regular: '2px', small: '4px', medium: '6px', big: '8px' }, numeric: { unit: 'px' }, enum: { none: 'box-shadow: 0 0 #0000;' } },
  description: 'Add focus ring around element using box-shadow',
  descriptionMs: 'Tambah cincin fokus pada elemen menggunakan box-shadow',
  category: 'visual',
  usesScale: 'ring',
  supportsArbitrary: true,
  values: [
    { value: 'none', css: 'box-shadow: 0 0 0 0 transparent;', description: 'No ring', descriptionMs: 'Tiada cincin' },
    { value: 'thin', css: 'box-shadow: var(--ring-inset) 0 0 0 1px var(--ss-ring-color);', description: 'Thin ring (1px)', descriptionMs: 'Cincin nipis (1px)' },
    { value: 'regular', css: 'box-shadow: var(--ring-inset) 0 0 0 2px var(--ss-ring-color);', description: 'Regular ring (2px)', descriptionMs: 'Cincin biasa (2px)' },
    { value: 'small', css: 'box-shadow: var(--ring-inset) 0 0 0 4px var(--ss-ring-color);', description: 'Small ring (4px)', descriptionMs: 'Cincin kecil (4px)' },
    { value: 'medium', css: 'box-shadow: var(--ring-inset) 0 0 0 6px var(--ss-ring-color);', description: 'Medium ring (6px)', descriptionMs: 'Cincin sederhana (6px)' },
    { value: 'big', css: 'box-shadow: var(--ring-inset) 0 0 0 8px var(--ss-ring-color);', description: 'Big ring (8px)', descriptionMs: 'Cincin besar (8px)' }
  ],
  examples: [
    { code: '<button visual="focus-visible:ring:small ring-color:primary">Focus me</button>', description: 'Focus ring on keyboard focus' },
    { code: '<input visual="focus:ring:regular ring-color:blue-500">', description: 'Input with focus ring' }
  ],
  preview: [
    {
      title: 'Focus Ring',
      titleMs: 'Cincin Fokus',
      description: 'Ring appears on keyboard focus (try Tab key)',
      descriptionMs: 'Cincin muncul pada fokus papan kekunci (cuba kekunci Tab)',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small p-x:medium" visual="bg:primary text:white rounded:small focus-visible:ring:small ring-color:blue-300">Tab to me</button>
  <button space="p:small p-x:medium" visual="bg:white dark:bg:neutral-800 border:neutral-300 border-w:thin rounded:small focus-visible:ring:small ring-color:primary">Or me</button>
</div>`,
      highlightValue: 'focus-visible:ring:small'
    }
  ]
};

export const ringColor = {
  name: 'ring-color',
  property: 'visual',
  syntax: 'visual="ring-color:[color]/[opacity]"',
  engine: { utilities: { 'ring-offset-color': { template: '--ss-ring-offset-color: {value};', scale: 'colors', color: true, arbitrary: true } } },
  description: 'Set ring color',
  descriptionMs: 'Tetapkan warna cincin',
  category: 'visual',
  usesScale: 'colors',
  supportsArbitrary: true,
  values: [
    { value: 'primary', css: '--ss-ring-color: var(--c-primary);', description: 'Primary ring color', descriptionMs: 'Warna cincin utama' },
    { value: 'blue-500', css: '--ss-ring-color: var(--c-blue-500);', description: 'Blue ring color', descriptionMs: 'Warna cincin biru' }
  ],
  examples: [
    { code: '<button visual="ring:small ring-color:primary">Colored ring</button>', description: 'Ring with custom color' },
    { code: '<button visual="ring:small ring-color:primary/50">50% opacity ring</button>', description: 'Ring with opacity modifier' }
  ],
  preview: [
    {
      title: 'Ring Color',
      titleMs: 'Warna Cincin',
      description: 'Set the color of the focus ring',
      descriptionMs: 'Tetapkan warna cincin fokus',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small p-x:medium" visual="ring:regular ring-color:primary bg:white dark:bg:neutral-800 rounded:small">primary</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-color:danger bg:white dark:bg:neutral-800 rounded:small">danger</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-color:success bg:white dark:bg:neutral-800 rounded:small">success</button>
</div>`,
      highlightValue: 'ring-color:primary'
    }
  ]
};

export const ringOffset = {
  name: 'ring-offset',
  property: 'visual',
  syntax: 'visual="ring-offset:[size]"',
  engine: { scale: 'spacing', numeric: { unit: 'px' } },
  description: 'Add gap between ring and element',
  descriptionMs: 'Tambah ruang antara cincin dan elemen',
  category: 'visual',
  supportsArbitrary: true,
  values: [
    { value: '0', css: '--ss-ring-offset-width: 0px;', description: 'No offset', descriptionMs: 'Tiada ruang' },
    { value: '2', css: '--ss-ring-offset-width: 2px;', description: '2px offset', descriptionMs: 'Ruang 2px' },
    { value: '4', css: '--ss-ring-offset-width: 4px;', description: '4px offset', descriptionMs: 'Ruang 4px' }
  ],
  examples: [
    { code: '<button visual="ring:small ring-offset:2 ring-color:primary">With offset</button>', description: 'Ring with offset' }
  ],
  preview: [
    {
      title: 'Ring Offset',
      titleMs: 'Offset Cincin',
      description: 'Add space between ring and element',
      descriptionMs: 'Tambah ruang antara cincin dan elemen',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small p-x:medium" visual="ring:regular ring-offset:0 ring-color:primary bg:white dark:bg:neutral-800 rounded:small">0</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-offset:2 ring-color:primary bg:white dark:bg:neutral-800 rounded:small">2px</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-offset:4 ring-color:primary bg:white dark:bg:neutral-800 rounded:small">4px</button>
</div>`,
      highlightValue: 'ring-offset:2'
    }
  ]
};

// Export all border definitions
export const borderDefinitions = {
  borderColor,
  borderWidth,
  borderStyle,
  outlineWidth,
  outlineColor,
  outlineOffset,
  outlineStyle,
  ring,
  ringColor,
  ringOffset
};

export default borderDefinitions;
