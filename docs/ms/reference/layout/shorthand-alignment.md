# Shorthand Alignment

Pintasan penjajaran pantas

## Sintaks
```
layout="[alignment]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `center` | `justify-content: center; align-items: center` | Tengahkan kedua-dua paksi |
| `start` | `justify-content: flex-start; align-items: flex-start` | Jajar ke permulaan |
| `end` | `justify-content: flex-end; align-items: flex-end` | Jajar ke hujung |
| `between` | `justify-content: space-between` | Ruang antara |
| `around` | `justify-content: space-around` | Ruang sekeliling |
| `evenly` | `justify-content: space-evenly` | Ruang sekata |

## Contoh

```html no-preview
<div layout="flex center">Centered content</div>
```

## Pratonton

### Pintasan Tengah

`layout="center"` — Tengahkan item pada kedua-dua paksi sekaligus

```html
<div layout="flex center" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium" style="height: 100px;">
  <span space="p:small" visual="bg:primary text:white rounded:small">Centered</span>
</div>
```

### Pintasan Antara

`layout="between"` — Susun atur space-between pantas

```html
<div layout="flex between" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small">Left</span>
  <span space="p:small" visual="bg:primary text:white rounded:small">Right</span>
</div>
```
