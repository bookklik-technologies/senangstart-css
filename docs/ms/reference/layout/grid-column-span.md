# Grid Column Span

Merentangi lajur grid

## Sintaks
```
layout="col-span:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `1-12` | `grid-column: span {n} / span {n}` | Merentangi N lajur |
| `full` | `grid-column: 1 / -1` | Merentangi semua lajur |

## Contoh

```html no-preview
<div layout="col-span:2">Spans 2 columns</div>
<div layout="col-span:full">Full width</div>
```

## Pratonton

### Rentang Lajur

`layout="col-span:2"` — Item merentangi berbilang lajur

```html
<div layout="grid grid-cols:3" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="col-span:2" space="p:small" visual="bg:primary text:white rounded:small text:center">col-span:2</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small text:center">1</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small text:center">1</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small text:center">1</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small text:center">1</span>
</div>
```

### Rentang Lebar Penuh

`layout="col-span:full"` — Item merentangi semua lajur

```html
<div layout="grid grid-cols:3" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small text:center">1</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small text:center">2</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small text:center">3</span>
  <span layout="col-span:full" space="p:small" visual="bg:primary text:white rounded:small text:center">col-span:full</span>
</div>
```
