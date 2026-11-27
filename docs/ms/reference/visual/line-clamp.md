# Line Clamp

Hadkan teks kepada bilangan baris tertentu

## Sintaks
```
visual="line-clamp:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `1` | `overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | Satu baris |
| `2` | `overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | Dua baris |
| `3` | `overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | Tiga baris |
| `none` | `overflow: visible; display: block; -webkit-box-orient: horizontal; -webkit-line-clamp: none` | Tiada had |

## Contoh

```html no-preview
<p visual="line-clamp:3">Text limited to 3 lines...</p>
```

## Pratonton

### Had Baris

`visual="line-clamp:2"` — Potong teks selepas bilangan baris tertentu

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small w:[220px]" visual="bg:primary text:white rounded:small">
    <p space="m:none" visual="line-clamp:1">line-clamp:1 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
  <div space="p:small w:[220px]" visual="bg:success text:white rounded:small">
    <p space="m:none" visual="line-clamp:2">line-clamp:2 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
  <div space="p:small w:[220px]" visual="bg:warning text:black rounded:small">
    <p space="m:none" visual="line-clamp:3">line-clamp:3 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="line-clamp:[value]"
```
