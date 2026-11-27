/**
 * SenangStart CSS - Interactivity Utility Definitions
 * Scroll, resize, touch, and other interactive utilities
 */

// ======================
// SCROLL BEHAVIOR
// ======================

export const scrollBehavior = {
  name: 'scroll-behavior',
  property: 'visual',
  syntax: 'visual="scroll-behavior:[value]"',
  engine: { aliases: ['scroll'] },
  description: 'Set scroll behavior',
  descriptionMs: 'Tetapkan kelakuan skrol',
  category: 'visual',
  values: [
    { value: 'auto', css: 'scroll-behavior: auto;', description: 'Instant scroll', descriptionMs: 'Skrol serta-merta' },
    { value: 'smooth', css: 'scroll-behavior: smooth;', description: 'Smooth scroll', descriptionMs: 'Skrol lancar' }
  ],
  examples: [
    { code: '<html visual="scroll-behavior:smooth">Smooth scrolling</html>', description: 'Smooth scroll' }
  ],
  preview: [
    {
      title: "Scroll Behavior",
      titleMs: "Tingkah Laku Tatal",
      description: "Click a link to compare an instant jump with smooth scrolling",
      descriptionMs: "Klik pautan untuk membandingkan lompatan serta-merta dengan tatal lancar",
      html: `<div layout="grid grid-cols:2" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="overflow:auto" space="h:[120px] p:small" visual="scroll-behavior:auto bg:white dark:bg:neutral-800 rounded:small">
    <a href="#auto-end" visual="text:primary">scroll-behavior:auto — jump to the end ↓</a>
    <p space="h:[240px] m:none"></p>
    <p id="auto-end" space="m:none" visual="font:bold">End</p>
  </div>
  <div layout="overflow:auto" space="h:[120px] p:small" visual="scroll-behavior:smooth bg:white dark:bg:neutral-800 rounded:small">
    <a href="#smooth-end" visual="text:primary">scroll-behavior:smooth — jump to the end ↓</a>
    <p space="h:[240px] m:none"></p>
    <p id="smooth-end" space="m:none" visual="font:bold">End</p>
  </div>
</div>`,
      highlightValue: "scroll-behavior:smooth"
    }
  ]
};

// ======================
// SCROLL MARGIN
// ======================

