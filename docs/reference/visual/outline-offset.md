# Outline Offset

Set outline offset (gap between outline and element)

## Syntax
```
visual="outline-offset:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `outline-offset: var(--s-none)` | No offset (0px) |
| `thin` | `outline-offset: var(--s-thin)` | Thin offset (1px) |
| `small` | `outline-offset: var(--s-small)` | Small offset (4px) |
| `medium` | `outline-offset: var(--s-medium)` | Medium offset (16px) |

## Examples

```html no-preview
<button visual="outline-w:regular outline:primary outline-offset:small">Offset outline</button>
```

## Preview

### Outline Offset

`visual="outline-offset:small"` — Offset creates space between outline and element

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:none rounded:small">none</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:small rounded:small">small</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-offset:medium rounded:small">medium</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="outline-offset:[value]"
```
