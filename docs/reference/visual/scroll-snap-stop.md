# Scroll Snap Stop

Control scroll snap stop behavior

## Syntax
```
visual="snap-stop:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `normal` | `scroll-snap-stop: normal` | Normal stop |
| `always` | `scroll-snap-stop: always` | Always stop |

## Examples

```html no-preview
<div visual="snap-stop:always">Always stop here</div>
```

## Preview

### Scroll Snap Stop

`visual="snap-stop:always"` — A fast swipe still stops at every slide

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">snap-stop:always — swipe quickly</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start snap-stop:always bg:danger text:white rounded:small">4</div>
  </div>
</div>
```
