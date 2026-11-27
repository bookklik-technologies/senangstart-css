# Border

Set border color for all sides or specific sides

## Syntax
```
visual="border:[color]/[opacity]" | visual="border-{t|b|l|r|x|y}:[color]/[opacity]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `primary` | `border-color: var(--c-primary); border-style: solid` | Primary color border |
| `gray-300` | `border-color: var(--c-gray-300); border-style: solid` | Light gray border |
| `danger` | `border-color: var(--c-danger); border-style: solid` | Danger/error border |

## Examples

```html no-preview
<div visual="border:primary border-w:thin">Primary border</div>
<div visual="border-t:primary border-t-w:regular">Top only</div>
<div visual="border-b:gray-300 border-b-w:thin">Bottom only</div>
<div visual="border-x:primary border-x-w:regular">Left & right</div>
<div visual="border-y:gray-300 border-y-w:thin">Top & bottom</div>
<div visual="border:primary/50 border-w:thin">50% opacity</div>
```

## Preview

### Border Colors

`visual="border:primary"` — Apply border with color on all sides

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="border:primary border-w:regular rounded:small">primary</div>
  <div space="p:medium" visual="border:danger border-w:regular rounded:small">danger</div>
  <div space="p:medium" visual="border:neutral-400 border-w:regular rounded:small">neutral</div>
</div>
```

### Directional Borders

`visual="border-t:primary"` — Apply borders to specific sides

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="border-t:primary border-t-w:regular bg:white dark:bg:neutral-800 rounded:small">top</div>
  <div space="p:medium" visual="border-b:primary border-b-w:regular bg:white dark:bg:neutral-800 rounded:small">bottom</div>
  <div space="p:medium" visual="border-l:primary border-l-w:regular bg:white dark:bg:neutral-800 rounded:small">left</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="border:[color]/[opacity]"
visual="border-{t|b|l|r|x|y}:[color]/[opacity]"
```
