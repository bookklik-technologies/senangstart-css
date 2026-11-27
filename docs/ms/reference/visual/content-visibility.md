# Content Visibility

Optimumkan rendering dengan melangkau kandungan luar skrin

## Sintaks
```
visual="content-visibility:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `visible` | `content-visibility: visible` | Render semua kandungan |
| `auto` | `content-visibility: auto` | Langkau bila luar skrin |
| `hidden` | `content-visibility: hidden` | Jangan render luar skrin |

## Contoh

```html no-preview
<section visual="content-visibility:auto">Large list</section>
<div visual="content-visibility:hidden">Hidden until needed</div>
```

## Pratonton

### Keterlihatan Kandungan

`visual="content-visibility:hidden"` — Kandungan tersembunyi dilangkau sepenuhnya; auto memaparkannya apabila perlu

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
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
</div>
```
