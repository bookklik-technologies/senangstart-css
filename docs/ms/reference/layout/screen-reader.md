# Screen Reader

Sembunyikan elemen secara visual sambil kekal tersedia untuk pembaca skrin

## Sintaks
```
layout="sr-only | not-sr-only"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `sr-only` | `position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border-width: 0` | Tersembunyi secara visual, masih diumumkan |
| `not-sr-only` | `position: static; width: auto; height: auto; padding: 0; margin: 0; overflow: visible; clip-path: none; white-space: normal` | Batalkan sr-only (cth. semasa fokus) |

## Contoh

```html no-preview
<a layout="sr-only focus:not-sr-only" href="#main">Skip to content</a>
```

## Pratonton

### Untuk pembaca skrin sahaja

`layout="sr-only"` — Untuk pembaca skrin sahaja

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded:small">♥ <span layout="sr-only">Add to favourites</span></button>
</div>
```
