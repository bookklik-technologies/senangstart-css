# Object Position

Letakkan kandungan elemen diganti dalam bekas

## Sintaks
```
layout="object-pos:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `center` | `object-position: center` | Kedudukan tengah |
| `top` | `object-position: top` | Kedudukan atas |
| `bottom` | `object-position: bottom` | Kedudukan bawah |
| `left` | `object-position: left` | Kedudukan kiri |
| `right` | `object-position: right` | Kedudukan kanan |
| `top-left` | `object-position: top left` | Atas kiri |
| `top-right` | `object-position: top right` | Atas kanan |
| `bottom-left` | `object-position: bottom left` | Bawah kiri |
| `bottom-right` | `object-position: bottom right` | Bawah kanan |

## Contoh

```html no-preview
<img layout="object:cover object-pos:top">Top positioned</img>
```

## Pratonton

### Kedudukan Objek

`layout="object-pos:left"` — Pilih bahagian imej terpotong yang kekal kelihatan

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <img src="/senangstart-css/assets/preview/landscape.svg" alt="" layout="object:cover object-pos:left" space="w:[96px] h:[96px]" visual="rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">object-pos:left</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <img src="/senangstart-css/assets/preview/landscape.svg" alt="" layout="object:cover object-pos:center" space="w:[96px] h:[96px]" visual="rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">object-pos:center</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <img src="/senangstart-css/assets/preview/landscape.svg" alt="" layout="object:cover object-pos:right" space="w:[96px] h:[96px]" visual="rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">object-pos:right</figcaption>
  </figure>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
layout="object-pos:[value]"
```
