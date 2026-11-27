# Border Spacing

Kawal jarak antara sempadan jadual

## Sintaks
```
layout="border-spacing:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `border-spacing` | `border-spacing: {value}` | Semua jarak |
| `border-spacing-x` | `border-spacing: {value} 0` | Jarak mendatar |
| `border-spacing-y` | `border-spacing: 0 {value}` | Jarak menegak |

## Contoh

```html no-preview
<table layout="separate border-spacing:small">Spaced</table>
```

## Pratonton

### Jarak Sempadan

`layout="border-spacing:small"` — Jarak antara sempadan sel jadual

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

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
layout="border-spacing:[value]"
```
