# Transform Extras

Translate/skew kedua-dua paksi sekaligus, skala 3D, zum, transform-box dan set semula transform; semuanya bergabung dengan utiliti transform lain

## Sintaks
```
visual="translate:[value] skew:[deg] scale-z:[n] zoom:[n] transform-box:[box] transform-gpu | transform-cpu | transform-none | scale-3d"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `translate` | `--ss-translate-x: var(--tw-4); --ss-translate-y: var(--tw-4)` | `translate:tw-4` — Gerak pada kedua-dua paksi |
| `skew` | `--ss-skew-x: skewX(6deg); --ss-skew-y: skewY(6deg)` | `skew:6` — Condongkan kedua-dua paksi |
| `scale-z` | `--ss-scale-z: 1.5` | `scale-z:150` — Skala sepanjang Z |
| `zoom` | `zoom: 125%` | `zoom:125` — Zum CSS |
| `transform-gpu` | `transform: translateZ(0) …` | `transform-gpu` — Paksa komposit GPU |

## Contoh

```html no-preview
<div visual="translate:-half rotate:45">Centered diamond</div>
<div visual="hover:skew:3 transition:transform">Wobble</div>
```

## Pratonton

### Translate & skew

`visual="skew:6"` — Translate & skew

```html
<div layout="flex" space="g:big" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white skew:6 rounded:small">skew:6</div>
  <div space="p:small" visual="bg:primary text:white translate:tw-2 rotate:6 rounded:small">translate + rotate</div>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/translate)
