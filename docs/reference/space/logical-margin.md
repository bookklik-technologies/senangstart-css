# Logical Margin

Margin on logical sides that follows writing direction (supports negative values and auto)

## Syntax
```
space="m-{s|e|bs|be}:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `m-s` | `margin-inline-start: var(--s-{value})` | Inline start |
| `m-e` | `margin-inline-end: var(--s-{value})` | Inline end |
| `m-bs` | `margin-block-start: var(--s-{value})` | Block start |
| `m-be` | `margin-block-end: var(--s-{value})` | Block end |

## Examples

```html no-preview
<span space="m-s:auto">Pushed to the end</span>
<div space="m-bs:-small">Pulled up</div>
```

## Preview

### Logical margin

`space="m-s:auto"` — Logical margin

```html
<div layout="flex" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small">Start</span>
  <span space="m-s:auto p:small" visual="bg:primary text:white rounded:small">m-s:auto</span>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/margin)
