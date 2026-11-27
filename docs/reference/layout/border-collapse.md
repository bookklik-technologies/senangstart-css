# Border Collapse

Control table border collapse

## Syntax
```
layout="[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `collapse` | `border-collapse: collapse` | Collapse borders |
| `separate` | `border-collapse: separate` | Separate borders |

## Examples

```html no-preview
<table layout="collapse">Collapsed table</table>
```

## Preview

### Border Collapse

`layout="collapse"` — Table borders collapse into single lines

```html
<table layout="collapse" visual="border-w:thin border:neutral-300 dark:border:neutral-700" style="width: 100%;">
  <tbody>
    <tr>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white">A1</td>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white">A2</td>
    </tr>
    <tr>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white">B1</td>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white">B2</td>
    </tr>
  </tbody>
</table>
```

### Border Separate

`layout="separate"` — Table borders are separate (default)

```html
<table layout="separate" visual="border-w:thin border:neutral-300 dark:border:neutral-700" style="width: 100%; border-spacing: 4px;">
  <tbody>
    <tr>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white rounded:small">A1</td>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white rounded:small">A2</td>
    </tr>
    <tr>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white rounded:small">B1</td>
      <td space="p:small" visual="border-w:thin border:neutral-300 dark:border:neutral-700 bg:primary text:white rounded:small">B2</td>
    </tr>
  </tbody>
</table>
```
