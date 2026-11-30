# Screen Reader

Hide an element visually while keeping it available to screen readers

## Syntax
```
layout="sr-only | not-sr-only"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `sr-only` | `position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border-width: 0` | Visually hidden, still announced |
| `not-sr-only` | `position: static; width: auto; height: auto; padding: 0; margin: 0; overflow: visible; clip-path: none; white-space: normal` | Undo sr-only (e.g. on focus) |

## Examples

```html no-preview
<a layout="sr-only focus:not-sr-only" href="#main">Skip to content</a>
```

## Preview

### Screen-reader only

`layout="sr-only"` — Screen-reader only

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded:small">♥ <span layout="sr-only">Add to favourites</span></button>
</div>
```
