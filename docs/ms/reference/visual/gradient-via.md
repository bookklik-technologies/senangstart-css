# Gradient Via

Tetapkan warna tengah gradien

## Sintaks
```
visual="via:[color]/[opacity]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `purple-500` | `--tw-gradient-via: var(--c-purple-500); --tw-gradient-stops: var(--tw-gradient-from), var(--tw-gradient-via), var(--tw-gradient-to)` | Melalui ungu |

## Contoh

```html no-preview
<div visual="bg-image:gradient-to-r from:blue-500 via:purple-500 to:pink-500">Three-color gradient</div>
```

## Pratonton

### Pertengahan Gradien

`visual="via:purple-500"` — Tambah hentian warna tengah pada gradien

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="bg-image:gradient-to-r from:blue-500 via:purple-500 to:pink-500 text:white rounded:small">from:blue via:purple to:pink</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="via:[color]/[opacity]"
```
