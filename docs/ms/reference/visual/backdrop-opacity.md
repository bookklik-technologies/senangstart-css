# Backdrop Opacity

Tetapkan kelegapan latar belakang

## Sintaks
```
visual="backdrop-opacity:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `0` | `backdrop-filter: opacity(0)` | Lutsinar |
| `50` | `backdrop-filter: opacity(0.5)` | 50% kelegapan |
| `100` | `backdrop-filter: opacity(1)` | Sepenuhnya legap |

## Contoh

```html no-preview
<div visual="backdrop-opacity:50">Semi-transparent backdrop</div>
```

## Pratonton

### Kelegapan Latar Belakang

`visual="backdrop-opacity:50"` — Setiap panel menapis imej di belakangnya

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-opacity:0 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">0</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-opacity:50 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">50</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-opacity:100 bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">100</span>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="backdrop-opacity:[value]"
```
