# Transform Skew

Condongkan elemen

## Sintaks
```
visual="skew-x:[degrees]" or visual="skew-y:[degrees]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `0` | `transform: skewX(0deg)` | Tiada condong |
| `3` | `transform: skewX(3deg)` | Condong 3° |
| `6` | `transform: skewX(6deg)` | Condong 6° |
| `12` | `transform: skewX(12deg)` | Condong 12° |

## Contoh

```html no-preview
<div visual="skew-x:6">Skewed element</div>
```

## Pratonton

### Transformasi Condong

`visual="skew-x:6"` — Condongkan elemen sepanjang paksi

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small skew-x:0">0°</div>
  <div space="p:small" visual="bg:primary text:white rounded:small skew-x:6">6°</div>
  <div space="p:small" visual="bg:primary text:white rounded:small skew-x:12">12°</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="skew-x:[degrees]"
visual="skew-y:[degrees]"
```
