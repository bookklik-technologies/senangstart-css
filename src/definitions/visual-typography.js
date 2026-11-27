/**
 * SenangStart CSS - Typography Extended Definitions
 * Text formatting, decoration, and advanced typography utilities
 */

// ======================
// TEXT ALIGNMENT
// ======================

export const textAlignment = {
  name: 'text-alignment',
  property: 'visual',
  syntax: 'visual="text:[alignment]"',
  description: 'Set text alignment',
  descriptionMs: 'Tetapkan penjajaran teks',
  category: 'visual',
  values: [
    { value: 'left', css: 'text-align: left;', description: 'Left align', descriptionMs: 'Jajar kiri' },
    { value: 'center', css: 'text-align: center;', description: 'Center align', descriptionMs: 'Jajar tengah' },
    { value: 'right', css: 'text-align: right;', description: 'Right align', descriptionMs: 'Jajar kanan' },
    { value: 'justify', css: 'text-align: justify;', description: 'Justify', descriptionMs: 'Justify' }
  ],
  examples: [
    { code: '<p visual="text:center">Centered text</p>', description: 'Center text' }
  ],
  preview: [
    {
      title: 'Text Alignment',
      titleMs: 'Penjajaran Teks',
      description: 'Align text within container',
      descriptionMs: 'Jajarkan teks dalam bekas',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div visual="text:left bg:primary text:white rounded:small" space="p:small">left</div>
  <div visual="text:center bg:primary text:white rounded:small" space="p:small">center</div>
  <div visual="text:right bg:primary text:white rounded:small" space="p:small">right</div>
</div>`,
      highlightValue: 'text:center'
    }
  ]
};

// ======================
// TEXT TRANSFORM
// ======================

export const textTransform = {
  name: 'text-transform',
  property: 'visual',
  syntax: 'visual="[transform-value]"',
  description: 'Transform text case',
  descriptionMs: 'Ubah kes teks',
  category: 'visual',
  values: [
    { value: 'uppercase', css: 'text-transform: uppercase;', description: 'All uppercase', descriptionMs: 'Semua huruf besar' },
    { value: 'lowercase', css: 'text-transform: lowercase;', description: 'All lowercase', descriptionMs: 'Semua huruf kecil' },
    { value: 'capitalize', css: 'text-transform: capitalize;', description: 'Capitalize words', descriptionMs: 'Huruf besar awal perkataan' },
    { value: 'normal-case', css: 'text-transform: none;', description: 'Normal case', descriptionMs: 'Kes normal' }
  ],
  examples: [
    { code: '<span visual="uppercase">Uppercase text</span>', description: 'Uppercase' }
  ],
  preview: [
    {
      title: 'Text Transform',
      titleMs: 'Ubah Kes Teks',
      description: 'Change text case',
      descriptionMs: 'Ubah kes teks',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small uppercase">upper</span>
  <span space="p:small" visual="bg:primary text:white rounded:small lowercase">LOWER</span>
  <span space="p:small" visual="bg:primary text:white rounded:small capitalize">capitalize me</span>
</div>`,
      highlightValue: 'uppercase'
    }
  ]
};

// ======================
// TEXT DECORATION
// ======================

