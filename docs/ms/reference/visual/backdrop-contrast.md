# Backdrop Contrast

Laraskan kontras latar belakang

## Sintaks
```
visual="backdrop-contrast:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `low` | `backdrop-filter: contrast(0.5)` | Kontras rendah |
| `reduced` | `backdrop-filter: contrast(0.75)` | Kontras dikurangkan |
| `normal` | `backdrop-filter: contrast(1)` | Kontras normal |
| `high` | `backdrop-filter: contrast(1.25)` | Kontras tinggi |
| `max` | `backdrop-filter: contrast(1.5)` | Kontras maksimum |

## Contoh

```html no-preview
<div visual="backdrop-contrast:high">High contrast backdrop</div>
```

## Pratonton

### Kontras Latar Belakang

`visual="backdrop-contrast:max"` — Setiap panel menapis imej di belakangnya

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-contrast:low bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">low</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-contrast:normal bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">normal</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-contrast:max bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">max</span>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="backdrop-contrast:[value]"
```
