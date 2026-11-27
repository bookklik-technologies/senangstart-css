# Color Scheme

Set preferred color scheme

## Syntax
```
visual="color-scheme:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `light` | `color-scheme: light` | Light mode |
| `dark` | `color-scheme: dark` | Dark mode |
| `normal` | `color-scheme: normal` | System default |

## Examples

```html no-preview
<html visual="color-scheme:dark">Dark mode</html>
```

## Preview

### Color Scheme

`visual="color-scheme:dark"` — Native form controls follow the declared scheme

```html
<div layout="grid grid-cols:2" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex col" space="g:small p:medium" visual="color-scheme:light bg:white text:neutral-900 rounded:small">
    <strong>color-scheme:light</strong>
    <label><input type="checkbox" checked> Checkbox</label>
    <select><option>Select</option></select>
    <input type="range">
  </div>
  <div layout="flex col" space="g:small p:medium" visual="color-scheme:dark bg:neutral-900 text:white rounded:small">
    <strong>color-scheme:dark</strong>
    <label><input type="checkbox" checked> Checkbox</label>
    <select><option>Select</option></select>
    <input type="range">
  </div>
</div>
```
