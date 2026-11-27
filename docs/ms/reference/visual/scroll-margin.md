# Scroll Margin

Tetapkan margin skrol untuk snap

## Sintaks
```
visual="scroll-m:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `scroll-m` | `scroll-margin: var(--s-{value})` | Semua sisi |
| `scroll-m-t` | `scroll-margin-top: var(--s-{value})` | Margin atas |
| `scroll-m-r` | `scroll-margin-right: var(--s-{value})` | Margin kanan |
| `scroll-m-b` | `scroll-margin-bottom: var(--s-{value})` | Margin bawah |
| `scroll-m-l` | `scroll-margin-left: var(--s-{value})` | Margin kiri |

## Contoh

```html no-preview
<div visual="scroll-m:medium">Scroll margin</div>
```

## Pratonton

### Margin Tatal

`visual="scroll-m:big"` — Setiap slaid menyimpan ruang tambahan apabila melekat

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">scroll-m:big — snapped slides start 48px in</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:danger text:white rounded:small">4</div>
  </div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="scroll-m:[value]"
```
