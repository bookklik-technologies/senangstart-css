# Effect Colors

Recolour text shadows and drop shadows (sizes keep their offsets and blur)

## Syntax
```
visual="text-shadow-color:[color] drop-shadow-color:[color]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `text-shadow-color` | `--ss-text-shadow-color: var(--c-primary)` | `text-shadow-color:primary` — text-shadow-color:primary |
| `drop-shadow-color` | `--ss-drop-shadow-color: color-mix(in srgb, black 25%, transparent)` | `drop-shadow-color:black/25` — drop-shadow-color:black/25 |

## Examples

```html no-preview
<h1 visual="text-shadow:tw-lg text-shadow-color:primary/50">Glow</h1>
<img visual="drop-shadow:tw-xl drop-shadow-color:indigo-500/50">
```

## Preview

### Coloured text shadow

`visual="text-shadow-color:primary"` — Coloured text shadow

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p visual="text-size:huge font:bold text-shadow:tw-lg text-shadow-color:primary">Glow</p>
</div>
```
