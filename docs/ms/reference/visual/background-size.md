# Background Size

Tetapkan saiz latar

## Sintaks
```
visual="bg-size:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `background-size: auto` | Saiz asal |
| `cover` | `background-size: cover` | Tutup bekas |
| `contain` | `background-size: contain` | Kandung dalam bekas |

## Contoh

```html no-preview
<div visual="bg-size:cover">Full coverage background</div>
```

## Pratonton

### Saiz Latar

`visual="bg-size:cover"` — Saiz asal, penuhi kotak, atau muat di dalamnya

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[96px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-repeat:no-repeat bg-pos:center bg-size:auto rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-size:auto</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[96px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-repeat:no-repeat bg-pos:center bg-size:cover rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-size:cover</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[96px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-repeat:no-repeat bg-pos:center bg-size:contain rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-size:contain</figcaption>
  </figure>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="bg-size:[value]"
```
