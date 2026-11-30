# Scroll Extras

Lebar, ruang dan warna bar skrol; paksi dan ketegasan scroll-snap yang boleh digabung; margin/padding skrol logik

## Sintaks
```
visual="scrollbar:[auto|thin|none] scrollbar-gutter:[auto|stable|both] scrollbar-thumb:[color] scrollbar-track:[color] snap-axis:[x|y|both|none] snap-mandatory | snap-proximity scroll-{m|p}-{s|e|bs|be}:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `scrollbar` | `scrollbar-width: thin` | `scrollbar:thin` — Bar skrol nipis |
| `scrollbar-thumb` | `--ss-scrollbar-thumb: var(--c-neutral-400); scrollbar-color: …` | `scrollbar-thumb:neutral-400` — Warna ibu jari |
| `snap-axis` | `scroll-snap-type: x var(--ss-scroll-snap-strictness, proximity)` | `snap-axis:x` — Snap pada x; tambah snap-mandatory untuk memaksa |

## Contoh

```html no-preview
<div visual="scrollbar:thin scrollbar-thumb:neutral-400 scrollbar-track:transparent">…</div>
<ul layout="flex" visual="snap-axis:x snap-mandatory">…</ul>
```

## Pratonton

### Bar skrol bergaya

`visual="scrollbar-thumb:primary"` — Bar skrol bergaya

```html
<div layout="flex overflow-x:auto" space="g:small" visual="scrollbar:thin scrollbar-thumb:primary snap-axis:x snap-mandatory bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">1</div>
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">2</div>
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">3</div>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/scroll-snap-type)
