# Display Extended

Additional display types: flow-root (new block formatting context) and the remaining table parts

## Syntax
```
layout="flow-root | inline-table | table-caption | table-column | table-column-group | table-header-group | table-row-group | table-footer-group"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `inline-table` | `display: inline-table` | inline-table |
| `table-caption` | `display: table-caption` | table-caption |
| `table-column` | `display: table-column` | table-column |
| `table-column-group` | `display: table-column-group` | table-column-group |
| `table-footer-group` | `display: table-footer-group` | table-footer-group |
| `table-header-group` | `display: table-header-group` | table-header-group |
| `table-row-group` | `display: table-row-group` | table-row-group |
| `flow-root` | `display: flow-root` | flow-root |

## Examples

```html no-preview
<div layout="flow-root">Contains its floats</div>
<thead layout="table-header-group">…</thead>
```

## Preview

### flow-root

`layout="flow-root"` — flow-root

```html
<div layout="flow-root" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="float:left" space="p:small m-r:small" visual="bg:primary text:white rounded:small">float</div>
  <p>The flow-root parent grows to contain its float.</p>
</div>
```
