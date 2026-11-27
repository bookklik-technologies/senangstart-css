# Transform Rotate

Putar elemen

## Sintaks
```
visual="rotate:[degrees]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `0` | `transform: rotate(0deg)` | Tiada putaran |
| `45` | `transform: rotate(45deg)` | Putaran 45° |
| `90` | `transform: rotate(90deg)` | Putaran 90° |
| `180` | `transform: rotate(180deg)` | Putaran 180° |

## Contoh

```html no-preview
<div visual="rotate:45">Rotated 45 degrees</div>
```

## Pratonton

### Transformasi Putaran

`visual="rotate:45"` — Putar elemen mengikut darjah

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small rotate:0">0°</div>
  <div space="p:small" visual="bg:primary text:white rounded:small rotate:45">45°</div>
  <div space="p:small" visual="bg:primary text:white rounded:small rotate:90">90°</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="rotate:[degrees]"
```
