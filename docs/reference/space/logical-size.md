# Logical Size

Inline size (width in horizontal writing) and block size (height), with min/max variants

## Syntax
```
space="{inline|block|min-inline|max-inline|min-block|max-block}:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `inline` | `inline-size: var(--s-{value})` | Inline size |
| `block` | `block-size: var(--s-{value})` | Block size |
| `min-inline` | `min-inline-size: var(--s-{value})` | Minimum inline size |
| `max-inline` | `max-inline-size: var(--s-{value})` | Maximum inline size |
| `min-block` | `min-block-size: var(--s-{value})` | Minimum block size |
| `max-block` | `max-block-size: var(--s-{value})` | Maximum block size |

## Examples

```html no-preview
<div space="inline:full max-inline:tw-2xl">Readable column</div>
<div space="min-block:dvh">Full viewport height</div>
```

## Preview

### Inline & block size

`space="inline:half"` — Inline & block size

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="inline:half block:tw-16" visual="bg:primary text:white rounded:small">inline:half block:tw-16</div>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/width)
