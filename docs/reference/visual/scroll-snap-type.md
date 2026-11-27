# Scroll Snap Type

Set scroll snap type

## Syntax
```
visual="snap-type:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `scroll-snap-type: none` | No snapping |
| `x` | `scroll-snap-type: x mandatory` | Horizontal snap |
| `y` | `scroll-snap-type: y mandatory` | Vertical snap |
| `both` | `scroll-snap-type: both mandatory` | Both axes |
| `x-proximity` | `scroll-snap-type: x proximity` | Horizontal proximity |
| `y-proximity` | `scroll-snap-type: y proximity` | Vertical proximity |

## Examples

```html no-preview
<div visual="snap-type:x">Horizontal snap container</div>
```

## Preview

### Scroll Snap Type

`visual="snap-type:x"` — Scroll horizontally: the track snaps to each slide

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