export const textDecoration = {
  name: 'text-decoration',
  property: 'visual',
  syntax: 'visual="[decoration-value]"',
  description: 'Set text decoration',
  descriptionMs: 'Tetapkan hiasan teks',
  category: 'visual',
  values: [
    { value: 'underline', css: 'text-decoration-line: underline;', description: 'Underline', descriptionMs: 'Garis bawah' },
    { value: 'overline', css: 'text-decoration-line: overline;', description: 'Overline', descriptionMs: 'Garis atas' },
    { value: 'line-through', css: 'text-decoration-line: line-through;', description: 'Strikethrough', descriptionMs: 'Garis potong' },
    { value: 'no-underline', css: 'text-decoration-line: none;', description: 'No decoration', descriptionMs: 'Tiada hiasan' }
  ],
  examples: [
    { code: '<a visual="no-underline">No underline link</a>', description: 'Remove underline' }
  ],
  preview: [
    {
      title: 'Text Decoration',
      titleMs: 'Hiasan Teks',
      description: 'Add lines to text',
      descriptionMs: 'Tambah garis pada teks',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small underline">underline</span>
  <span space="p:small" visual="bg:primary text:white rounded:small line-through">line-through</span>
  <span space="p:small" visual="bg:primary text:white rounded:small overline">overline</span>
</div>`,
      highlightValue: 'underline'
    }
  ]
};

// ======================
// TEXT OVERFLOW
// ======================

export const textOverflow = {
  name: 'text-overflow',
  property: 'visual',
  syntax: 'visual="[overflow-value]"',
  engine: { utilities: { content: { template: 'content: {value};', quote: true, passthrough: true, arbitrary: true } } },
  description: 'Handle text overflow',
  descriptionMs: 'Kendalikan limpahan teks',
  category: 'visual',
  values: [
    { value: 'truncate', css: 'overflow: hidden; text-overflow: ellipsis; white-space: nowrap;', description: 'Truncate with ellipsis', descriptionMs: 'Potong dengan elipsis' },
    { value: 'text-ellipsis', css: 'text-overflow: ellipsis;', description: 'Ellipsis overflow', descriptionMs: 'Limpahan elipsis' },
    { value: 'text-clip', css: 'text-overflow: clip;', description: 'Clip overflow', descriptionMs: 'Limpahan potong' }
  ],
  examples: [
    { code: '<div visual="truncate">Very long text that gets truncated...</div>', description: 'Truncate text' }
  ],
  preview: [
    {
      title: 'Text Overflow',
      titleMs: 'Limpahan Teks',
      description: 'Handle overflowing text',
      descriptionMs: 'Kendalikan teks yang melimpah',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small w:[150px]" visual="bg:primary text:white rounded:small truncate">This long text will be truncated with ellipsis</div>
  <div space="p:small w:[150px]" visual="bg:success text:white rounded:small text-clip">This long text will be clipped without ellipsis</div>
</div>`,
      highlightValue: 'truncate'
    }
  ]
};

// ======================
// TEXT WRAP
// ======================

export const textWrap = {
  name: 'text-wrap',
  property: 'visual',
  syntax: 'visual="[wrap-value]"',
  description: 'Control text wrapping',
  descriptionMs: 'Kawal pembalutan teks',
  category: 'visual',
  values: [
    { value: 'text-wrap', css: 'text-wrap: wrap;', description: 'Wrap text', descriptionMs: 'Balut teks' },
    { value: 'text-nowrap', css: 'text-wrap: nowrap;', description: 'No wrap', descriptionMs: 'Tiada balutan' },
    { value: 'text-balance', css: 'text-wrap: balance;', description: 'Balanced wrap', descriptionMs: 'Balutan seimbang' },
    { value: 'text-pretty', css: 'text-wrap: pretty;', description: 'Pretty wrap', descriptionMs: 'Balutan cantik' }
  ],
  examples: [
    { code: '<h1 visual="text-balance">Balanced heading</h1>', description: 'Balanced text' }
  ],
  preview: [
    {
      title: 'Text Wrap',
      titleMs: 'Pembalutan Teks',
      description: 'Control line wrapping',
      descriptionMs: 'Kawal pembalutan baris',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small w:[200px]" visual="bg:primary text:white rounded:small text-wrap">This text will wrap normally when needed</div>
  <div space="p:small w:[200px]" visual="bg:success text:white rounded:small text-nowrap">This text won't wrap at all</div>
  <div space="p:small w:[200px]" visual="bg:warning text:black rounded:small text-balance">This heading text is balanced</div>
</div>`,
      highlightValue: 'text-balance'
    }
  ]
};

// ======================
// WHITESPACE
// ======================

export const whitespace = {
  name: 'whitespace',
  property: 'visual',
  syntax: 'visual="whitespace:[value]"',
  description: 'Control whitespace handling',
  descriptionMs: 'Kawal pengendalian ruang putih',
  category: 'visual',
  values: [
    { value: 'normal', css: 'white-space: normal;', description: 'Normal whitespace', descriptionMs: 'Ruang putih normal' },
    { value: 'nowrap', css: 'white-space: nowrap;', description: 'No wrap', descriptionMs: 'Tiada balutan' },
    { value: 'pre', css: 'white-space: pre;', description: 'Preserve whitespace', descriptionMs: 'Kekalkan ruang putih' },
    { value: 'pre-line', css: 'white-space: pre-line;', description: 'Pre-line', descriptionMs: 'Pra-baris' },
    { value: 'pre-wrap', css: 'white-space: pre-wrap;', description: 'Pre-wrap', descriptionMs: 'Pra-balut' },
    { value: 'break-spaces', css: 'white-space: break-spaces;', description: 'Break spaces', descriptionMs: 'Pecah ruang' }
  ],
  examples: [
    { code: '<pre visual="whitespace:pre">Preserved whitespace</pre>', description: 'Preserve whitespace' }
  ],
  preview: [
    {
      title: 'Whitespace',
      titleMs: 'Ruang Putih',
      description: 'Control whitespace handling',
      descriptionMs: 'Kawal pengendalian ruang putih',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small whitespace:normal">Normal   spaces   collapse</div>
  <div space="p:small" visual="bg:success text:white rounded:small whitespace:nowrap">This text won't wrap to next line</div>
  <div space="p:small" visual="bg:warning text:black rounded:small whitespace:pre">Preserved   spaces   here</div>
</div>`,
      highlightValue: 'whitespace:pre'
    }
  ]
};

