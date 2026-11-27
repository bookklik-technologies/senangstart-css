# Backdrop Opacity

Set backdrop opacity

## Syntax
```
visual="backdrop-opacity:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `0` | `backdrop-filter: opacity(0)` | Transparent |
| `50` | `backdrop-filter: opacity(0.5)` | 50% opacity |
| `100` | `backdrop-filter: opacity(1)` | Fully opaque |

## Examples

```html no-preview
<div visual="backdrop-opacity:50">Semi-transparent backdrop</div>
```

## Preview

### Backdrop Opacity

`visual="backdrop-opacity:50"` — Each panel filters the image behind it

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-opacity:0 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">0</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-opacity:50 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">50</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-opacity:100 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">100</span>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="backdrop-opacity:[value]"
```
