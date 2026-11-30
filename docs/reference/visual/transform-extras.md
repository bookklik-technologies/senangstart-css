# Transform Extras

Translate/skew both axes at once, 3D scale, zoom, transform-box and transform resets; all compose with the other transform utilities

## Syntax
```
visual="translate:[value] skew:[deg] scale-z:[n] zoom:[n] transform-box:[box] transform-gpu | transform-cpu | transform-none | scale-3d"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `translate` | `--ss-translate-x: var(--tw-4); --ss-translate-y: var(--tw-4)` | `translate:tw-4` — Move on both axes (negatives, fractions, none) |
| `skew` | `--ss-skew-x: skewX(6deg); --ss-skew-y: skewY(6deg)` | `skew:6` — Skew both axes |
| `scale-z` | `--ss-scale-z: 1.5` | `scale-z:150` — Scale along Z (with scale-3d) |
| `zoom` | `zoom: 125%` | `zoom:125` — CSS zoom |
| `transform-gpu` | `transform: translateZ(0) …` | `transform-gpu` — Force GPU compositing |

## Examples

```html no-preview
<div visual="translate:-half rotate:45">Centered diamond</div>
<div visual="hover:skew:3 transition:transform">Wobble</div>
```

## Preview

### Translate & skew

`visual="skew:6"` — Translate & skew

```html
<div layout="flex" space="g:big" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white skew:6 rounded:small">skew:6</div>
  <div space="p:small" visual="bg:primary text:white translate:tw-2 rotate:6 rounded:small">translate + rotate</div>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/translate)
