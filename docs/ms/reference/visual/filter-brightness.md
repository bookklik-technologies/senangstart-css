# Filter Brightness

Laraskan kecerahan

## Sintaks
```
visual="brightness:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `dim` | `filter: brightness(0.5)` | 50% kecerahan |
| `dark` | `filter: brightness(0.75)` | 75% kecerahan |
| `normal` | `filter: brightness(1)` | Kecerahan normal |
| `bright` | `filter: brightness(1.25)` | 125% kecerahan |
| `vivid` | `filter: brightness(1.5)` | 150% kecerahan |

## Contoh

```html no-preview
<img visual="brightness:bright">Brighter image</img>
```

## Pratonton

### Penapis Kecerahan

`visual="brightness:bright"` — Laraskan kecerahan elemen

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small brightness:dim">dim</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">normal</div>
  <div space="p:small" visual="bg:primary text:white rounded:small brightness:vivid">vivid</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="brightness:[value]"
```
