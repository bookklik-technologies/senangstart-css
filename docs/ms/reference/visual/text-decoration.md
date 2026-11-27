# Text Decoration

Tetapkan hiasan teks

## Sintaks
```
visual="[decoration-value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `underline` | `text-decoration-line: underline` | Garis bawah |
| `overline` | `text-decoration-line: overline` | Garis atas |
| `line-through` | `text-decoration-line: line-through` | Garis potong |
| `no-underline` | `text-decoration-line: none` | Tiada hiasan |

## Contoh

```html no-preview
<a visual="no-underline">No underline link</a>
```

## Pratonton

### Hiasan Teks

`visual="underline"` — Tambah garis pada teks

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small underline">underline</span>
  <span space="p:small" visual="bg:primary text:white rounded:small line-through">line-through</span>
  <span space="p:small" visual="bg:primary text:white rounded:small overline">overline</span>
</div>
```
