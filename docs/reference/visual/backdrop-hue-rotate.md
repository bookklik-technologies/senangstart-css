# Backdrop Hue Rotate

Rotate backdrop hue

## Syntax
```
visual="backdrop-hue-rotate:[degrees]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `0` | `backdrop-filter: hue-rotate(0deg)` | No rotation |
| `90` | `backdrop-filter: hue-rotate(90deg)` | 90° rotation |
| `180` | `backdrop-filter: hue-rotate(180deg)` | 180° rotation |

## Examples

```html no-preview
<div visual="backdrop-hue-rotate:90">Rotated hue backdrop</div>
```

## Preview

### Backdrop Hue Rotate

`visual="backdrop-hue-rotate:90"` — Each panel filters the image behind it

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-hue-rotate:0 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">0</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-hue-rotate:90 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">90</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-hue-rotate:180 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">180</span>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="backdrop-hue-rotate:[degrees]"
```
