# Pointer Events

Control pointer events

## Syntax
```
visual="pointer-events:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `pointer-events: none` | Ignore pointer events |
| `auto` | `pointer-events: auto` | Normal pointer events |

## Examples

```html no-preview
<div visual="pointer-events:none">Click through</div>
```

## Preview

### Pointer Events

`visual="pointer-events:none"` — Make elements click-through or interactive

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small pointer-events:auto">auto (clickable)</div>
  <div space="p:small" visual="bg:neutral-400 text:white rounded:small pointer-events:none">none (click-through)</div>
</div>
```
