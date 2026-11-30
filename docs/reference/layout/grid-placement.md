# Grid Placement

Shorthand grid-column / grid-row placement (line number, auto, full width or span)

## Syntax
```
layout="col:[n|auto|full|span-n] row:[n|auto|full|span-n]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `col` | `grid-column: 3` | `col:3` — Start at line 3 (col:3) |
| `col` | `grid-column: span 2 / span 2` | `col:span-2` — Span two tracks (col:span-2) |
| `col` | `grid-column: 1 / -1` | `col:full` — Every track (col:full) |
| `row` | `grid-row: auto` | `row:auto` — Automatic placement |

## Examples

```html no-preview
<div layout="col:span-2 row:2">Wide cell</div>
<div layout="col:[2/4]">Lines 2 to 4</div>
```

## Preview

### Grid placement

`layout="col:span-2"` — Grid placement

```html
<div layout="grid grid-cols:3" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="col:span-2" space="p:small" visual="bg:primary text:white rounded:small">col:span-2</div>
  <div space="p:small" visual="bg:neutral-300 rounded:small">1</div>
  <div layout="col:full" space="p:small" visual="bg:success text:white rounded:small">col:full</div>
</div>
```

## Notes

> [!TIP]
> **Tailwind CSS equivalent**
> 
> Converted automatically by `sen convert`; `tw-*` keys and numbers follow Tailwind v4 exactly.
> 
> [Reference](https://tailwindcss.com/docs/grid-column)
