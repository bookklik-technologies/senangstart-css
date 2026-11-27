# Mask

Apply mask to element

## Syntax
```
visual="mask:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `mask-image: none` | No mask |
| `fade-y` | `mask-image: linear-gradient(to bottom, transparent, black 10%, black 90%, transparent)` | Vertical fade |
| `fade-x` | `mask-image: linear-gradient(to right, transparent, black 10%, black 90%, transparent)` | Horizontal fade |

## Examples

```html no-preview
<div visual="mask:fade-y">Faded edges</div>
```

## Preview

### Mask

`visual="mask:fade-y"` — Apply gradient mask to edges

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="bg:primary text:white rounded:small mask:none">none</div>
  <div space="p:medium" visual="bg:primary text:white rounded:small mask:fade-y">fade-y</div>
  <div space="p:medium" visual="bg:primary text:white rounded:small mask:fade-x">fade-x</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="mask:[value]"
```