export const scrollMargin = {
  name: 'scroll-margin',
  property: 'visual',
  syntax: 'visual="scroll-m:[value]"',
  engine: { utilities: { 'scroll-m-x': { template: 'scroll-margin-left: {value}; scroll-margin-right: {value};' }, 'scroll-m-y': { template: 'scroll-margin-top: {value}; scroll-margin-bottom: {value};' } } },
  description: 'Set scroll margin for snap',
  descriptionMs: 'Tetapkan margin skrol untuk snap',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  dynamic: true,
  values: [
    { value: 'scroll-m', css: 'scroll-margin: var(--s-{value});', description: 'All sides', descriptionMs: 'Semua sisi' },
    { value: 'scroll-m-t', css: 'scroll-margin-top: var(--s-{value});', description: 'Top margin', descriptionMs: 'Margin atas' },
    { value: 'scroll-m-r', css: 'scroll-margin-right: var(--s-{value});', description: 'Right margin', descriptionMs: 'Margin kanan' },
    { value: 'scroll-m-b', css: 'scroll-margin-bottom: var(--s-{value});', description: 'Bottom margin', descriptionMs: 'Margin bawah' },
    { value: 'scroll-m-l', css: 'scroll-margin-left: var(--s-{value});', description: 'Left margin', descriptionMs: 'Margin kiri' }
  ],
  examples: [
    { code: '<div visual="scroll-m:medium">Scroll margin</div>', description: 'Scroll margin' }
  ],
  preview: [
    {
      title: "Scroll Margin",
      titleMs: "Margin Tatal",
      description: "Each slide reserves extra space when it snaps",
      descriptionMs: "Setiap slaid menyimpan ruang tambahan apabila melekat",
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">scroll-m:big — snapped slides start 48px in</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:danger text:white rounded:small">4</div>
  </div>
</div>`,
      highlightValue: "scroll-m:big"
    }
  ]
};

// ======================
// SCROLL PADDING
// ======================

export const scrollPadding = {
  name: 'scroll-padding',
  property: 'visual',
  syntax: 'visual="scroll-p:[value]"',
  engine: { utilities: { 'scroll-p-x': { template: 'scroll-padding-left: {value}; scroll-padding-right: {value};' }, 'scroll-p-y': { template: 'scroll-padding-top: {value}; scroll-padding-bottom: {value};' } } },
  description: 'Set scroll padding for snap',
  descriptionMs: 'Tetapkan padding skrol untuk snap',
  category: 'visual',
  usesScale: 'spacing',
  supportsArbitrary: true,
  dynamic: true,
  values: [
    { value: 'scroll-p', css: 'scroll-padding: var(--s-{value});', description: 'All sides', descriptionMs: 'Semua sisi' },
    { value: 'scroll-p-t', css: 'scroll-padding-top: var(--s-{value});', description: 'Top padding', descriptionMs: 'Padding atas' },
    { value: 'scroll-p-r', css: 'scroll-padding-right: var(--s-{value});', description: 'Right padding', descriptionMs: 'Padding kanan' },
    { value: 'scroll-p-b', css: 'scroll-padding-bottom: var(--s-{value});', description: 'Bottom padding', descriptionMs: 'Padding bawah' },
    { value: 'scroll-p-l', css: 'scroll-padding-left: var(--s-{value});', description: 'Left padding', descriptionMs: 'Padding kiri' }
  ],
  examples: [
    { code: '<div visual="scroll-p:big">Scroll padding</div>', description: 'Scroll padding' }
  ],
  preview: [
    {
      title: "Scroll Padding",
      titleMs: "Padding Tatal",
      description: "Snapped slides keep a gap from the track edge",
      descriptionMs: "Slaid yang melekat mengekalkan jarak dari tepi trek",
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">scroll-p:big — snapped slides start 48px in</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x scroll-p:big bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:danger text:white rounded:small">4</div>
  </div>
</div>`,
      highlightValue: "scroll-p:big"
    }
  ]
};

// ======================
// SCROLL SNAP ALIGN
// ======================

export const scrollSnapAlign = {
  name: 'scroll-snap-align',
  property: 'visual',
  syntax: 'visual="snap-align:[value]"',
  description: 'Set scroll snap alignment',
  descriptionMs: 'Tetapkan penjajaran snap skrol',
  category: 'visual',
  values: [
    { value: 'start', css: 'scroll-snap-align: start;', description: 'Snap to start', descriptionMs: 'Snap ke permulaan' },
    { value: 'end', css: 'scroll-snap-align: end;', description: 'Snap to end', descriptionMs: 'Snap ke hujung' },
    { value: 'center', css: 'scroll-snap-align: center;', description: 'Snap to center', descriptionMs: 'Snap ke tengah' },
    { value: 'none', css: 'scroll-snap-align: none;', description: 'No snap', descriptionMs: 'Tiada snap' }
  ],
  examples: [
    { code: '<div visual="snap-align:start">Snap to start</div>', description: 'Start alignment' }
  ],
  preview: [
    {
      title: "Scroll Snap Align",
      titleMs: "Jajaran Snap Tatal",
      description: "Slides come to rest centred in the track",
      descriptionMs: "Slaid berhenti di tengah trek",
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">snap-align:center — scroll sideways</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:danger text:white rounded:small">4</div>
  </div>
</div>`,
      highlightValue: "snap-align:center"
    }
  ]
};

// ======================
// SCROLL SNAP STOP
// ======================

export const scrollSnapStop = {
  name: 'scroll-snap-stop',
  property: 'visual',
  syntax: 'visual="snap-stop:[value]"',
  description: 'Control scroll snap stop behavior',
  descriptionMs: 'Kawal kelakuan hentian snap skrol',
  category: 'visual',
  values: [
    { value: 'normal', css: 'scroll-snap-stop: normal;', description: 'Normal stop', descriptionMs: 'Hentian biasa' },
    { value: 'always', css: 'scroll-snap-stop: always;', description: 'Always stop', descriptionMs: 'Sentiasa berhenti' }
  ],
  examples: [
    { code: '<div visual="snap-stop:always">Always stop here</div>', description: 'Force stop' }
  ],
  preview: [
    {
      title: "Scroll Snap Stop",
      titleMs: "Henti Snap Tatal",
      description: "A fast swipe still stops at every slide",
      descriptionMs: "Leretan pantas tetap berhenti pada setiap slaid",
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">snap-stop:always — swipe quickly</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:danger text:white rounded:small">4</div>
  </div>
</div>`,
      highlightValue: "snap-stop:always"
    }
  ]
};

