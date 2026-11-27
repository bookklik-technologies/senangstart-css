# Backdrop Sepia

Terapkan sepia pada latar belakang

## Sintaks
```
visual="backdrop-sepia:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `backdrop-filter: sepia(0%)` | Tiada sepia |
| `partial` | `backdrop-filter: sepia(50%)` | 50% sepia |
| `full` | `backdrop-filter: sepia(100%)` | Sepia penuh |

## Contoh

```html no-preview
<div visual="backdrop-sepia:full">Vintage backdrop</div>
```

## Pratonton

### Sepia Latar Belakang

`visual="backdrop-sepia:full"` — Setiap panel menapis imej di belakangnya

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-sepia:none bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">none</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-sepia:partial bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">partial</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-sepia:full bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">full</span>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="backdrop-sepia:[value]"
```
