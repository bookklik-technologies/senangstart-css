# Forced Color Adjust

Control forced colors mode behavior

## Syntax
```
visual="forced-color:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `auto` | `forced-color-adjust: auto` | Auto adjust |
| `none` | `forced-color-adjust: none` | No adjustment |

## Examples

```html no-preview
<div visual="forced-color:none">Preserve colors in high contrast</div>
```

## Preview

### Forced Color Adjust

`visual="forced-color:none"` — Differences appear in forced-colours modes such as Windows contrast themes

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="forced-color:auto bg:primary text:white rounded:small">forced-color:auto</div>
  <div space="p:small" visual="forced-color:none bg:primary text:white rounded:small">forced-color:none</div>
</div>
```
