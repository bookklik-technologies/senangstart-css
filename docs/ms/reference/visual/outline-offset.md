# Outline Offset

Tetapkan offset garis luar (jarak antara garis luar dan elemen)

## Sintaks
```
visual="outline-offset:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `outline-offset: var(--s-none)` | Tiada offset (0px) |
| `thin` | `outline-offset: var(--s-thin)` | Offset nipis (1px) |
| `small` | `outline-offset: var(--s-small)` | Offset kecil (4px) |
| `medium` | `outline-offset: var(--s-medium)` | Offset sederhana (16px) |

## Contoh

```html no-preview
<button visual="outline-w:regular outline:primary outline-offset:small">Offset outline</button>
```

## Pratonton

### Offset Garis Luar

`visual="outline-offset:small"` — Offset mewujudkan ruang antara garis luar dan elemen

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:none rounded:small">none</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:small rounded:small">small</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:medium rounded:small">medium</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="outline-offset:[value]"
```
