# Margin

Add margin to elements (prefix value with - for negative)

## Syntax
```
space="m:[value]" or space="m-{side}:[value]" or space="m-{side}:-[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `m` | `margin: var(--s-{value})` | All sides |
| `m-t` | `margin-top: var(--s-{value})` | Top |
| `m-r` | `margin-right: var(--s-{value})` | Right |
| `m-b` | `margin-bottom: var(--s-{value})` | Bottom |
| `m-l` | `margin-left: var(--s-{value})` | Left |
| `m-x` | `margin-left: var(--s-{value}); margin-right: var(--s-{value})` | Horizontal |
| `m-y` | `margin-top: var(--s-{value}); margin-bottom: var(--s-{value})` | Vertical |

## Scale Values

`none`, `thin`, `regular`, `thick`, `tiny`, `tiny-2x`, `small`, `small-2x`, `small-3x`, `small-4x`, `medium`, `medium-2x`, `medium-3x`, `medium-4x`, `large`, `large-2x`, `large-3x`, `large-4x`, `big`, `big-2x`, `big-3x`, `big-4x`, `giant`, `giant-2x`, `giant-3x`, `giant-4x`, `vast`, `vast-2x`, `vast-3x`, `vast-4x`, `vast-5x`, `vast-6x`, `vast-7x`, `vast-8x`, `vast-9x`, `vast-10x`, `auto`

## Examples

```html no-preview
<div space="m:medium">Margin all sides</div>
<div space="m-x:auto">Centered horizontally</div>
<div space="m-t:big">Top margin</div>
<div space="m-t:-small">Negative top margin</div>
<div space="m-x:-medium">Negative horizontal margin</div>
```

## Preview

### Margin Scale

`space="m:medium"` — Different margin sizes from the scale

```html
<div layout="flex col" space="g:tiny p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="m:tiny" visual="bg:primary text:white rounded:small">m:tiny</div>
  <div space="m:small" visual="bg:primary text:white rounded:small">m:small</div>
  <div space="m:medium" visual="bg:primary text:white rounded:small">m:medium</div>
</div>
```

### Auto Centering

`space="m-x:auto"` — Use m-x:auto to center horizontally

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="m-x:auto p:small" visual="bg:primary text:white rounded:small" style="width: fit-content;">m-x:auto</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
space="m:[value]"
space="m-{side}:[value]"
space="m-{side}:-[value]"
```

## Notes

> [!TIP]
> **Tailwind Scale Support**
> 
> Use `tw-` prefix to access Tailwind numeric scale: `m:tw-4` (1rem), `m-t:tw-8` (2rem)
> 
> [Reference](https://tailwindcss.com/docs/margin)
