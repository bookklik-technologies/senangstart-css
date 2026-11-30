# Logical Borders

Border colour and width on logical sides (follow writing direction)

## Syntax
```
visual="border-{s|e|bs|be}:[color] border-{s|e|bs|be}-w:[width]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `border-s` | `border-inline-start-color: …; border-inline-start-width: …` | inline-start side |
| `border-e` | `border-inline-end-color: …; border-inline-end-width: …` | inline-end side |
| `border-bs` | `border-block-start-color: …; border-block-start-width: …` | block-start side |
| `border-be` | `border-block-end-color: …; border-block-end-width: …` | block-end side |

## Examples

```html no-preview
<blockquote visual="border-s-w:thick border-s:primary">Quote</blockquote>
```

## Preview

### Start border

`visual="border-s:primary"` — Start border

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <blockquote space="p-s:medium" visual="border-s-w:thick border-s:primary">A start-side accent border.</blockquote>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/border-width)
