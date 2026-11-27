# Scroll Snap Type

Tetapkan jenis snap skrol

## Sintaks
```
visual="snap-type:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `scroll-snap-type: none` | Tiada snapping |
| `x` | `scroll-snap-type: x mandatory` | Snap mendatar |
| `y` | `scroll-snap-type: y mandatory` | Snap menegak |
| `both` | `scroll-snap-type: both mandatory` | Kedua-dua paksi |
| `x-proximity` | `scroll-snap-type: x proximity` | Kedekatan mendatar |
| `y-proximity` | `scroll-snap-type: y proximity` | Kedekatan menegak |

## Contoh

```html no-preview
<div visual="snap-type:x">Horizontal snap container</div>
```

## Pratonton

### Jenis Snap Tatal

`visual="snap-type:x"` — Tatal secara mendatar: trek melekat pada setiap slaid

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">snap-type:x + snap-align:start — scroll sideways</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:danger text:white rounded:small">4</div>
  </div>
</div>
```
