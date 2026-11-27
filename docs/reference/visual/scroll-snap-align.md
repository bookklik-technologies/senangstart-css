# Scroll Snap Align

Set scroll snap alignment

## Syntax
```
visual="snap-align:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `start` | `scroll-snap-align: start` | Snap to start |
| `end` | `scroll-snap-align: end` | Snap to end |
| `center` | `scroll-snap-align: center` | Snap to center |
| `none` | `scroll-snap-align: none` | No snap |

## Examples

```html no-preview
<div visual="snap-align:start">Snap to start</div>
```

## Preview

### Scroll Snap Align

`visual="snap-align:center"` — Slides come to rest centred in the track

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
