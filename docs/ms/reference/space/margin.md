# Margin

Tambah margin pada elemen (awali nilai dengan - untuk negatif)

## Sintaks
```
space="m:[value]" or space="m-{side}:[value]" or space="m-{side}:-[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `m` | `margin: var(--s-{value})` | Semua sisi |
| `m-t` | `margin-top: var(--s-{value})` | Atas |
| `m-r` | `margin-right: var(--s-{value})` | Kanan |
| `m-b` | `margin-bottom: var(--s-{value})` | Bawah |
| `m-l` | `margin-left: var(--s-{value})` | Kiri |
| `m-x` | `margin-left: var(--s-{value}); margin-right: var(--s-{value})` | Mendatar |
| `m-y` | `margin-top: var(--s-{value}); margin-bottom: var(--s-{value})` | Menegak |

## Nilai Skala

`none`, `thin`, `regular`, `thick`, `tiny`, `tiny-2x`, `small`, `small-2x`, `small-3x`, `small-4x`, `medium`, `medium-2x`, `medium-3x`, `medium-4x`, `large`, `large-2x`, `large-3x`, `large-4x`, `big`, `big-2x`, `big-3x`, `big-4x`, `giant`, `giant-2x`, `giant-3x`, `giant-4x`, `vast`, `vast-2x`, `vast-3x`, `vast-4x`, `vast-5x`, `vast-6x`, `vast-7x`, `vast-8x`, `vast-9x`, `vast-10x`, `auto`

## Contoh

```html no-preview
<div space="m:medium">Margin all sides</div>
<div space="m-x:auto">Centered horizontally</div>
<div space="m-t:big">Top margin</div>
<div space="m-t:-small">Negative top margin</div>
<div space="m-x:-medium">Negative horizontal margin</div>
```

## Pratonton

### Skala Margin

`space="m:medium"` — Saiz margin berbeza dari skala

```html
<div layout="flex col" space="g:tiny p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="m:tiny" visual="bg:primary text:white rounded:small">m:tiny</div>
  <div space="m:small" visual="bg:primary text:white rounded:small">m:small</div>
  <div space="m:medium" visual="bg:primary text:white rounded:small">m:medium</div>
</div>
```

### Tengah Automatik

`space="m-x:auto"` — Guna m-x:auto untuk tengahkan mendatar

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="m-x:auto p:small" visual="bg:primary text:white rounded:small" style="width: fit-content;">m-x:auto</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
space="m:[value]"
space="m-{side}:[value]"
space="m-{side}:-[value]"
```

## Nota

> [!TIP]
> **Sokongan Skala Tailwind**
> 
> Gunakan awalan `tw-` untuk mengakses skala numerik Tailwind: `m:tw-4` (1rem), `m-t:tw-8` (2rem)
> 
> [Rujukan](https://tailwindcss.com/docs/margin)
