# Transform Scale

Skala elemen

## Sintaks
```
visual="scale:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `0` | `transform: scale(0)` | Skala ke 0 |
| `50` | `transform: scale(0.5)` | Skala ke 50% |
| `75` | `transform: scale(0.75)` | Skala ke 75% |
| `100` | `transform: scale(1)` | Skala normal |
| `110` | `transform: scale(1.1)` | Skala ke 110% |
| `125` | `transform: scale(1.25)` | Skala ke 125% |
| `150` | `transform: scale(1.5)` | Skala ke 150% |

## Contoh

```html no-preview
<div visual="transition:transform hover:scale:110">Hover to grow</div>
```

## Pratonton

### Transformasi Skala

`visual="scale:75"` — Skala elemen ke atas atau ke bawah

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small scale:75">75%</div>
  <div space="p:small" visual="bg:primary text:white rounded:small scale:100">100%</div>
  <div space="p:small" visual="bg:primary text:white rounded:small scale:125">125%</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="scale:[value]"
```
