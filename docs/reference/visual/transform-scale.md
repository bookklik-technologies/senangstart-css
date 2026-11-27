# Transform Scale

Scale element

## Syntax
```
visual="scale:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `0` | `transform: scale(0)` | Scale to 0 |
| `50` | `transform: scale(0.5)` | Scale to 50% |
| `75` | `transform: scale(0.75)` | Scale to 75% |
| `100` | `transform: scale(1)` | Normal scale |
| `110` | `transform: scale(1.1)` | Scale to 110% |
| `125` | `transform: scale(1.25)` | Scale to 125% |
| `150` | `transform: scale(1.5)` | Scale to 150% |

## Examples

```html no-preview
<div visual="transition:transform hover:scale:110">Hover to grow</div>
```

## Preview

### Scale Transform

`visual="scale:75"` — Scale elements up or down

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small scale:75">75%</div>
  <div space="p:small" visual="bg:primary text:white rounded:small scale:100">100%</div>
  <div space="p:small" visual="bg:primary text:white rounded:small scale:125">125%</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="scale:[value]"
```
