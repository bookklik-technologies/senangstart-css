# Font Style

Tetapkan gaya fon

## Sintaks
```
visual="[style-value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `italic` | `font-style: italic` | Teks italic |
| `not-italic` | `font-style: normal` | Gaya normal |

## Contoh

```html no-preview
<em visual="not-italic">Normal style emphasis</em>
```

## Pratonton

### Gaya Fon

`visual="italic"` — Teks italic atau normal

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small italic">italic</span>
  <span space="p:small" visual="bg:success text:white rounded:small not-italic">not-italic</span>
</div>
```
