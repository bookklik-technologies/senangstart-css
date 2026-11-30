# Display Extended

Jenis paparan tambahan: flow-root (konteks pemformatan blok baharu) dan bahagian jadual yang lain

## Sintaks
```
layout="flow-root | inline-table | table-caption | table-column | table-column-group | table-header-group | table-row-group | table-footer-group"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `inline-table` | `display: inline-table` | inline-table |
| `table-caption` | `display: table-caption` | table-caption |
| `table-column` | `display: table-column` | table-column |
| `table-column-group` | `display: table-column-group` | table-column-group |
| `table-footer-group` | `display: table-footer-group` | table-footer-group |
| `table-header-group` | `display: table-header-group` | table-header-group |
| `table-row-group` | `display: table-row-group` | table-row-group |
| `flow-root` | `display: flow-root` | flow-root |

## Contoh

```html no-preview
<div layout="flow-root">Contains its floats</div>
<thead layout="table-header-group">…</thead>
```

## Pratonton

### flow-root

`layout="flow-root"` — flow-root

```html
<div layout="flow-root" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="float:left" space="p:small m-r:small" visual="bg:primary text:white rounded:small">float</div>
  <p>The flow-root parent grows to contain its float.</p>
</div>
```