// ======================
// WORD BREAK
// ======================

export const wordBreak = {
  name: 'word-break',
  property: 'visual',
  syntax: 'visual="[break-value]"',
  description: 'Control word breaking',
  descriptionMs: 'Kawal pemecahan perkataan',
  category: 'visual',
  values: [
    { value: 'break-normal', css: 'overflow-wrap: normal; word-break: normal;', description: 'Normal break', descriptionMs: 'Pemecahan normal' },
    { value: 'break-words', css: 'overflow-wrap: break-word;', description: 'Break words', descriptionMs: 'Pecah perkataan' },
    { value: 'break-all', css: 'word-break: break-all;', description: 'Break all', descriptionMs: 'Pecah semua' },
    { value: 'break-keep', css: 'word-break: keep-all;', description: 'Keep all', descriptionMs: 'Kekalkan semua' }
  ],
  examples: [
    { code: '<div visual="break-words">Long words break properly</div>', description: 'Break long words' }
  ],
  preview: [
    {
      title: 'Word Break',
      titleMs: 'Pemecahan Perkataan',
      description: 'Control word breaking',
      descriptionMs: 'Kawal pemecahan perkataan',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small w:[120px]" visual="bg:primary text:white rounded:small break-normal">Supercalifragilisticexpialidocious</div>
  <div space="p:small w:[120px]" visual="bg:success text:white rounded:small break-words">Supercalifragilisticexpialidocious</div>
  <div space="p:small w:[120px]" visual="bg:warning text:black rounded:small break-all">Supercalifragilisticexpialidocious</div>
</div>`,
      highlightValue: 'break-words'
    }
  ]
};

// ======================
// HYPHENS
// ======================

export const hyphens = {
  name: 'hyphens',
  property: 'visual',
  syntax: 'visual="hyphens:[value]"',
  description: 'Control hyphenation',
  descriptionMs: 'Kawal tanda sempang',
  category: 'visual',
  values: [
    { value: 'none', css: 'hyphens: none;', description: 'No hyphens', descriptionMs: 'Tiada sempang' },
    { value: 'manual', css: 'hyphens: manual;', description: 'Manual hyphens', descriptionMs: 'Sempang manual' },
    { value: 'auto', css: 'hyphens: auto;', description: 'Auto hyphens', descriptionMs: 'Sempang automatik' }
  ],
  examples: [
    { code: '<p visual="hyphens:auto">Automatic hyphenation</p>', description: 'Auto hyphens' }
  ],
  preview: [
    {
      title: 'Hyphens',
      titleMs: 'Sempang',
      description: 'Control automatic hyphenation',
      descriptionMs: 'Kawal sempang automatik',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small hyphens:none">none</div>
  <div space="p:small" visual="bg:primary text:white rounded:small hyphens:manual">manual</div>
  <div space="p:small" visual="bg:primary text:white rounded:small hyphens:auto">auto</div>
</div>`,
      highlightValue: 'hyphens:auto'
    }
  ]
};

