# Border Spacing

Control spacing between table borders

## Syntax
```
layout="border-spacing:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `border-spacing` | `border-spacing: {value}` | All spacing |
| `border-spacing-x` | `border-spacing: {value} 0` | Horizontal spacing |
| `border-spacing-y` | `border-spacing: 0 {value}` | Vertical spacing |

## Examples

```html no-preview
<table layout="separate border-spacing:small">Spaced</table>
```

## Preview

### Border Spacing

`layout="border-spacing:small"` — Space between table cell borders

```html
<table layout="separate border-spacing:small" style="width: 100%;">
  <tbody>
    <tr>
      <td space="p:small" visual="bg:primary text:white rounded:small">A1</td>
      <td space="p:small" visual="bg:primary text:white rounded:small">A2</td>
    </tr>
    <tr>
      <td space="p:small" visual="bg:primary text:white rounded:small">B1</td>
      <td space="p:small" visual="bg:primary text:white rounded:small">B2</td>
    </tr>
  </tbody>
</table>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
layout="border-spacing:[value]"
```
