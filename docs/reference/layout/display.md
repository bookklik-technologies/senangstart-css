# Display

Control the display type of elements

## Syntax
```
layout="[display-value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `flex` | `display: flex` | Flexbox container |
| `inline-flex` | `display: inline-flex` | Inline flexbox container |
| `grid` | `display: grid` | Grid container |
| `inline-grid` | `display: inline-grid` | Inline grid container |
| `block` | `display: block` | Block element |
| `inline` | `display: inline` | Inline element |
| `inline-block` | `display: inline-block` | Inline block element |
| `table` | `display: table` | Table element |
| `table-row` | `display: table-row` | Table row element |
| `table-cell` | `display: table-cell` | Table cell element |
| `list-item` | `display: list-item` | List item element |
| `contents` | `display: contents` | Display contents only (no box) |
| `hidden` | `display: none` | Hidden element |

## Examples

```html no-preview
<div layout="flex">Flexbox container</div>
<div layout="grid">Grid container</div>
<div layout="table">Table container</div>
<div layout="hidden">Hidden element</div>
```

## Preview

### Flexbox Container

`layout="flex"` — Items arranged horizontally

```html
<div layout="flex row" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small">Item 1</span>
  <span space="p:small" visual="bg:primary text:white rounded:small">Item 2</span>
  <span space="p:small" visual="bg:primary text:white rounded:small">Item 3</span>
</div>
```

### Grid Container

`layout="grid"` — Items in a grid layout

```html
<div layout="grid grid-cols:3" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small text:center">1</span>
  <span space="p:small" visual="bg:primary text:white rounded:small text:center">2</span>
  <span space="p:small" visual="bg:primary text:white rounded:small text:center">3</span>
  <span space="p:small" visual="bg:primary text:white rounded:small text:center">4</span>
  <span space="p:small" visual="bg:primary text:white rounded:small text:center">5</span>
  <span space="p:small" visual="bg:primary text:white rounded:small text:center">6</span>
</div>
```
