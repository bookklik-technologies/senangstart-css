# Cursor

Tetapkan gaya kursor

## Sintaks
```
visual="cursor:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `cursor: auto` | Kursor automatik |
| `default` | `cursor: default` | Kursor lalai |
| `pointer` | `cursor: pointer` | Kursor penunjuk |
| `wait` | `cursor: wait` | Kursor tunggu |
| `text` | `cursor: text` | Kursor teks |
| `move` | `cursor: move` | Kursor alih |
| `not-allowed` | `cursor: not-allowed` | Tidak dibenarkan |
| `grab` | `cursor: grab` | Kursor genggam |
| `grabbing` | `cursor: grabbing` | Kursor menggenggam |

## Contoh

```html no-preview
<button visual="cursor:pointer">Clickable</button>
```

## Pratonton

### Kursor

`visual="cursor:pointer"` — Tukar kursor tetikus semasa hover

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small cursor:pointer">pointer</div>
  <div space="p:small" visual="bg:primary text:white rounded:small cursor:wait">wait</div>
  <div space="p:small" visual="bg:primary text:white rounded:small cursor:not-allowed">not-allowed</div>
</div>
```
