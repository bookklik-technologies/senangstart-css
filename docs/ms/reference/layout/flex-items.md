# Flex Items

Kawal kelakuan kembang dan kecil flex

## Sintaks
```
layout="[flex-item-value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `grow` | `flex-grow: 1` | Benarkan item berkembang |
| `grow-0` | `flex-grow: 0` | Halang perkembangan |
| `shrink` | `flex-shrink: 1` | Benarkan item mengecil |
| `shrink-0` | `flex-shrink: 0` | Halang pengecilan |

## Contoh

```html no-preview
<div layout="grow">Growing item</div>
```

## Pratonton

### Kembang Flex

`layout="grow"` — Item tengah berkembang untuk mengisi ruang kosong

```html
<div layout="flex" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">Fixed</span>
  <span layout="grow" space="p:small" visual="bg:primary text:white rounded:small text:center">Grows</span>
  <span space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">Fixed</span>
</div>
```

### Kecil Flex

`layout="shrink"` — Item mengecil apabila ruang terhad

```html
<div layout="flex" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium" style="max-width: 250px;">
  <span layout="shrink-0" space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">No Shrink</span>
  <span layout="shrink" space="p:small" visual="bg:primary text:white rounded:small">Can Shrink</span>
</div>
```
