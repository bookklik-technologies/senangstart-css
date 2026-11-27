# Width

Tetapkan lebar elemen

## Sintaks
```
space="w:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `w` | `width: var(--s-{value})` | Lebar |
| `min-w` | `min-width: var(--s-{value})` | Lebar minimum |
| `max-w` | `max-width: var(--s-{value})` | Lebar maksimum |

## Nilai Skala

`none`, `thin`, `regular`, `thick`, `tiny`, `tiny-2x`, `small`, `small-2x`, `small-3x`, `small-4x`, `medium`, `medium-2x`, `medium-3x`, `medium-4x`, `large`, `large-2x`, `large-3x`, `large-4x`, `big`, `big-2x`, `big-3x`, `big-4x`, `giant`, `giant-2x`, `giant-3x`, `giant-4x`, `vast`, `vast-2x`, `vast-3x`, `vast-4x`, `vast-5x`, `vast-6x`, `vast-7x`, `vast-8x`, `vast-9x`, `vast-10x`, `min`, `max`, `fit`, `full`, `half`, `third`, `third-2x`, `quarter`, `quarter-3x`, `1/1`, `1/2`, `1/3`, `2/3`, `1/4`, `2/4`, `3/4`

## Contoh

```html no-preview
<div space="w:full">Full width</div>
<div space="w:half">Half width</div>
<div space="w:third">Third width</div>
<div space="w:quarter-3x">Three quarters</div>
<div space="max-w:[1200px]">Max width container</div>
<div space="w:max">Content width</div>
```

## Pratonton

### Kawal Lebar

`space="w:full"` — Tetapkan lebar tetap atau peratusan

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="w:full p:small" visual="bg:primary text:white rounded:small">w:full</div>
  <div space="w:quarter-3x p:small" visual="bg:primary text:white rounded:small">w:quarter-3x</div>
  <div space="w:half p:small" visual="bg:primary text:white rounded:small">w:half</div>
</div>
```

### Saiz Berdasarkan Kandungan

`space="w:max"` — Guna min, max, atau fit untuk saiz berdasarkan kandungan

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="w:min p:small m-b:small" visual="bg:primary text:white rounded:small">w:min shrinks to minimum</div>
  <div space="w:max p:small m-b:small" visual="bg:pink-600 text:white rounded:small">w:max expands to fit all content without wrapping</div>
  <div space="w:fit p:small" visual="bg:green-600 text:white rounded:small">w:fit adapts to available space while respecting content</div>
</div>
```

### Lebar Maksimum dengan Nilai Kandungan

`space="max-w:min"` — Hadkan lebar maksimum menggunakan nilai kandungan

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="max-w:min p:small m-b:small" visual="bg:primary text:white rounded:small">max-w:min - Text will wrap to minimum width needed</div>
  <div space="max-w:max p:small m-b:small" visual="bg:pink-600 text:white rounded:small">max-w:max - Expands to content</div>
  <div space="max-w:[200px] p:small" visual="bg:green-600 text:white rounded:small">max-w:[200px] - Fixed max</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
space="w:[value]"
```

## Nota

> [!TIP]
> **Sokongan Skala Tailwind**
> 
> Gunakan awalan `tw-` untuk mengakses skala numerik Tailwind: `w:tw-64` (16rem), `max-w:tw-96` (24rem)
> 
> [Rujukan](https://tailwindcss.com/docs/width)
