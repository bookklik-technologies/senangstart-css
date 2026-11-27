# Text Color

Tetapkan warna teks

## Sintaks
```
visual="text:[color]/[opacity]"
```

## Contoh

```html no-preview
<div visual="text:white">White text</div>
<div visual="text:blue-500">Blue text</div>
<div visual="text:[#FF5733]">Custom color</div>
<div visual="text:primary/75">75% opacity text</div>
```

## Pratonton

### Warna Teks

`visual="text:primary"` — Tetapkan warna teks dari tema atau palet

```html
<div layout="flex" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="text:primary">Primary</span>
  <span visual="text:secondary">Secondary</span>
  <span visual="text:success">Success</span>
  <span visual="text:danger">Danger</span>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="text:[color]/[opacity]"
```
