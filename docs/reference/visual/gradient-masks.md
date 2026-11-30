# Gradient Masks

Composable gradient masks: fade any edge, or mask with linear, radial and conic gradients. Layers intersect, so they combine

## Syntax
```
visual="mask-{t|r|b|l|x|y}-{from|to}:[pos] mask-{linear|radial|conic}-{from|to}:[pos] …-color:[color] mask-linear:[deg] mask-radial-at:[position]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `mask-b-from` | `--ss-mask-bottom-from-position: 50%` | `mask-b-from:50` — Fade out the bottom edge from 50% (numbers are %, tw-N is spacing) |
| `mask-x-to` | `--ss-mask-left-to-position: calc(0.25rem * 8); --ss-mask-right-to-position: …` | `mask-x-to:tw-8` — Fade both horizontal edges |
| `mask-radial-from` | `--ss-mask-radial-from-position: 40%` | `mask-radial-from:40` — Radial vignette (shape: mask-radial-shape, size: mask-radial-size, position: mask-radial-at) |
| `mask-linear` | `--ss-mask-linear-position: 45deg` | `mask-linear:45` — Angle of the linear mask (use with mask-linear-from/to) |
| `mask-conic-from` | `--ss-mask-conic-from-position: 75%` | `mask-conic-from:75` — Conic mask (pie / progress) |
| `mask-t-from-color` | `--ss-mask-top-from-color: …` | `mask-t-from-color:black/50` — Colours set the mask alpha (black = visible) |

## Examples

```html no-preview
<img visual="mask-b-from:60 mask-b-to:100">
<div visual="mask-radial-from:30 mask-radial-to:80 mask-radial-at:top">Spotlight</div>
```

## Preview

### Edge fade mask

`visual="mask-b-from:40"` — Edge fade mask

```html
<div layout="flex" space="g:medium" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="w:tw-32 h:tw-24" visual="bg-image:gradient-to-r from:primary to:danger mask-b-from:40 rounded:small"></div>
  <div space="w:tw-32 h:tw-24" visual="bg:primary mask-radial-from:20 mask-radial-to:70 rounded:small"></div>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/mask-image)
