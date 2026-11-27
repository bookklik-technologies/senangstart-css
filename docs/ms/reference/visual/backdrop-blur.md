# Backdrop Blur

Kaburkan latar belakang

## Sintaks
```
visual="backdrop-blur:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `backdrop-filter: blur(0)` | Tiada kabur |
| `tiny` | `backdrop-filter: blur(2px)` | Kabur kecil |
| `small` | `backdrop-filter: blur(4px)` | Kabur kecil |
| `medium` | `backdrop-filter: blur(8px)` | Kabur sederhana |
| `big` | `backdrop-filter: blur(12px)` | Kabur besar |
| `giant` | `backdrop-filter: blur(24px)` | Kabur gergasi |
| `vast` | `backdrop-filter: blur(48px)` | Kabur luas |

## Contoh

```html no-preview
<div visual="backdrop-blur:medium bg:[rgba(255,255,255,0.5)]">Frosted glass</div>
```

## Pratonton

### Kabur Latar Belakang

`visual="backdrop-blur:medium"` — Mencipta kesan kaca beku pada kandungan di belakang elemen

```html
<div layout="flex:center" space="p:large" visual="bg-image:gradient-to-br from:blue-500 to:violet-500 rounded:medium">
  <div space="p:medium" visual="backdrop-blur:medium bg:[rgba(255,255,255,0.2)] rounded:small">
    <span visual="text:white">Frosted Glass</span>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="backdrop-blur:[value]"
```
