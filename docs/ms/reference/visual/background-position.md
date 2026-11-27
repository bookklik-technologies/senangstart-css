# Background Position

Tetapkan kedudukan latar

## Sintaks
```
visual="bg-pos:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `center` | `background-position: center` | Kedudukan tengah |
| `top` | `background-position: top` | Kedudukan atas |
| `bottom` | `background-position: bottom` | Kedudukan bawah |
| `left` | `background-position: left` | Kedudukan kiri |
| `right` | `background-position: right` | Kedudukan kanan |
| `top-left` | `background-position: top left` | Atas kiri |
| `top-right` | `background-position: top right` | Atas kanan |
| `bottom-left` | `background-position: bottom left` | Bawah kiri |
| `bottom-right` | `background-position: bottom right` | Bawah kanan |

## Contoh

```html no-preview
<div visual="bg-pos:center">Centered background</div>
```

## Pratonton

### Kedudukan Latar

`visual="bg-pos:center"` — Letakkan imej latar yang tidak berulang

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[64px_32px] bg-repeat:no-repeat bg-pos:top-left rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-pos:top-left</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[64px_32px] bg-repeat:no-repeat bg-pos:center rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-pos:center</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[64px_32px] bg-repeat:no-repeat bg-pos:bottom-right rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-pos:bottom-right</figcaption>
  </figure>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="bg-pos:[value]"
```
