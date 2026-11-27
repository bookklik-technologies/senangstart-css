# Will Change

Beri petunjuk kepada pelayar tentang perubahan akan datang

## Sintaks
```
visual="will-change:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `will-change: auto` | Pengoptimuman automatik |
| `scroll` | `will-change: scroll-position` | Perubahan skrol |
| `contents` | `will-change: contents` | Perubahan kandungan |
| `transform` | `will-change: transform` | Perubahan transform |
| `opacity` | `will-change: opacity` | Perubahan kelegapan |

## Contoh

```html no-preview
<div visual="will-change:transform">Optimized for animation</div>
```

## Pratonton

### Akan Berubah

`visual="will-change:transform"` — Beri petunjuk tentang perubahan akan datang; hover untuk animasi

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="will-change:transform transition:all duration:slow hover:scale:110 bg:primary text:white rounded:small">will-change:transform</div>
  <div space="p:small" visual="will-change:opacity transition:all duration:slow hover:opacity:50 bg:primary text:white rounded:small">will-change:opacity</div>
</div>
```
