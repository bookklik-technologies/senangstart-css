# Background Origin

Tetapkan asal kedudukan latar

## Sintaks
```
visual="bg-origin:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `border` | `background-origin: border-box` | Asal di sempadan |
| `padding` | `background-origin: padding-box` | Asal di padding |
| `content` | `background-origin: content-box` | Asal di kandungan |

## Contoh

```html no-preview
<div visual="bg-origin:content">Content origin</div>
```

## Pratonton

### Asal Latar

`visual="bg-origin:padding"` — Mulakan latar dari kotak sempadan, padding atau kandungan

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px] p:medium" visual="border-w:[8px] border-style:dashed border:neutral-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[48px_24px] bg-repeat:no-repeat bg-origin:border rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-origin:border</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px] p:medium" visual="border-w:[8px] border-style:dashed border:neutral-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[48px_24px] bg-repeat:no-repeat bg-origin:padding rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-origin:padding</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px] p:medium" visual="border-w:[8px] border-style:dashed border:neutral-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[48px_24px] bg-repeat:no-repeat bg-origin:content rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-origin:content</figcaption>
  </figure>
</div>
```
