# Fill

Set SVG fill color

## Syntax
```
visual="fill:[color]/[opacity]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `fill: none` | No fill |
| `current` | `fill: currentColor` | Current color |

## Examples

```html no-preview
<svg visual="fill:primary">...</svg>
<svg visual="fill:primary/50">...</svg>
```

## Preview

### SVG Fill

`visual="fill:primary"` — Fill SVG elements with color

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <svg visual="fill:primary" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
  <svg visual="fill:danger" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
  <svg visual="fill:success" width="40" height="40" viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/></svg>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="fill:[color]/[opacity]"
```