// ======================
// TEXT INDENT
// ======================

export const textIndent = {
  name: 'text-indent',
  property: 'visual',
  syntax: 'visual="indent:[value]"',
  description: 'Set text indentation',
  descriptionMs: 'Tetapkan inden teks',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  dynamic: true,
  values: [
    { value: '0', css: 'text-indent: 0;', description: 'No indent', descriptionMs: 'Tiada inden' }
  ],
  examples: [
    { code: '<p visual="indent:medium">Indented paragraph</p>', description: 'Indented text' }
  ],
  preview: [
    {
      title: 'Text Indent',
      titleMs: 'Inden Teks',
      description: 'Indent first line of text',
      descriptionMs: 'Inden baris pertama teks',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="p:small" visual="bg:primary text:white rounded:small indent:0">No indent on this text paragraph.</p>
  <p space="p:small" visual="bg:success text:white rounded:small indent:medium">Medium indent on this first line of the paragraph.</p>
  <p space="p:small" visual="bg:warning text:black rounded:small indent:big">Bigger indent on this first line of the paragraph.</p>
</div>`,
      highlightValue: 'indent:medium'
    }
  ]
};

// ======================
// VERTICAL ALIGN
// ======================

export const verticalAlign = {
  name: 'vertical-align',
  property: 'visual',
  syntax: 'visual="align:[value]"',
  description: 'Set vertical alignment',
  descriptionMs: 'Tetapkan penjajaran menegak',
  category: 'visual',
  values: [
    { value: 'baseline', css: 'vertical-align: baseline;', description: 'Baseline', descriptionMs: 'Garis asas' },
    { value: 'top', css: 'vertical-align: top;', description: 'Top', descriptionMs: 'Atas' },
    { value: 'middle', css: 'vertical-align: middle;', description: 'Middle', descriptionMs: 'Tengah' },
    { value: 'bottom', css: 'vertical-align: bottom;', description: 'Bottom', descriptionMs: 'Bawah' },
    { value: 'text-top', css: 'vertical-align: text-top;', description: 'Text top', descriptionMs: 'Atas teks' },
    { value: 'text-bottom', css: 'vertical-align: text-bottom;', description: 'Text bottom', descriptionMs: 'Bawah teks' },
    { value: 'sub', css: 'vertical-align: sub;', description: 'Subscript', descriptionMs: 'Subskrip' },
    { value: 'super', css: 'vertical-align: super;', description: 'Superscript', descriptionMs: 'Superskrip' }
  ],
  examples: [
    { code: '<img visual="align:middle">Vertically centered</img>', description: 'Middle alignment' }
  ],
  preview: [
    {
      title: 'Vertical Align',
      titleMs: 'Penjajaran Menegak',
      description: 'Align inline elements',
      descriptionMs: 'Jajarkan elemen sebaris',
      html: `<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small align:top">top</span>
  <span space="p:small" visual="bg:success text:white rounded:small align:middle">middle</span>
  <span space="p:small" visual="bg:warning text:black rounded:small align:bottom">bottom</span>
  <span visual="text-size:huge text:neutral-500">Big</span>
</div>`,
      highlightValue: 'align:middle'
    }
  ]
};

// ======================
// FONT STYLE
// ======================

export const fontStyle = {
  name: 'font-style',
  property: 'visual',
  syntax: 'visual="[style-value]"',
  description: 'Set font style',
  descriptionMs: 'Tetapkan gaya fon',
  category: 'visual',
  values: [
    { value: 'italic', css: 'font-style: italic;', description: 'Italic text', descriptionMs: 'Teks italic' },
    { value: 'not-italic', css: 'font-style: normal;', description: 'Normal style', descriptionMs: 'Gaya normal' }
  ],
  examples: [
    { code: '<em visual="not-italic">Normal style emphasis</em>', description: 'Remove italic' }
  ],
  preview: [
    {
      title: 'Font Style',
      titleMs: 'Gaya Fon',
      description: 'Italic or normal text',
      descriptionMs: 'Teks italic atau normal',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small italic">italic</span>
  <span space="p:small" visual="bg:success text:white rounded:small not-italic">not-italic</span>
</div>`,
      highlightValue: 'italic'
    }
  ]
};

