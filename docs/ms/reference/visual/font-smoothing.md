# Font Smoothing

Kawal penghalusan fon

## Sintaks
```
visual="[smoothing-value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `antialiased` | `-webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale` | Antialias |
| `subpixel-antialiased` | `-webkit-font-smoothing: auto; -moz-osx-font-smoothing: auto` | Subpixel antialias |

## Contoh

```html no-preview
<body visual="antialiased">Smooth fonts</body>
```

## Pratonton

### Penghalusan Fon

`visual="antialiased"` — Kawal persembahan teks

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small antialiased">antialiased</div>
  <div space="p:small" visual="bg:success text:white rounded:small subpixel-antialiased">subpixel</div>
</div>
```
