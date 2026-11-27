# Transform Perspective Origin

Set perspective vanishing point location

## Syntax
```
visual="perspective-origin:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `center` | `perspective-origin: center` | Center origin |
| `top` | `perspective-origin: top` | Top origin |
| `bottom` | `perspective-origin: bottom` | Bottom origin |
| `left` | `perspective-origin: left` | Left origin |
| `right` | `perspective-origin: right` | Right origin |
| `top-left` | `perspective-origin: top left` | Top left |
| `top-right` | `perspective-origin: top right` | Top right |
| `bottom-left` | `perspective-origin: bottom left` | Bottom left |
| `bottom-right` | `perspective-origin: bottom right` | Bottom right |

## Examples

```html no-preview
<div visual="perspective:normal perspective-origin:top">Top origin</div>
```

## Preview

### Perspective Origin

`visual="perspective-origin:center"` — Set vanishing point location for 3D transforms

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">left</span>
    <div space="p:medium" visual="perspective:normal perspective-origin:left">
      <div space="p:small" visual="bg:primary text:white rounded:small rotate-y:30">3D</div>
    </div>
  </div>
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">center</span>
    <div space="p:medium" visual="perspective:normal perspective-origin:center">
      <div space="p:small" visual="bg:success text:white rounded:small rotate-y:30">3D</div>
    </div>
  </div>
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">right</span>
    <div space="p:medium" visual="perspective:normal perspective-origin:right">
      <div space="p:small" visual="bg:warning text:black rounded:small rotate-y:30">3D</div>
    </div>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="perspective-origin:[value]"
```
