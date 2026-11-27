# Filter Saturate

Laraskan ketepuan

## Sintaks
```
visual="saturate:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `filter: saturate(0)` | Tidak tepu |
| `low` | `filter: saturate(0.5)` | Ketepuan rendah |
| `normal` | `filter: saturate(1)` | Ketepuan normal |
| `high` | `filter: saturate(1.5)` | Ketepuan tinggi |
| `vivid` | `filter: saturate(2)` | Sangat tepu |

## Contoh

```html no-preview
<img visual="saturate:vivid">Vivid colors</img>
```

## Pratonton

### Penapis Ketepuan

`visual="saturate:vivid"` — Laraskan ketepuan warna

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small saturate:none">none</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">normal</div>
  <div space="p:small" visual="bg:primary text:white rounded:small saturate:vivid">vivid</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="saturate:[value]"
```
