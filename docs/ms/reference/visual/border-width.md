# Border Width

Tetapkan lebar sempadan untuk semua sisi atau sisi tertentu

## Sintaks
```
visual="border-w:[value]" | visual="border-{t|b|l|r|x|y}-w:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `border-width: var(--s-none)` | Tiada sempadan (0px) |
| `thin` | `border-width: var(--s-thin)` | Sempadan nipis (1px) |
| `regular` | `border-width: var(--s-regular)` | Sempadan standard (2px) |
| `thick` | `border-width: var(--s-thick)` | Sempadan tebal (3px) |

## Contoh

```html no-preview
<div visual="border:gray-300 border-w:thin">Thin 1px border</div>
<div visual="border:gray-300 border-w:regular">Standard 2px border</div>
<div visual="border:gray-300 border-w:thick">Thick 3px border</div>
<div visual="border-b:primary border-b-w:regular">Bottom border only</div>
<div visual="border-x:primary border-x-w:thin">Horizontal borders</div>
```

## Pratonton

### Lebar Sempadan

`visual="border-w:regular"` — Pilihan lebar sempadan berbeza

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="border:neutral-500 border-w:thin rounded:small bg:white dark:bg:neutral-800">thin</div>
  <div space="p:medium" visual="border:neutral-500 border-w:regular rounded:small bg:white dark:bg:neutral-800">regular</div>
  <div space="p:medium" visual="border:neutral-500 border-w:thick rounded:small bg:white dark:bg:neutral-800">thick</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="border-w:[value]"
visual="border-{t|b|l|r|x|y}-w:[value]"
```
