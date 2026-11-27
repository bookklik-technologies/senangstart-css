# Text Decoration Color

Tetapkan warna hiasan teks

## Sintaks
```
visual="decoration:[color]/[opacity]"
```

## Contoh

```html no-preview
<span visual="underline decoration:primary">Colored underline</span>
<span visual="underline decoration:[#FF5733]">Custom color</span>
<span visual="underline decoration:primary/50">50% opacity underline</span>
```

## Pratonton

### Warna Hiasan

`visual="decoration:primary"` — Tetapkan warna garis bawah/atas teks

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="underline decoration:primary text-size:big">primary underline</span>
  <span visual="line-through decoration:danger text-size:big">danger strikethrough</span>
  <span visual="underline decoration:success text-size:big">success underline</span>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="decoration:[color]/[opacity]"
```
