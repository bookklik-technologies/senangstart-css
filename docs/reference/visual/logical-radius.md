# Logical Radius

Border radius on logical corners (start/end), mirroring in right-to-left layouts

## Syntax
```
visual="rounded-{s|e|ss|se|es|ee}:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `rounded-s` | `border-start-start-radius: var(--r-{value}); border-end-start-radius: var(--r-{value})` | rounded-s corners |
| `rounded-e` | `border-start-end-radius: var(--r-{value}); border-end-end-radius: var(--r-{value})` | rounded-e corners |
| `rounded-ss` | `border-start-start-radius: var(--r-{value})` | rounded-ss corners |
| `rounded-se` | `border-start-end-radius: var(--r-{value})` | rounded-se corners |
| `rounded-es` | `border-end-start-radius: var(--r-{value})` | rounded-es corners |
| `rounded-ee` | `border-end-end-radius: var(--r-{value})` | rounded-ee corners |

## Examples

```html no-preview
<button visual="rounded-s:big">Segment</button>
```

## Preview

### Logical corners

`visual="rounded-s:big"` — Logical corners

```html
<div layout="flex" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded-s:big">Left</button>
  <button space="p:small" visual="bg:primary/80 text:white rounded-e:big">Right</button>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/border-radius)
