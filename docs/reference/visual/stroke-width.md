# Stroke Width

Set SVG stroke width

## Syntax
```
visual="stroke-w:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `0` | `stroke-width: 0` | No stroke |
| `1` | `stroke-width: 1px` | 1px stroke |
| `2` | `stroke-width: 2px` | 2px stroke |

## Examples

```html no-preview
<svg visual="stroke:black stroke-w:2">...</svg>
```

## Preview

### Stroke Width

`visual="stroke-w:2"` — Control SVG stroke thickness

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <svg visual="stroke:primary fill:none stroke-w:1" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
  <svg visual="stroke:primary fill:none stroke-w:2" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
  <svg visual="stroke:primary fill:none stroke-w:3" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="stroke-w:[value]"
```
