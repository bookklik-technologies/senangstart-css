# Backdrop Saturate

Laraskan ketepuan latar belakang

## Sintaks
```
visual="backdrop-saturate:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `backdrop-filter: saturate(0)` | Tidak tepu |
| `low` | `backdrop-filter: saturate(0.5)` | Ketepuan rendah |
| `normal` | `backdrop-filter: saturate(1)` | Ketepuan normal |
| `high` | `backdrop-filter: saturate(1.5)` | Ketepuan tinggi |
| `vivid` | `backdrop-filter: saturate(2)` | Sangat tepu |

## Contoh

```html no-preview
<div visual="backdrop-saturate:vivid">Vivid backdrop</div>
```

## Pratonton

### Ketepuan Latar Belakang

`visual="backdrop-saturate:vivid"` — Setiap panel menapis imej di belakangnya

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-pos:center rounded:medium">
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-saturate:none bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">none</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-saturate:normal bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">normal</span>
  </div>
  <div layout="flex items:end" space="w:[96px] h:[72px] p:tiny" visual="backdrop-saturate:vivid bg:white/10 border-w:thin border:white rounded:small">
    <span space="p-x:tiny" visual="bg:black/60 text:white text-size:mini rounded:small">vivid</span>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="backdrop-saturate:[value]"
```
