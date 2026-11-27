# Backdrop Invert

Songsangkan warna latar belakang

## Sintaks
```
visual="backdrop-invert:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `backdrop-filter: invert(0%)` | Tiada penyongsangan |
| `partial` | `backdrop-filter: invert(50%)` | 50% penyongsangan |
| `full` | `backdrop-filter: invert(100%)` | Penyongsangan penuh |

## Contoh

```html no-preview
<div visual="backdrop-invert:full">Inverted backdrop</div>
```

## Pratonton

### Songsang Latar Belakang

`visual="backdrop-invert:full"` — Setiap panel menapis imej di belakangnya

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-invert:none bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">none</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-invert:partial bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">partial</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-invert:full bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">full</span>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="backdrop-invert:[value]"
```
