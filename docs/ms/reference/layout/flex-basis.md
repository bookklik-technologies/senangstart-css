# Flex Basis

Tetapkan saiz awal item flex

## Sintaks
```
layout="basis:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `flex-basis: auto` | Asas automatik |
| `0` | `flex-basis: 0` | Asas sifar |

## Contoh

```html no-preview
<div layout="basis:[200px]">200px basis</div>
```

## Pratonton

### Asas Tetap

`layout="basis:[100px]"` — Item dengan saiz asas berbeza

```html
<div layout="flex" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="basis:[100px]" space="p:small" visual="bg:primary text:white rounded:small text:center">100px</span>
  <span layout="basis:[150px]" space="p:small" visual="bg:primary text:white rounded:small text:center">150px</span>
  <span layout="basis:auto" space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">auto</span>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
layout="basis:[value]"
```
