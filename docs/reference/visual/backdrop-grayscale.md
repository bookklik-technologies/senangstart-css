# Backdrop Grayscale

Apply grayscale to backdrop

## Syntax
```
visual="backdrop-grayscale:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `backdrop-filter: grayscale(0%)` | No grayscale |
| `partial` | `backdrop-filter: grayscale(50%)` | 50% grayscale |
| `full` | `backdrop-filter: grayscale(100%)` | Full grayscale |

## Examples

```html no-preview
<div visual="backdrop-grayscale:full">Grayscale backdrop</div>
```

## Preview

### Backdrop Grayscale

`visual="backdrop-grayscale:full"` — Each panel filters the image behind it

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-grayscale:none bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">none</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-grayscale:partial bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">partial</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-grayscale:full bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">full</span>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="backdrop-grayscale:[value]"
```
