# Color Scheme

Tetapkan skema warna pilihan

## Sintaks
```
visual="color-scheme:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `light` | `color-scheme: light` | Mod cerah |
| `dark` | `color-scheme: dark` | Mod gelap |
| `normal` | `color-scheme: normal` | Lalai sistem |

## Contoh

```html no-preview
<html visual="color-scheme:dark">Dark mode</html>
```

## Pratonton

### Skema Warna

`visual="color-scheme:dark"` — Kawalan borang asli mengikut skema yang ditetapkan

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
