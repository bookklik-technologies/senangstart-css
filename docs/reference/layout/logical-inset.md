# Logical Inset

Position offsets on logical sides (inset-inline-start/end, inset-block-start/end)

## Syntax
```
layout="inset-{s|e|bs|be}:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `inset-s` | `inset-inline-start: var(--s-{value})` | Inline start (left in LTR) |
| `inset-e` | `inset-inline-end: var(--s-{value})` | Inline end (right in LTR) |
| `inset-bs` | `inset-block-start: var(--s-{value})` | Block start (top) |
| `inset-be` | `inset-block-end: var(--s-{value})` | Block end (bottom) |

## Examples

```html no-preview
<span layout="absolute inset-e:0 inset-bs:0">Badge</span>
```

## Preview

### Logical inset

`layout="inset-e:0"` — Logical inset

```html
<div layout="relative" space="h:tw-24" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="absolute inset-e:0 inset-bs:0" space="p:tiny" visual="bg:danger text:white rounded:small">inset-e:0</span>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/top-right-bottom-left)
