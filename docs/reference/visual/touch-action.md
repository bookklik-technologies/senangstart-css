# Touch Action

Control touch interactions

## Syntax
```
visual="touch:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `auto` | `touch-action: auto` | Default touch |
| `none` | `touch-action: none` | Disable touch |
| `pan-x` | `touch-action: pan-x` | Pan horizontally |
| `pan-y` | `touch-action: pan-y` | Pan vertically |
| `pan-left` | `touch-action: pan-left` | Pan left |
| `pan-right` | `touch-action: pan-right` | Pan right |
| `pinch-zoom` | `touch-action: pinch-zoom` | Pinch to zoom |
| `manipulation` | `touch-action: manipulation` | Pan and pinch only |

## Examples

```html no-preview
<div visual="touch:manipulation">Touch optimized</div>
```

## Preview

### Touch Action

`visual="touch:pan-x"` — Use a touch screen to try panning in each box

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:auto bg:primary text:white rounded:small">touch:auto</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:pan-x bg:primary text:white rounded:small">touch:pan-x</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:pan-y bg:primary text:white rounded:small">touch:pan-y</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:none bg:primary text:white rounded:small">touch:none</div>
</div>
```
