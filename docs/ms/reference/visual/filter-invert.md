# Filter Invert

Songsangkan warna

## Sintaks
```
visual="invert:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `filter: invert(0%)` | Tiada penyongsangan |
| `partial` | `filter: invert(50%)` | 50% penyongsangan |
| `full` | `filter: invert(100%)` | Penyongsangan penuh |

## Contoh

```html no-preview
<img visual="invert:full">Inverted colors</img>
```

## Pratonton

### Penapis Songsang

`visual="invert:full"` — Songsangkan warna elemen

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small">none</div>
  <div space="p:small" visual="bg:primary text:white rounded:small invert:full">full</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="invert:[value]"
```
