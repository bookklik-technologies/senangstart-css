# Justify Items

Align grid items on inline axis

## Syntax
```
layout="justify-items:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `start` | `justify-items: start` | Start alignment |
| `end` | `justify-items: end` | End alignment |
| `center` | `justify-items: center` | Center alignment |
| `stretch` | `justify-items: stretch` | Stretch items |

## Examples

```html no-preview
<div layout="grid justify-items:center">Centered items</div>
```

## Preview

### Justify Items Center

`layout="justify-items:center"` — Center all grid items horizontally within their cells

```html
<div layout="grid grid-cols:3 justify-items:center" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small">1</span>
  <span space="p:small" visual="bg:primary text:white rounded:small">2</span>
  <span space="p:small" visual="bg:primary text:white rounded:small">3</span>
</div>
```
