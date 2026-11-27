# Filter Contrast

Laraskan kontras

## Sintaks
```
visual="contrast:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `low` | `filter: contrast(0.5)` | Kontras rendah |
| `reduced` | `filter: contrast(0.75)` | Kontras dikurangkan |
| `normal` | `filter: contrast(1)` | Kontras normal |
| `high` | `filter: contrast(1.25)` | Kontras tinggi |
| `max` | `filter: contrast(1.5)` | Kontras maksimum |

## Contoh

```html no-preview
<img visual="contrast:high">High contrast</img>
```

## Pratonton

### Penapis Kontras

`visual="contrast:high"` — Laraskan kontras elemen

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small contrast:low">low</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">normal</div>
  <div space="p:small" visual="bg:primary text:white rounded:small contrast:max">high</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="contrast:[value]"
```
