# Fragmentation

Kawal pemisah halaman/lajur dan cara hiasan kotak dipaparkan merentasi serpihan

## Sintaks
```
layout="break-before:[value] break-after:[value] break-inside:[value] box-decoration:[slice|clone]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `break-before` | `break-before: page` | `break-before:page` — break-before:page / break-after:page |
| `break-inside` | `break-inside: avoid` | `break-inside:avoid` — break-inside:avoid mengekalkan blok bersama |
| `box-decoration` | `box-decoration-break: clone` | `box-decoration:clone` — box-decoration:clone mengulang padding/sempadan setiap baris |

## Contoh

```html no-preview
<section layout="print:break-before:page">Chapter</section>
<figure layout="break-inside:avoid">…</figure>
```

## Pratonton

### Pemisah serpihan

`layout="box-decoration:clone"` — Pemisah serpihan

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="box-decoration:clone" space="p-x:small" visual="bg:primary text:white rounded:small leading:loose">box-decoration:clone keeps padding and radius on every wrapped line of this inline text</span>
</div>
```
