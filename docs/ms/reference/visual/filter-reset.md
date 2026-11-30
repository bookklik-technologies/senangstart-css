# Filter Reset

Buang semua penapis / penapis latar sekaligus, atau tetapkan senarai penapis mentah

## Sintaks
```
visual="filter:none backdrop-filter:none filter:[value] backdrop-filter:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `filter` | `filter: none` | `filter:none` — filter:none |
| `filter` | `filter: url(#goo)` | `filter:[url(#goo)]` — Senarai penapis arbitrari |

## Contoh

```html no-preview
<img visual="grayscale:100 blur:small hover:filter:none">
```

## Pratonton

### Set semula penapis

`visual="filter:none"` — Set semula penapis

```html
<div layout="flex" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white grayscale:100 blur:tiny rounded:small">filtered</div>
  <div space="p:small" visual="bg:primary text:white grayscale:100 blur:tiny filter:none rounded:small">filter:none</div>
</div>
```
