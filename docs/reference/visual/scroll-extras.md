# Scroll Extras

Scrollbar width, gutter and colours; composable scroll-snap axis and strictness; logical scroll margin/padding

## Syntax
```
visual="scrollbar:[auto|thin|none] scrollbar-gutter:[auto|stable|both] scrollbar-thumb:[color] scrollbar-track:[color] snap-axis:[x|y|both|none] snap-mandatory | snap-proximity scroll-{m|p}-{s|e|bs|be}:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `scrollbar` | `scrollbar-width: thin` | `scrollbar:thin` — Thin scrollbar |
| `scrollbar-thumb` | `--ss-scrollbar-thumb: var(--c-neutral-400); scrollbar-color: …` | `scrollbar-thumb:neutral-400` — Thumb colour (scrollbar-track for the track) |
| `snap-axis` | `scroll-snap-type: x var(--ss-scroll-snap-strictness, proximity)` | `snap-axis:x` — Snap on x; add snap-mandatory to force |

## Examples

```html no-preview
<div visual="scrollbar:thin scrollbar-thumb:neutral-400 scrollbar-track:transparent">…</div>
<ul layout="flex" visual="snap-axis:x snap-mandatory">…</ul>
```

## Preview

### Styled scrollbar

`visual="scrollbar-thumb:primary"` — Styled scrollbar

```html
<div layout="flex overflow-x:auto" space="g:small" visual="scrollbar:thin scrollbar-thumb:primary snap-axis:x snap-mandatory bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">1</div>
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">2</div>
  <div layout="shrink-0" space="w:tw-48 p:medium" visual="snap-align:start bg:primary text:white rounded:small">3</div>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/scroll-snap-type)
