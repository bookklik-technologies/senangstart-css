# Text Alignment

Tetapkan penjajaran teks

## Sintaks
```
visual="text:[alignment]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `left` | `text-align: left` | Jajar kiri |
| `center` | `text-align: center` | Jajar tengah |
| `right` | `text-align: right` | Jajar kanan |
| `justify` | `text-align: justify` | Justify |

## Contoh

```html no-preview
<p visual="text:center">Centered text</p>
```

## Pratonton

### Penjajaran Teks

`visual="text:center"` — Jajarkan teks dalam bekas

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div visual="text:left bg:primary text:white rounded:small" space="p:small">left</div>
  <div visual="text:center bg:primary text:white rounded:small" space="p:small">center</div>
  <div visual="text:right bg:primary text:white rounded:small" space="p:small">right</div>
</div>
```
