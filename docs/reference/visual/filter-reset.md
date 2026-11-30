# Filter Reset

Remove every filter / backdrop filter at once, or set a raw filter list

## Syntax
```
visual="filter:none backdrop-filter:none filter:[value] backdrop-filter:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `filter` | `filter: none` | `filter:none` — Remove all filters |
| `filter` | `filter: url(#goo)` | `filter:[url(#goo)]` — Arbitrary filter list |

## Examples

```html no-preview
<img visual="grayscale:100 blur:small hover:filter:none">
```

## Preview

### Reset filters

`visual="filter:none"` — Reset filters

```html
<div layout="flex" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white grayscale:100 blur:tiny rounded:small">filtered</div>
  <div space="p:small" visual="bg:primary text:white grayscale:100 blur:tiny filter:none rounded:small">filter:none</div>
</div>
```
