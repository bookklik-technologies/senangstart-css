# Transform Origin

Set transform origin point

## Syntax
```
visual="origin:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `center` | `transform-origin: center` | Center origin |
| `top` | `transform-origin: top` | Top origin |
| `top-right` | `transform-origin: top right` | Top right |
| `right` | `transform-origin: right` | Right origin |
| `bottom-right` | `transform-origin: bottom right` | Bottom right |
| `bottom` | `transform-origin: bottom` | Bottom origin |
| `bottom-left` | `transform-origin: bottom left` | Bottom left |
| `left` | `transform-origin: left` | Left origin |
| `top-left` | `transform-origin: top left` | Top left |

## Examples

```html no-preview
<div visual="rotate:45 origin:top-left">Rotate from corner</div>
```

## Preview

### Transform Origin

`visual="origin:center"` — Set the pivot point for transforms

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small rotate:45 origin:center">center</div>
  <div space="p:small" visual="bg:primary text:white rounded:small rotate:45 origin:top-left">top-left</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="origin:[value]"
```