// ======================
// SCROLL SNAP TYPE
// ======================

export const scrollSnapType = {
  name: 'scroll-snap-type',
  property: 'visual',
  syntax: 'visual="snap-type:[value]"',
  engine: { aliases: ['snap'], enum: { 'both-proximity': 'scroll-snap-type: both proximity;' } },
  description: 'Set scroll snap type',
  descriptionMs: 'Tetapkan jenis snap skrol',
  category: 'visual',
  values: [
    { value: 'none', css: 'scroll-snap-type: none;', description: 'No snapping', descriptionMs: 'Tiada snapping' },
    { value: 'x', css: 'scroll-snap-type: x mandatory;', description: 'Horizontal snap', descriptionMs: 'Snap mendatar' },
    { value: 'y', css: 'scroll-snap-type: y mandatory;', description: 'Vertical snap', descriptionMs: 'Snap menegak' },
    { value: 'both', css: 'scroll-snap-type: both mandatory;', description: 'Both axes', descriptionMs: 'Kedua-dua paksi' },
    { value: 'x-proximity', css: 'scroll-snap-type: x proximity;', description: 'Horizontal proximity', descriptionMs: 'Kedekatan mendatar' },
    { value: 'y-proximity', css: 'scroll-snap-type: y proximity;', description: 'Vertical proximity', descriptionMs: 'Kedekatan menegak' }
  ],
  examples: [
    { code: '<div visual="snap-type:x">Horizontal snap container</div>', description: 'Horizontal snap' }
  ],
  preview: [
    {
      title: "Scroll Snap Type",
      titleMs: "Jenis Snap Tatal",
      description: "Scroll horizontally: the track snaps to each slide",
      descriptionMs: "Tatal secara mendatar: trek melekat pada setiap slaid",
      html: `<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">snap-type:x + snap-align:start — scroll sideways</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:danger text:white rounded:small">4</div>
  </div>
</div>`,
      highlightValue: "snap-type:x"
    }
  ]
};

// ======================
// TOUCH ACTION
// ======================

export const touchAction = {
  name: 'touch-action',
  property: 'visual',
  syntax: 'visual="touch:[value]"',
  description: 'Control touch interactions',
  descriptionMs: 'Kawal interaksi sentuh',
  category: 'visual',
  values: [
    { value: 'auto', css: 'touch-action: auto;', description: 'Default touch', descriptionMs: 'Sentuh lalai' },
    { value: 'none', css: 'touch-action: none;', description: 'Disable touch', descriptionMs: 'Lumpuhkan sentuh' },
    { value: 'pan-x', css: 'touch-action: pan-x;', description: 'Pan horizontally', descriptionMs: 'Pan mendatar' },
    { value: 'pan-y', css: 'touch-action: pan-y;', description: 'Pan vertically', descriptionMs: 'Pan menegak' },
    { value: 'pan-left', css: 'touch-action: pan-left;', description: 'Pan left', descriptionMs: 'Pan kiri' },
    { value: 'pan-right', css: 'touch-action: pan-right;', description: 'Pan right', descriptionMs: 'Pan kanan' },
    { value: 'pinch-zoom', css: 'touch-action: pinch-zoom;', description: 'Pinch to zoom', descriptionMs: 'Cubit untuk zum' },
    { value: 'manipulation', css: 'touch-action: manipulation;', description: 'Pan and pinch only', descriptionMs: 'Pan dan cubit sahaja' }
  ],
  examples: [
    { code: '<div visual="touch:manipulation">Touch optimized</div>', description: 'Optimized touch' }
  ],
  preview: [
    {
      title: "Touch Action",
      titleMs: "Tindakan Sentuh",
      description: "Use a touch screen to try panning in each box",
      descriptionMs: "Gunakan skrin sentuh untuk mencuba menatal dalam setiap kotak",
      html: `<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:auto bg:primary text:white rounded:small">touch:auto</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:pan-x bg:primary text:white rounded:small">touch:pan-x</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:pan-y bg:primary text:white rounded:small">touch:pan-y</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:none bg:primary text:white rounded:small">touch:none</div>
</div>`,
      highlightValue: "touch:pan-x"
    }
  ]
};

