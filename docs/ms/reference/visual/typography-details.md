# Typography Details

Regangan fon, ciri OpenType, saiz tab, imej penanda senarai, pembalutan limpahan dan glif pecahan

## Sintaks
```
visual="font-stretch:[value] font-features:[value] tab-size:[n] list-image:[url] wrap-anywhere diagonal-fractions"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `font-stretch` | `font-stretch: condensed` | `font-stretch:condensed` — Kata kunci atau peratusan (font-stretch:75) |
| `font-features` | `font-feature-settings: "smcp"` | `font-features:["smcp"]` — Tetapan ciri OpenType |
| `font-family` | `font-family: Inter,sans-serif` | `font-family:[Inter,sans-serif]` — Sebarang tindanan fon |
| `tab-size` | `tab-size: 4` | `tab-size:4` — Lebar aksara tab |
| `list-image` | `list-style-image: url(/check.svg)` | `list-image:[url(/check.svg)]` — Penanda senarai imej |
| `wrap-anywhere` | `overflow-wrap: anywhere` | `wrap-anywhere` — Pecahkan perkataan panjang di mana-mana |
| `diagonal-fractions` | `font-variant-numeric: diagonal-fractions` | `diagonal-fractions` — 1/2 → ½ (juga stacked-fractions) |

## Contoh

```html no-preview
<p visual="font-stretch:condensed wrap-anywhere">Supercalifragilistic</p>
<span visual="diagonal-fractions">1/2</span>
```

## Pratonton

### Butiran tipografi

`visual="diagonal-fractions"` — Butiran tipografi

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p visual="diagonal-fractions">1/2 3/4</p>
  <p visual="wrap-anywhere font-stretch:condensed">Pneumonoultramicroscopicsilicovolcanoconiosis</p>
</div>
```