// ======================
// FONT SMOOTHING
// ======================

export const fontSmoothing = {
  name: 'font-smoothing',
  property: 'visual',
  syntax: 'visual="[smoothing-value]"',
  description: 'Control font smoothing',
  descriptionMs: 'Kawal penghalusan fon',
  category: 'visual',
  values: [
    { value: 'antialiased', css: '-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;', description: 'Antialiased', descriptionMs: 'Antialias' },
    { value: 'subpixel-antialiased', css: '-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto;', description: 'Subpixel antialiased', descriptionMs: 'Subpixel antialias' }
  ],
  examples: [
    { code: '<body visual="antialiased">Smooth fonts</body>', description: 'Antialiased text' }
  ],
  preview: [
    {
      title: 'Font Smoothing',
      titleMs: 'Penghalusan Fon',
      description: 'Control text rendering',
      descriptionMs: 'Kawal persembahan teks',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small antialiased">antialiased</div>
  <div space="p:small" visual="bg:success text:white rounded:small subpixel-antialiased">subpixel</div>
</div>`,
      highlightValue: 'antialiased'
    }
  ]
};

// ======================
// LINE CLAMP
// ======================

export const lineClamp = {
  name: 'line-clamp',
  property: 'visual',
  syntax: 'visual="line-clamp:[value]"',
  description: 'Limit text to specific lines',
  descriptionMs: 'Hadkan teks kepada bilangan baris tertentu',
  category: 'visual',
  supportsArbitrary: true,
  dynamic: true,
  values: [
    { value: '1', css: 'overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1;', description: 'Single line', descriptionMs: 'Satu baris' },
    { value: '2', css: 'overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2;', description: 'Two lines', descriptionMs: 'Dua baris' },
    { value: '3', css: 'overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3;', description: 'Three lines', descriptionMs: 'Tiga baris' },
    { value: 'none', css: 'overflow: visible; display: block; -webkit-box-orient: horizontal; -webkit-line-clamp: none;', description: 'No clamp', descriptionMs: 'Tiada had' }
  ],
  examples: [
    { code: '<p visual="line-clamp:3">Text limited to 3 lines...</p>', description: 'Clamp to 3 lines' }
  ],
  preview: [
    {
      title: "Line Clamp",
      titleMs: "Had Baris",
      description: "Truncate text after a fixed number of lines",
      descriptionMs: "Potong teks selepas bilangan baris tertentu",
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small w:[220px]" visual="bg:primary text:white rounded:small">
    <p space="m:none" visual="line-clamp:1">line-clamp:1 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
  <div space="p:small w:[220px]" visual="bg:success text:white rounded:small">
    <p space="m:none" visual="line-clamp:2">line-clamp:2 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
  <div space="p:small w:[220px]" visual="bg:warning text:black rounded:small">
    <p space="m:none" visual="line-clamp:3">line-clamp:3 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
</div>`,
      highlightValue: "line-clamp:2"
    }
  ]
};

// ======================
// LIST STYLE
// ======================

