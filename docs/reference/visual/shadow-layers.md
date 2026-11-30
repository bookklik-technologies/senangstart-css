# Shadow Layers

Recolour shadows and add inset shadows / inset rings. All box-shadow utilities (shadow, inset-shadow, ring, ring-offset, inset-ring) stack instead of overriding each other

## Syntax
```
visual="shadow-color:[color] inset-shadow:[size] inset-shadow-color:[color] inset-ring:[width] inset-ring-color:[color]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `shadow-color` | `--ss-shadow-color: color-mix(in srgb, var(--c-primary) 50%, transparent)` | `shadow-color:primary/50` — Tint the element's shadow |
| `inset-shadow` | `--ss-inset-shadow: inset 0 2px 4px rgb(0 0 0 / 0.05)` | `inset-shadow:tw-sm` — Inset shadow (tw-2xs, tw-xs, tw-sm, small, medium, big) |
| `inset-ring` | `--ss-inset-ring-shadow: inset 0 0 0 1px var(--ss-inset-ring-color, currentcolor)` | `inset-ring:thin` — Inset ring (any number = px) |

## Examples

```html no-preview
<div visual="shadow:big shadow-color:primary/40 ring:thin ring-color:primary">Glow card</div>
<input visual="inset-shadow:tw-xs inset-ring:thin inset-ring-color:neutral-300">
```

## Preview

### Stacked shadows

`visual="shadow-color:primary/40"` — Stacked shadows

```html
<div layout="flex" space="g:big" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="bg:white shadow:big shadow-color:primary/40 ring:thin ring-color:primary rounded:medium">shadow + ring</div>
  <div space="p:medium" visual="bg:white inset-shadow:tw-sm inset-ring:thin inset-ring-color:neutral-300 rounded:medium">inset</div>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/box-shadow)
