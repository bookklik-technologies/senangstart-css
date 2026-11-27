/**
 * SenangStart CSS - Performance Utility Definitions
 * Content visibility, contain, and other performance optimizations
 */

// ======================
// CONTENT VISIBILITY
// ======================

export const contentVisibility = {
  name: 'content-visibility',
  property: 'visual',
  syntax: 'visual="content-visibility:[value]"',
  engine: { attrs: ['visual', 'layout'] },
  description: 'Optimize rendering by skipping off-screen content',
  descriptionMs: 'Optimumkan rendering dengan melangkau kandungan luar skrin',
  category: 'visual',
  values: [
    { value: 'visible', css: 'content-visibility: visible;', description: 'Render all content', descriptionMs: 'Render semua kandungan' },
    { value: 'auto', css: 'content-visibility: auto;', description: 'Skip when off-screen', descriptionMs: 'Langkau bila luar skrin' },
    { value: 'hidden', css: 'content-visibility: hidden;', description: 'Never render off-screen', descriptionMs: 'Jangan render luar skrin' }
  ],
  examples: [
    { code: '<section visual="content-visibility:auto">Large list</section>', description: 'Auto-optimize large content' },
    { code: '<div visual="content-visibility:hidden">Hidden until needed</div>', description: 'Hide until revealed' }
  ],
  preview: [
    {
      title: "Content Visibility",
      titleMs: "Keterlihatan Kandungan",
      description: "Hidden content is skipped entirely; auto renders it when needed",
      descriptionMs: "Kandungan tersembunyi dilangkau sepenuhnya; auto memaparkannya apabila perlu",
      html: `<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[64px] p:small" visual="content-visibility:visible bg:primary text:white rounded:small">Rendered content</div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">content-visibility:visible</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[64px] p:small" visual="content-visibility:auto bg:primary text:white rounded:small">Rendered content</div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">content-visibility:auto</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[64px] p:small" visual="content-visibility:hidden bg:primary text:white rounded:small">Rendered content</div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">content-visibility:hidden</figcaption>
  </figure>
</div>`,
      highlightValue: "content-visibility:hidden"
    }
  ]
};

// ======================
// CONTAIN
// ======================

export const contain = {
  name: 'contain',
  property: 'visual',
  syntax: 'visual="contain:[value]"',
  engine: { attrs: ['visual', 'layout'] },
  description: 'Isolate element rendering for performance',
  descriptionMs: 'Pencil rendering elemen untuk prestasi',
  category: 'visual',
  values: [
    { value: 'none', css: 'contain: none;', description: 'No containment', descriptionMs: 'Tiada pengandungan' },
    { value: 'strict', css: 'contain: strict;', description: 'Full containment', descriptionMs: 'Pengandungan penuh' },
    { value: 'content', css: 'contain: content;', description: 'Content containment', descriptionMs: 'Pengandungan kandungan' },
    { value: 'size', css: 'contain: size;', description: 'Size containment', descriptionMs: 'Pengandungan saiz' },
    { value: 'layout', css: 'contain: layout;', description: 'Layout containment', descriptionMs: 'Pengandungan susun atur' },
    { value: 'style', css: 'contain: style;', description: 'Style containment', descriptionMs: 'Pengandungan gaya' },
    { value: 'paint', css: 'contain: paint;', description: 'Paint containment', descriptionMs: 'Pengandungan lukis' }
  ],
  examples: [
    { code: '<div visual="contain:strict">Isolated rendering</div>', description: 'Full containment' },
    { code: '<div visual="contain:content">Content isolation</div>', description: 'Content only' }
  ],
  preview: [
    {
      title: "Contain",
      titleMs: "Pembendungan",
      description: "Paint containment clips a child that is pushed outside the box",
      descriptionMs: "Pembendungan cat memotong anak yang ditolak keluar dari kotak",
      html: `<div layout="flex wrap" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[120px] h:[64px] p:small" visual="contain:none bg:white dark:bg:neutral-800 border-w:thin border:neutral-400 rounded:small">
      <div space="w:[96px] p:tiny" visual="translate-x:[40px] bg:primary text:white text-size:mini rounded:small">Pushed outside</div>
    </div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">contain:none</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[120px] h:[64px] p:small" visual="contain:paint bg:white dark:bg:neutral-800 border-w:thin border:neutral-400 rounded:small">
      <div space="w:[96px] p:tiny" visual="translate-x:[40px] bg:primary text:white text-size:mini rounded:small">Pushed outside</div>
    </div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">contain:paint</figcaption>
  </figure>
</div>`,
      highlightValue: "contain:paint"
    }
  ]
};

// ======================
// WRITING MODE
// ======================

export const writingMode = {
  name: 'writing-mode',
  property: 'visual',
  syntax: 'visual="writing-mode:[value]"',
  engine: { attrs: ['visual', 'layout'], aliases: ['writing'] },
  description: 'Set writing direction for RTL/vertical text',
  descriptionMs: 'Tetapkan arah penulisan untuk teks RTL/menegak',
  category: 'visual',
  values: [
    { value: 'horizontal-tb', css: 'writing-mode: horizontal-tb;', description: 'Left to right', descriptionMs: 'Kiri ke kanan' },
    { value: 'vertical-rl', css: 'writing-mode: vertical-rl;', description: 'Top to bottom RTL', descriptionMs: 'Atas ke bawah RTL' },
    { value: 'vertical-lr', css: 'writing-mode: vertical-lr;', description: 'Top to bottom LTR', descriptionMs: 'Atas ke bawah LTR' },
    { value: 'sideways-rl', css: 'writing-mode: sideways-rl;', description: 'Sideways RTL', descriptionMs: 'Menyerong RTL' },
    { value: 'sideways-lr', css: 'writing-mode: sideways-lr;', description: 'Sideways LTR', descriptionMs: 'Menyerong LTR' }
  ],
  examples: [
    { code: '<div visual="writing-mode:vertical-rl">Vertical text</div>', description: 'Vertical text RTL' },
    { code: '<div visual="writing-mode:horizontal-tb">Horizontal text</div>', description: 'Horizontal text LTR' }
  ],
  preview: [
    {
      title: "Writing Mode",
      titleMs: "Mod Penulisan",
      description: "Lay text out horizontally or in vertical lines",
      descriptionMs: "Susun teks secara mendatar atau dalam baris menegak",
      html: `<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="writing-mode:horizontal-tb bg:primary text:white rounded:small">writing-mode:horizontal-tb</div>
  <div space="p:small" visual="writing-mode:vertical-rl bg:primary text:white rounded:small">writing-mode:vertical-rl</div>
  <div space="p:small" visual="writing-mode:vertical-lr bg:primary text:white rounded:small">writing-mode:vertical-lr</div>
</div>`,
      highlightValue: "writing-mode:vertical-rl"
    }
  ]
};

// Export all performance definitions
export const performanceDefinitions = {
  contentVisibility,
  contain,
  writingMode
};

export default performanceDefinitions;
