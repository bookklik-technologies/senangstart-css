# Accent Color

Tetapkan warna aksen untuk kawalan borang

## Sintaks
```
visual="accent:[color]/[opacity]"
```

## Contoh

```html no-preview
<input type="checkbox" visual="accent:primary">Primary accent</input>
<input type="checkbox" visual="accent:primary/50">50% opacity</input>
```

## Pratonton

### Warna Aksen

`visual="accent:primary"` — Gaya kawalan borang asli (kotak semak, radio, julat)

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <input type="checkbox" checked visual="accent:primary" space="w:[20px] h:[20px]">
  <input type="radio" checked visual="accent:success" space="w:[20px] h:[20px]">
  <input type="range" visual="accent:secondary" space="w:[100px]">
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="accent:[color]/[opacity]"
```
