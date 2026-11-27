# Gradient To

Set gradient end color

## Syntax
```
visual="to:[color]/[opacity]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `purple-500` | `--tw-gradient-to: var(--c-purple-500)` | End at purple |
| `pink-500` | `--tw-gradient-to: var(--c-pink-500)` | End at pink |

## Examples

```html no-preview
<div visual="bg-image:gradient-to-r from:blue-500 to:purple-500">Blue to purple</div>
```

## Preview

### Gradient To

`visual="to:purple-500"` — Set the ending color of a gradient

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="bg-image:gradient-to-r from:blue-500 to:purple-500 text:white rounded:small">to:purple-500</div>
  <div space="p:medium" visual="bg-image:gradient-to-r from:blue-500 to:pink-500 text:white rounded:small">to:pink-500</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="to:[color]/[opacity]"
```
