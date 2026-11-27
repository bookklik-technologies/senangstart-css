# Transform Translate Z

Alihkan elemen sepanjang paksi Z (kedalaman) dalam ruang 3D

## Sintaks
```
visual="translate-z:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `0` | `transform: translateZ(0)` | Tiada alihan Z |
| `near` | `transform: translateZ(50px)` | Alih dekat (ke hadapan) |
| `far` | `transform: translateZ(-50px)` | Alih jauh (ke belakang) |

## Contoh

```html no-preview
<div visual="perspective:normal"><div visual="translate-z:near">Closer</div></div>
```

## Pratonton

### Alih Z (Kedalaman 3D)

`visual="translate-z:near"` — Alihkan elemen ke hadapan atau belakang dalam ruang 3D

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">translate-z:far</span>
    <div space="p:medium" visual="perspective:near">
      <div space="p:small" visual="bg:primary text:white rounded:small translate-z:far">far</div>
    </div>
  </div>
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">translate-z:0</span>
    <div space="p:medium" visual="perspective:near">
      <div space="p:small" visual="bg:success text:white rounded:small translate-z:0">0</div>
    </div>
  </div>
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">translate-z:near</span>
    <div space="p:medium" visual="perspective:near">
      <div space="p:small" visual="bg:warning text:black rounded:small translate-z:near">near</div>
    </div>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="translate-z:[value]"
```
