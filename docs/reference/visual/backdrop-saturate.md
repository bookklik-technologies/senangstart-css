# Backdrop Saturate

Adjust backdrop saturation

## Syntax
```
visual="backdrop-saturate:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `backdrop-filter: saturate(0)` | Desaturated |
| `low` | `backdrop-filter: saturate(0.5)` | Low saturation |
| `normal` | `backdrop-filter: saturate(1)` | Normal saturation |
| `high` | `backdrop-filter: saturate(1.5)` | High saturation |
| `vivid` | `backdrop-filter: saturate(2)` | Very saturated |

## Examples

```html no-preview
<div visual="backdrop-saturate:vivid">Vivid backdrop</div>
```

## Preview

### Backdrop Saturate

`visual="backdrop-saturate:vivid"` — Each panel filters the image behind it

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-saturate:none bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">none</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-saturate:normal bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">normal</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-saturate:vivid bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">vivid</span>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="backdrop-saturate:[value]"
```
