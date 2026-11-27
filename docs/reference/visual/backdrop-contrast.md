# Backdrop Contrast

Adjust backdrop contrast

## Syntax
```
visual="backdrop-contrast:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `low` | `backdrop-filter: contrast(0.5)` | Low contrast |
| `reduced` | `backdrop-filter: contrast(0.75)` | Reduced contrast |
| `normal` | `backdrop-filter: contrast(1)` | Normal contrast |
| `high` | `backdrop-filter: contrast(1.25)` | High contrast |
| `max` | `backdrop-filter: contrast(1.5)` | Maximum contrast |

## Examples

```html no-preview
<div visual="backdrop-contrast:high">High contrast backdrop</div>
```

## Preview

### Backdrop Contrast

`visual="backdrop-contrast:max"` — Each panel filters the image behind it

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-contrast:low bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">low</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-contrast:normal bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">normal</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-contrast:max bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">max</span>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="backdrop-contrast:[value]"
```
