# Outline

Tetapkan warna garis luar

## Sintaks
```
visual="outline:[color]/[opacity]"
```

## Contoh

```html no-preview
<button visual="focus:outline-w:regular focus:outline:primary">Focus outline</button>
<button visual="outline-w:regular outline:primary/50">50% opacity</button>
```

## Pratonton

### Garis Luar

`visual="outline:primary"` — Garis luar tidak mempengaruhi susun atur

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="outline:primary outline-w:regular bg:white dark:bg:neutral-800 rounded:small">outline:primary</button>
  <button space="p:small" visual="outline:danger outline-w:regular outline-style:dashed bg:white dark:bg:neutral-800 rounded:small">outline:danger</button>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="outline:[color]/[opacity]"
```
