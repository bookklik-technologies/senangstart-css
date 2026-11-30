# Effect Colors

Warnakan semula bayang teks dan bayang jatuh (saiz mengekalkan ofset dan kabur)

## Sintaks
```
visual="text-shadow-color:[color] drop-shadow-color:[color]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `text-shadow-color` | `--ss-text-shadow-color: var(--c-primary)` | `text-shadow-color:primary` — text-shadow-color:primary |
| `drop-shadow-color` | `--ss-drop-shadow-color: color-mix(in srgb, black 25%, transparent)` | `drop-shadow-color:black/25` — drop-shadow-color:black/25 |

## Contoh

```html no-preview
<h1 visual="text-shadow:tw-lg text-shadow-color:primary/50">Glow</h1>
<img visual="drop-shadow:tw-xl drop-shadow-color:indigo-500/50">
```

## Pratonton

### Bayang teks berwarna

`visual="text-shadow-color:primary"` — Bayang teks berwarna

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p visual="text-size:huge font:bold text-shadow:tw-lg text-shadow-color:primary">Glow</p>
</div>
```
