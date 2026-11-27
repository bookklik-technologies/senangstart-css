# Font Style

Set font style

## Syntax
```
visual="[style-value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `italic` | `font-style: italic` | Italic text |
| `not-italic` | `font-style: normal` | Normal style |

## Examples

```html no-preview
<em visual="not-italic">Normal style emphasis</em>
```

## Preview

### Font Style

`visual="italic"` — Italic or normal text

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small italic">italic</span>
  <span space="p:small" visual="bg:success text:white rounded:small not-italic">not-italic</span>
</div>
```
