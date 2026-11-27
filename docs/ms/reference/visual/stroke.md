# Stroke

Tetapkan warna gurisan SVG

## Sintaks
```
visual="stroke:[color]/[opacity]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `stroke: none` | Tiada gurisan |
| `current` | `stroke: currentColor` | Warna semasa |

## Contoh

```html no-preview
<svg visual="stroke:primary stroke-w:2">...</svg>
<svg visual="stroke:primary/50 stroke-w:2">...</svg>
```

## Pratonton

### Gurisan SVG

`visual="stroke:primary"` — Guris elemen SVG dengan warna

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <svg visual="stroke:primary fill:none stroke-w:2" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
  <svg visual="stroke:danger fill:none stroke-w:2" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="stroke:[color]/[opacity]"
```
