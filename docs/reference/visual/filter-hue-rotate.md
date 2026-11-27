# Filter Hue Rotate

Rotate hue colors

## Syntax
```
visual="hue-rotate:[degrees]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `0` | `filter: hue-rotate(0deg)` | No rotation |
| `90` | `filter: hue-rotate(90deg)` | 90° rotation |
| `180` | `filter: hue-rotate(180deg)` | 180° rotation |

## Examples

```html no-preview
<img visual="hue-rotate:90">Shifted hue</img>
```

## Preview

### Hue Rotate Filter

`visual="hue-rotate:90"` — Rotate color hues

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small">0°</div>
  <div space="p:small" visual="bg:primary text:white rounded:small hue-rotate:90">90°</div>
  <div space="p:small" visual="bg:primary text:white rounded:small hue-rotate:180">180°</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="hue-rotate:[degrees]"
```
