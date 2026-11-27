# Scroll Snap Align

Tetapkan penjajaran snap skrol

## Sintaks
```
visual="snap-align:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `start` | `scroll-snap-align: start` | Snap ke permulaan |
| `end` | `scroll-snap-align: end` | Snap ke hujung |
| `center` | `scroll-snap-align: center` | Snap ke tengah |
| `none` | `scroll-snap-align: none` | Tiada snap |

## Contoh

```html no-preview
<div visual="snap-align:start">Snap to start</div>
```

## Pratonton

### Jajaran Snap Tatal

`visual="snap-align:center"` — Slaid berhenti di tengah trek

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">snap-align:center — scroll sideways</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:center bg:danger text:white rounded:small">4</div>
  </div>
</div>
```
