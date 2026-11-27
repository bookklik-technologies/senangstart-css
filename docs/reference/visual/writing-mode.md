# Writing Mode

Set writing direction for RTL/vertical text

## Syntax
```
visual="writing-mode:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `horizontal-tb` | `writing-mode: horizontal-tb` | Left to right |
| `vertical-rl` | `writing-mode: vertical-rl` | Top to bottom RTL |
| `vertical-lr` | `writing-mode: vertical-lr` | Top to bottom LTR |
| `sideways-rl` | `writing-mode: sideways-rl` | Sideways RTL |
| `sideways-lr` | `writing-mode: sideways-lr` | Sideways LTR |

## Examples

```html no-preview
<div visual="writing-mode:vertical-rl">Vertical text</div>
<div visual="writing-mode:horizontal-tb">Horizontal text</div>
```

## Preview

### Writing Mode

`visual="writing-mode:vertical-rl"` — Lay text out horizontally or in vertical lines

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="writing-mode:horizontal-tb bg:primary text:white rounded:small">writing-mode:horizontal-tb</div>
  <div space="p:small" visual="writing-mode:vertical-rl bg:primary text:white rounded:small">writing-mode:vertical-rl</div>
  <div space="p:small" visual="writing-mode:vertical-lr bg:primary text:white rounded:small">writing-mode:vertical-lr</div>
</div>
```
