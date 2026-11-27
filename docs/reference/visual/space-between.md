# Space Between

Add space between direct children (margin on every child after the first), like Tailwind space-x/space-y

## Syntax
```
visual="space-x:[value]" or visual="space-y:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `space-x` | `margin-left: var(--s-{value})` | Horizontal space between children |
| `space-y` | `margin-top: var(--s-{value})` | Vertical space between children |

## Scale Values

`none`, `tiny`, `small`, `medium`, `large`, `big`, `giant`

## Examples

```html no-preview
<ul visual="space-y:small"><li>a</li><li>b</li></ul>
<nav layout="flex" visual="space-x:medium">…</nav>
```

## Preview

### Vertical Space Between

`visual="space-y:small"` — Every child after the first gets a top margin

```html
<div visual="space-y:small" space="p:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small">First</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">Second</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">Third</div>
</div>
```

### Horizontal Space Between

`visual="space-x:medium"` — Space inline children without using gap

```html
<div layout="flex" visual="space-x:medium">
  <span space="p:small" visual="bg:success text:white rounded:small">One</span>
  <span space="p:small" visual="bg:success text:white rounded:small">Two</span>
  <span space="p:small" visual="bg:success text:white rounded:small">Three</span>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="space-x:[value]"
visual="space-y:[value]"
```
