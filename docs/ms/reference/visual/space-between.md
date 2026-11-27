# Space Between

Tambah ruang antara anak langsung (margin pada setiap anak selepas yang pertama)

## Sintaks
```
visual="space-x:[value]" or visual="space-y:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `space-x` | `margin-left: var(--s-{value})` | Ruang mendatar antara anak |
| `space-y` | `margin-top: var(--s-{value})` | Ruang menegak antara anak |

## Nilai Skala

`none`, `tiny`, `small`, `medium`, `large`, `big`, `giant`

## Contoh

```html no-preview
<ul visual="space-y:small"><li>a</li><li>b</li></ul>
<nav layout="flex" visual="space-x:medium">…</nav>
```

## Pratonton

### Ruang Menegak Antara

`visual="space-y:small"` — Setiap anak selepas yang pertama menerima margin atas

```html
<div visual="space-y:small" space="p:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small">First</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">Second</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">Third</div>
</div>
```

### Ruang Mendatar Antara

`visual="space-x:medium"` — Jarakkan anak sebaris tanpa menggunakan gap

```html
<div layout="flex" visual="space-x:medium">
  <span space="p:small" visual="bg:success text:white rounded:small">One</span>
  <span space="p:small" visual="bg:success text:white rounded:small">Two</span>
  <span space="p:small" visual="bg:success text:white rounded:small">Three</span>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="space-x:[value]"
visual="space-y:[value]"
```