export const listStyle = {
  name: 'list-style',
  property: 'visual',
  syntax: 'visual="list:[value]"',
  description: 'Set list style',
  descriptionMs: 'Tetapkan gaya senarai',
  category: 'visual',
  values: [
    { value: 'none', css: 'list-style-type: none;', description: 'No bullets', descriptionMs: 'Tiada bullet' },
    { value: 'disc', css: 'list-style-type: disc;', description: 'Disc bullets', descriptionMs: 'Bullet bulat' },
    { value: 'decimal', css: 'list-style-type: decimal;', description: 'Numbers', descriptionMs: 'Nombor' },
    { value: 'square', css: 'list-style-type: square;', description: 'Square bullets', descriptionMs: 'Bullet segi empat' },
    { value: 'inside', css: 'list-style-position: inside;', description: 'Inside position', descriptionMs: 'Kedudukan dalam' },
    { value: 'outside', css: 'list-style-position: outside;', description: 'Outside position', descriptionMs: 'Kedudukan luar' }
  ],
  examples: [
    { code: '<ul visual="list:none">No bullets</ul>', description: 'Remove bullets' }
  ],
  preview: [
    {
      title: 'List Style',
      titleMs: 'Gaya Senarai',
      description: 'Control list markers',
      descriptionMs: 'Kawal penanda senarai',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <ul space="p:small" visual="bg:primary text:white rounded:small list:none"><li>none</li><li>no bullets</li></ul>
  <ul space="p:small" visual="bg:success text:white rounded:small list:disc"><li>disc</li><li>bullet</li></ul>
  <ol space="p:small" visual="bg:warning text:black rounded:small list:decimal"><li>decimal</li><li>numbers</li></ol>
</div>`,
      highlightValue: 'list:disc'
    }
  ]
};

// ======================
// TEXT SHADOW
// ======================

export const textShadow = {
  name: 'text-shadow',
  property: 'visual',
  syntax: 'visual="text-shadow:[value]"',
  engine: { enum: { medium: 'text-shadow: 0 2px 4px rgba(0,0,0,0.15);', big: 'text-shadow: 0 4px 8px rgba(0,0,0,0.2);' } },
  description: 'Add text shadow',
  descriptionMs: 'Tambah bayang teks',
  category: 'visual',
  supportsArbitrary: true,
  values: [
    { value: 'none', css: 'text-shadow: none;', description: 'No shadow', descriptionMs: 'Tiada bayang' },
    { value: 'small', css: 'text-shadow: 0 1px 2px rgba(0,0,0,0.1);', description: 'Small shadow', descriptionMs: 'Bayang kecil' },
    { value: 'medium', css: 'text-shadow: 0 2px 4px rgba(0,0,0,0.1);', description: 'Medium shadow', descriptionMs: 'Bayang sederhana' },
    { value: 'big', css: 'text-shadow: 0 4px 8px rgba(0,0,0,0.1);', description: 'Large shadow', descriptionMs: 'Bayang besar' }
  ],
  examples: [
    { code: '<h1 visual="text-shadow:medium">Shadowed heading</h1>', description: 'Text shadow' }
  ],
  preview: [
    {
      title: 'Text Shadow',
      titleMs: 'Bayang Teks',
      description: 'Add shadow to text',
      descriptionMs: 'Tambah bayang pada teks',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small text-shadow:none text-size:big">none</div>
  <div space="p:small" visual="bg:success text:white rounded:small text-shadow:small text-size:big">small</div>
  <div space="p:small" visual="bg:warning text:black rounded:small text-shadow:medium text-size:big">medium</div>
  <div space="p:small" visual="bg:danger text:white rounded:small text-shadow:big text-size:big">big</div>
</div>`,
      highlightValue: 'text-shadow:medium'
    }
  ]
};

// ======================
// FONT VARIANT NUMERIC
// ======================

export const fontVariantNumeric = {
  name: 'font-variant-numeric',
  property: 'visual',
  syntax: 'visual="[variant-value]"',
  description: 'Control numeric font variants',
  descriptionMs: 'Kawal varian nombor fon',
  category: 'visual',
  values: [
    { value: 'normal-nums', css: 'font-variant-numeric: normal;', description: 'Normal numbers', descriptionMs: 'Nombor biasa' },
    { value: 'ordinal', css: 'font-variant-numeric: ordinal;', description: 'Ordinal markers', descriptionMs: 'Penanda ordinal' },
    { value: 'slashed-zero', css: 'font-variant-numeric: slashed-zero;', description: 'Slashed zero', descriptionMs: 'Sifar bergaris' },
    { value: 'lining-nums', css: 'font-variant-numeric: lining-nums;', description: 'Lining numbers', descriptionMs: 'Nombor garis' },
    { value: 'oldstyle-nums', css: 'font-variant-numeric: oldstyle-nums;', description: 'Oldstyle numbers', descriptionMs: 'Nombor gaya lama' },
    { value: 'proportional-nums', css: 'font-variant-numeric: proportional-nums;', description: 'Proportional numbers', descriptionMs: 'Nombor proporsional' },
    { value: 'tabular-nums', css: 'font-variant-numeric: tabular-nums;', description: 'Tabular numbers', descriptionMs: 'Nombor tabular' }
  ],
  examples: [
    { code: '<span visual="tabular-nums">123,456.00</span>', description: 'Tabular numbers' }
  ],
  preview: [
    {
      title: 'Font Variant Numeric',
      titleMs: 'Varian Nombor Fon',
      description: 'Control number display',
      descriptionMs: 'Kawal paparan nombor',
      html: `<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small tabular-nums text-size:big">123,456.00</div>
  <div space="p:small" visual="bg:success text:white rounded:small slashed-zero text-size:big">0123</div>
  <div space="p:small" visual="bg:warning text:black rounded:small ordinal text-size:big">1st 2nd 3rd</div>
</div>`,
      highlightValue: 'tabular-nums'
    }
  ]
};

