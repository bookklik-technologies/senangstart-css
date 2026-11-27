# Will Change

Hint browser about upcoming changes

## Syntax
```
visual="will-change:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `auto` | `will-change: auto` | Auto optimization |
| `scroll` | `will-change: scroll-position` | Scroll changes |
| `contents` | `will-change: contents` | Content changes |
| `transform` | `will-change: transform` | Transform changes |
| `opacity` | `will-change: opacity` | Opacity changes |

## Examples

```html no-preview
<div visual="will-change:transform">Optimized for animation</div>
```

## Preview

### Will Change

`visual="will-change:transform"` — Hint upcoming changes; hover to animate

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="will-change:transform transition:all duration:slow hover:scale:110 bg:primary text:white rounded:small">will-change:transform</div>
  <div space="p:small" visual="will-change:opacity transition:all duration:slow hover:opacity:50 bg:primary text:white rounded:small">will-change:opacity</div>
</div>
```
