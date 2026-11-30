# Logical Padding

Padding on logical sides (inline start/end, block start/end) that follows writing direction

## Syntax
```
space="p-{s|e|bs|be}:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `p-s` | `padding-inline-start: var(--s-{value})` | Inline start (left in LTR) |
| `p-e` | `padding-inline-end: var(--s-{value})` | Inline end (right in LTR) |
| `p-bs` | `padding-block-start: var(--s-{value})` | Block start (top) |
| `p-be` | `padding-block-end: var(--s-{value})` | Block end (bottom) |

## Examples

```html no-preview
<div space="p-s:medium p-e:small">Direction-aware padding</div>
```

## Preview

### Logical padding

`space="p-s:big"` — Logical padding

```html
<div layout="flex" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p-s:big p-e:small p-bs:tiny p-be:tiny" visual="bg:primary text:white rounded:small">p-s:big</div>
  <div dir="rtl" space="p-s:big p-e:small p-bs:tiny p-be:tiny" visual="bg:primary text:white rounded:small">RTL p-s:big</div>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/padding)
