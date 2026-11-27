# Letter Spacing

Tetapkan jarak huruf

## Sintaks
```
visual="tracking:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `tighter` | `letter-spacing: -0.05em` | Jarak lebih ketat |
| `tight` | `letter-spacing: -0.025em` | Jarak ketat |
| `normal` | `letter-spacing: 0` | Jarak normal |
| `wide` | `letter-spacing: 0.025em` | Jarak luas |
| `wider` | `letter-spacing: 0.05em` | Jarak lebih luas |
| `widest` | `letter-spacing: 0.1em` | Jarak paling luas |

## Contoh

```html no-preview
<div visual="tracking:wide">Wide tracking</div>
```

## Pratonton

### Jarak Huruf

`visual="tracking:wide"` — Laraskan jarak antara aksara

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="tracking:tighter">tighter spacing</span>
  <span visual="tracking:normal">normal spacing</span>
  <span visual="tracking:widest">widest spacing</span>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="tracking:[value]"
```
