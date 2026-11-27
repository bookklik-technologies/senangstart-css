# Scroll Padding

Tetapkan padding skrol untuk snap

## Sintaks
```
visual="scroll-p:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `scroll-p` | `scroll-padding: var(--s-{value})` | Semua sisi |
| `scroll-p-t` | `scroll-padding-top: var(--s-{value})` | Padding atas |
| `scroll-p-r` | `scroll-padding-right: var(--s-{value})` | Padding kanan |
| `scroll-p-b` | `scroll-padding-bottom: var(--s-{value})` | Padding bawah |
| `scroll-p-l` | `scroll-padding-left: var(--s-{value})` | Padding kiri |

## Contoh

```html no-preview
<div visual="scroll-p:big">Scroll padding</div>
```

## Pratonton

### Padding Tatal

`visual="scroll-p:big"` — Slaid yang melekat mengekalkan jarak dari tepi trek

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">scroll-p:big — snapped slides start 48px in</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x scroll-p:big bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start bg:danger text:white rounded:small">4</div>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="scroll-p:[value]"
```
