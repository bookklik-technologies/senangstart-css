# User Select

Kawal pemilihan teks

## Sintaks
```
visual="select:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `user-select: none` | Halang pemilihan |
| `text` | `user-select: text` | Benarkan pemilihan teks |
| `all` | `user-select: all` | Pilih semua pada klik |
| `auto` | `user-select: auto` | Kelakuan lalai |

## Contoh

```html no-preview
<div visual="select:none">Cannot select this text</div>
```

## Pratonton

### Pemilihan Pengguna

`visual="select:none"` — Kawal sama ada teks boleh dipilih

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small select:none">none (try select)</div>
  <div space="p:small" visual="bg:success text:white rounded:small select:all">all (click to select)</div>
</div>
```