// ======================
// RESIZE
// ======================

export const resize = {
  name: 'resize',
  property: 'visual',
  syntax: 'visual="resize:[value]"',
  description: 'Control element resizing',
  descriptionMs: 'Kawal saiz semula elemen',
  category: 'visual',
  values: [
    { value: 'none', css: 'resize: none;', description: 'No resize', descriptionMs: 'Tiada saiz semula' },
    { value: 'both', css: 'resize: both;', description: 'Resize both', descriptionMs: 'Saiz semula kedua-dua' },
    { value: 'x', css: 'resize: horizontal;', description: 'Resize horizontal', descriptionMs: 'Saiz semula mendatar' },
    { value: 'y', css: 'resize: vertical;', description: 'Resize vertical', descriptionMs: 'Saiz semula menegak' }
  ],
  examples: [
    { code: '<textarea visual="resize:y">Vertical resize only</textarea>', description: 'Vertical resize' }
  ],
  preview: [
    {
      title: "Resize",
      titleMs: "Ubah Saiz",
      description: "Drag the handle in the corner of each field",
      descriptionMs: "Seret pemegang di sudut setiap medan",
      html: `<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:none border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:none</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:x border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:x</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:y border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:y</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:both border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:both</figcaption>
  </figure>
</div>`,
      highlightValue: "resize:both"
    }
  ]
};

// ======================
// WILL CHANGE
// ======================

export const willChange = {
  name: 'will-change',
  property: 'visual',
  syntax: 'visual="will-change:[value]"',
  description: 'Hint browser about upcoming changes',
  descriptionMs: 'Beri petunjuk kepada pelayar tentang perubahan akan datang',
  category: 'visual',
  values: [
    { value: 'auto', css: 'will-change: auto;', description: 'Auto optimization', descriptionMs: 'Pengoptimuman automatik' },
    { value: 'scroll', css: 'will-change: scroll-position;', description: 'Scroll changes', descriptionMs: 'Perubahan skrol' },
    { value: 'contents', css: 'will-change: contents;', description: 'Content changes', descriptionMs: 'Perubahan kandungan' },
    { value: 'transform', css: 'will-change: transform;', description: 'Transform changes', descriptionMs: 'Perubahan transform' },
    { value: 'opacity', css: 'will-change: opacity;', description: 'Opacity changes', descriptionMs: 'Perubahan kelegapan' }
  ],
  examples: [
    { code: '<div visual="will-change:transform">Optimized for animation</div>', description: 'Transform optimization' }
  ],
  preview: [
    {
      title: "Will Change",
      titleMs: "Akan Berubah",
      description: "Hint upcoming changes; hover to animate",
      descriptionMs: "Beri petunjuk tentang perubahan akan datang; hover untuk animasi",
      html: `<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="will-change:transform transition:all duration:slow hover:scale:110 bg:primary text:white rounded:small">will-change:transform</div>
  <div space="p:small" visual="will-change:opacity transition:all duration:slow hover:opacity:50 bg:primary text:white rounded:small">will-change:opacity</div>
</div>`,
      highlightValue: "will-change:transform"
    }
  ]
};

// ======================
// COLOR SCHEME
// ======================

