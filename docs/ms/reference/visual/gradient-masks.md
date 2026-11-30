# Gradient Masks

Topeng kecerunan yang boleh digabung: pudarkan mana-mana tepi, atau topeng dengan kecerunan linear, jejari dan kon. Lapisan bersilang, jadi ia boleh digabung

## Sintaks
```
visual="mask-{t|r|b|l|x|y}-{from|to}:[pos] mask-{linear|radial|conic}-{from|to}:[pos] …-color:[color] mask-linear:[deg] mask-radial-at:[position]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `mask-b-from` | `--ss-mask-bottom-from-position: 50%` | `mask-b-from:50` — Pudarkan tepi bawah dari 50% |
| `mask-x-to` | `--ss-mask-left-to-position: calc(0.25rem * 8); --ss-mask-right-to-position: …` | `mask-x-to:tw-8` — Pudarkan kedua-dua tepi mendatar |
| `mask-radial-from` | `--ss-mask-radial-from-position: 40%` | `mask-radial-from:40` — Vignet jejari |
| `mask-linear` | `--ss-mask-linear-position: 45deg` | `mask-linear:45` — Sudut topeng linear |
| `mask-conic-from` | `--ss-mask-conic-from-position: 75%` | `mask-conic-from:75` — Topeng kon (pai / kemajuan) |
| `mask-t-from-color` | `--ss-mask-top-from-color: …` | `mask-t-from-color:black/50` — Warna menetapkan alfa topeng |

## Contoh

```html no-preview
<img visual="mask-b-from:60 mask-b-to:100">
<div visual="mask-radial-from:30 mask-radial-to:80 mask-radial-at:top">Spotlight</div>
```

## Pratonton

### Topeng pudar tepi

`visual="mask-b-from:40"` — Topeng pudar tepi

```html
<div layout="flex" space="g:medium" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="w:tw-32 h:tw-24" visual="bg-image:gradient-to-r from:primary to:danger mask-b-from:40 rounded:small"></div>
  <div space="w:tw-32 h:tw-24" visual="bg:primary mask-radial-from:20 mask-radial-to:70 rounded:small"></div>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/mask-image)
