# Border Collapse

Kawal runtuhan sempadan jadual

## Sintaks
```
layout="[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `collapse` | `border-collapse: collapse` | Runtuhkan sempadan |
| `separate` | `border-collapse: separate` | Asingkan sempadan |

## Contoh

```html no-preview
<table layout="collapse">Collapsed table</table>
```

## Pratonton

### Runtuh Sempadan

`layout="collapse"` — Sempadan jadual runtuh menjadi satu baris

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

### Asingkan Sempadan

`layout="separate"` — Sempadan jadual diasingkan (lalai)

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
