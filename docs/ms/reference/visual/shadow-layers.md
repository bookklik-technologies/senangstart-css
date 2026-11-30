# Shadow Layers

Warnakan semula bayang dan tambah bayang dalam / cincin dalam. Semua utiliti box-shadow (shadow, inset-shadow, ring, ring-offset, inset-ring) bertindan dan tidak saling menimpa

## Sintaks
```
visual="shadow-color:[color] inset-shadow:[size] inset-shadow-color:[color] inset-ring:[width] inset-ring-color:[color]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `shadow-color` | `--ss-shadow-color: color-mix(in srgb, var(--c-primary) 50%, transparent)` | `shadow-color:primary/50` — Warnakan bayang elemen |
| `inset-shadow` | `--ss-inset-shadow: inset 0 2px 4px rgb(0 0 0 / 0.05)` | `inset-shadow:tw-sm` — Bayang dalam (tw-2xs, tw-xs, tw-sm, small, medium, big) |
| `inset-ring` | `--ss-inset-ring-shadow: inset 0 0 0 1px var(--ss-inset-ring-color, currentcolor)` | `inset-ring:thin` — Cincin dalam (sebarang nombor = px) |

## Contoh

```html no-preview
<div visual="shadow:big shadow-color:primary/40 ring:thin ring-color:primary">Glow card</div>
<input visual="inset-shadow:tw-xs inset-ring:thin inset-ring-color:neutral-300">
```

## Pratonton

### Bayang bertindan

`visual="shadow-color:primary/40"` — Bayang bertindan

```html
<div layout="flex" space="g:big" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="bg:white shadow:big shadow-color:primary/40 ring:thin ring-color:primary rounded:medium">shadow + ring</div>
  <div space="p:medium" visual="bg:white inset-shadow:tw-sm inset-ring:thin inset-ring-color:neutral-300 rounded:medium">inset</div>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/box-shadow)
