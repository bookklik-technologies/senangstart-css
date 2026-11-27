# Backdrop Hue Rotate

Putar rona latar belakang

## Sintaks
```
visual="backdrop-hue-rotate:[degrees]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `0` | `backdrop-filter: hue-rotate(0deg)` | Tiada putaran |
| `90` | `backdrop-filter: hue-rotate(90deg)` | Putaran 90° |
| `180` | `backdrop-filter: hue-rotate(180deg)` | Putaran 180° |

## Contoh

```html no-preview
<div visual="backdrop-hue-rotate:90">Rotated hue backdrop</div>
```

## Pratonton

### Putaran Hue Latar Belakang

`visual="backdrop-hue-rotate:90"` — Setiap panel menapis imej di belakangnya

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-hue-rotate:0 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">0</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-hue-rotate:90 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">90</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-hue-rotate:180 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">180</span>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="backdrop-hue-rotate:[degrees]"
```
