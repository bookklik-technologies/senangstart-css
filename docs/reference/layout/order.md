# Order

Control flex/grid item order

## Syntax
```
layout="order:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `first` | `order: -9999` | Move to first |
| `last` | `order: 9999` | Move to last |
| `none` | `order: 0` | Default order |
| `1-12` | `order: {n}` | Specific order |

## Examples

```html no-preview
<div layout="order:first">First item</div>
```

## Preview

### Reorder Items

`layout="order:1"` — Change visual order of flex items

```html
<div layout="flex" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="order:3" space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">A (order:3)</span>
  <span layout="order:1" space="p:small" visual="bg:primary text:white rounded:small">B (order:1)</span>
  <span layout="order:2" space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">C (order:2)</span>
</div>
```

### First and Last

`layout="order:first"` — Move items to start or end

```html
<div layout="flex" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="order:last" space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">First in DOM (order:last)</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">Middle</span>
  <span layout="order:first" space="p:small" visual="bg:primary text:white rounded:small">Last in DOM (order:first)</span>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
layout="order:[value]"
```