export const colorScheme = {
  name: 'color-scheme',
  property: 'visual',
  syntax: 'visual="color-scheme:[value]"',
  description: 'Set preferred color scheme',
  descriptionMs: 'Tetapkan skema warna pilihan',
  category: 'visual',
  values: [
    { value: 'light', css: 'color-scheme: light;', description: 'Light mode', descriptionMs: 'Mod cerah' },
    { value: 'dark', css: 'color-scheme: dark;', description: 'Dark mode', descriptionMs: 'Mod gelap' },
    { value: 'normal', css: 'color-scheme: normal;', description: 'System default', descriptionMs: 'Lalai sistem' }
  ],
  examples: [
    { code: '<html visual="color-scheme:dark">Dark mode</html>', description: 'Dark mode' }
  ],
  preview: [
    {
      title: "Color Scheme",
      titleMs: "Skema Warna",
      description: "Native form controls follow the declared scheme",
      descriptionMs: "Kawalan borang asli mengikut skema yang ditetapkan",
      html: `<div layout="grid grid-cols:2" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex col" space="g:small p:medium" visual="color-scheme:light bg:white text:neutral-900 rounded:small">
    <strong>color-scheme:light</strong>
    <label><input type="checkbox" checked> Checkbox</label>
    <select><option>Select</option></select>
    <input type="range">
  </div>
  <div layout="flex col" space="g:small p:medium" visual="color-scheme:dark bg:neutral-900 text:white rounded:small">
    <strong>color-scheme:dark</strong>
    <label><input type="checkbox" checked> Checkbox</label>
    <select><option>Select</option></select>
    <input type="range">
  </div>
</div>`,
      highlightValue: "color-scheme:dark"
    }
  ]
};

// ======================
// FIELD SIZING
// ======================

export const fieldSizing = {
  name: 'field-sizing',
  property: 'visual',
  syntax: 'visual="field-sizing:[value]"',
  description: 'Control form field sizing',
  descriptionMs: 'Kawal saiz medan borang',
  category: 'visual',
  values: [
    { value: 'fixed', css: 'field-sizing: fixed;', description: 'Fixed size', descriptionMs: 'Saiz tetap' },
    { value: 'content', css: 'field-sizing: content;', description: 'Size to content', descriptionMs: 'Saiz mengikut kandungan' }
  ],
  examples: [
    { code: '<textarea visual="field-sizing:content">Auto-grow textarea</textarea>', description: 'Auto-grow' }
  ],
  preview: [
    {
      title: "Field Sizing",
      titleMs: "Saiz Medan",
      description: "Type in each field: content sizing grows with the text",
      descriptionMs: "Taip dalam setiap medan: saiz kandungan berkembang mengikut teks",
      html: `<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <input value="Type here" space="p:small" visual="field-sizing:fixed border-w:thin border:neutral-400 rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">field-sizing:fixed</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <input value="Type here" space="p:small" visual="field-sizing:content border-w:thin border:neutral-400 rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">field-sizing:content</figcaption>
  </figure>
</div>`,
      highlightValue: "field-sizing:content"
    }
  ]
};

// ======================
// FORCED COLOR ADJUST
// ======================

export const forcedColorAdjust = {
  name: 'forced-color-adjust',
  property: 'visual',
  syntax: 'visual="forced-color:[value]"',
  engine: { aliases: ['forced-colors'] },
  description: 'Control forced colors mode behavior',
  descriptionMs: 'Kawal kelakuan mod warna paksa',
  category: 'visual',
  values: [
    { value: 'auto', css: 'forced-color-adjust: auto;', description: 'Auto adjust', descriptionMs: 'Penyesuaian automatik' },
    { value: 'none', css: 'forced-color-adjust: none;', description: 'No adjustment', descriptionMs: 'Tiada penyesuaian' }
  ],
  examples: [
    { code: '<div visual="forced-color:none">Preserve colors in high contrast</div>', description: 'Preserve colors' }
  ],
  preview: [
    {
      title: "Forced Color Adjust",
      titleMs: "Pelarasan Warna Paksa",
      description: "Differences appear in forced-colours modes such as Windows contrast themes",
      descriptionMs: "Perbezaan kelihatan dalam mod warna paksa seperti tema kontras Windows",
      html: `<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="forced-color:auto bg:primary text:white rounded:small">forced-color:auto</div>
  <div space="p:small" visual="forced-color:none bg:primary text:white rounded:small">forced-color:none</div>
</div>`,
      highlightValue: "forced-color:none"
    }
  ]
};

// Export all interactivity definitions
export const interactivityDefinitions = {
  scrollBehavior,
  scrollMargin,
  scrollPadding,
  scrollSnapAlign,
  scrollSnapStop,
  scrollSnapType,
  touchAction,
  resize,
  willChange,
  colorScheme,
  fieldSizing,
  forcedColorAdjust
};

export default interactivityDefinitions;
