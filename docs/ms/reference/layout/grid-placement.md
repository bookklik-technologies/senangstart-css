# Grid Placement

Singkatan penempatan grid-column / grid-row (nombor garisan, auto, lebar penuh atau rentang)

## Sintaks
```
layout="col:[n|auto|full|span-n] row:[n|auto|full|span-n]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `col` | `grid-column: 3` | `col:3` — Mula pada garisan 3 (col:3) |
| `col` | `grid-column: span 2 / span 2` | `col:span-2` — Rentang dua trek (col:span-2) |
| `col` | `grid-column: 1 / -1` | `col:full` — Semua trek (col:full) |
| `row` | `grid-row: auto` | `row:auto` — Penempatan automatik |

## Contoh

```html no-preview
<div layout="col:span-2 row:2">Wide cell</div>
<div layout="col:[2/4]">Lines 2 to 4</div>
```

## Pratonton

### Penempatan grid

`layout="col:span-2"` — Penempatan grid

```html
<div layout="grid grid-cols:3" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="col:span-2" space="p:small" visual="bg:primary text:white rounded:small">col:span-2</div>
  <div space="p:small" visual="bg:neutral-300 rounded:small">1</div>
  <div layout="col:full" space="p:small" visual="bg:success text:white rounded:small">col:full</div>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/grid-column)