// ======================
// TEXT DECORATION COLOR
// ======================

export const textDecorationColor = {
  name: 'text-decoration-color',
  property: 'visual',
  syntax: 'visual="decoration:[color]/[opacity]"',
  engine: { template: 'text-decoration-color: {value};' },
  description: 'Set text decoration color',
  descriptionMs: 'Tetapkan warna hiasan teks',
  category: 'visual',
  usesScale: 'colors',
  supportsArbitrary: true,
  values: [],
  examples: [
    { code: '<span visual="underline decoration:primary">Colored underline</span>', description: 'Decoration color' },
    { code: '<span visual="underline decoration:[#FF5733]">Custom color</span>', description: 'Arbitrary color' },
    { code: '<span visual="underline decoration:primary/50">50% opacity underline</span>', description: 'With opacity modifier' }
  ],
  preview: [
    {
      title: 'Decoration Color',
      titleMs: 'Warna Hiasan',
      description: 'Set text underline/overline color',
      descriptionMs: 'Tetapkan warna garis bawah/atas teks',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="underline decoration:primary text-size:big">primary underline</span>
  <span visual="line-through decoration:danger text-size:big">danger strikethrough</span>
  <span visual="underline decoration:success text-size:big">success underline</span>
</div>`,
      highlightValue: 'decoration:primary'
    }
  ]
};

export const textDecorationThickness = {
  name: 'text-decoration-thickness',
  property: 'visual',
  syntax: 'visual="decoration-thickness:[value]"',
  engine: { numeric: { unit: 'px' }, utilities: { 'underline-offset': { template: 'text-underline-offset: {value};', numeric: { unit: 'px' }, literals: { auto: 'auto' }, arbitrary: true } } },
  description: 'Set text decoration thickness',
  descriptionMs: 'Tetapkan ketebalan hiasan teks',
  category: 'visual',
  supportsArbitrary: true,
  values: [
    { value: 'auto', css: 'text-decoration-thickness: auto;', description: 'Auto thickness', descriptionMs: 'Ketebalan automatik' },
    { value: 'from-font', css: 'text-decoration-thickness: from-font;', description: 'Use font-specified thickness', descriptionMs: 'Gunakan ketebalan yang ditetapkan fon' }
  ],
  examples: [
    { code: '<span visual="underline decoration-thickness:[3px]">3px underline</span>', description: 'Custom thickness' },
    { code: '<span visual="underline decoration-thickness:from-font">Font thickness</span>', description: 'From font' }
  ],
  preview: [
    {
      title: 'Decoration Thickness',
      titleMs: 'Ketebalan Hiasan',
      description: 'Control underline/overline thickness',
      descriptionMs: 'Kawal ketebalan garis bawah/atas',
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="underline decoration-thickness:auto text-size:big">auto</span>
  <span visual="underline decoration-thickness:[3px] text-size:big">3px</span>
  <span visual="underline decoration-thickness:[5px] text-size:big">5px</span>
</div>`,
      highlightValue: 'decoration-thickness:[3px]'
    }
  ]
};

// Export all typography definitions
export const typographyDefinitions = {
  textAlignment,
  textTransform,
  textDecoration,
  textDecorationColor,
  textDecorationThickness,
  textOverflow,
  textWrap,
  whitespace,
  wordBreak,
  hyphens,
  textIndent,
  verticalAlign,
  fontStyle,
  fontSmoothing,
  lineClamp,
  listStyle,
  textShadow,
  fontVariantNumeric
};

export default typographyDefinitions;
