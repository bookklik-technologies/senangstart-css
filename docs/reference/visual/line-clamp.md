# Line Clamp

Limit text to specific lines

## Syntax
```
visual="line-clamp:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `1` | `overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 1` | Single line |
| `2` | `overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 2` | Two lines |
| `3` | `overflow: hidden; display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3` | Three lines |
| `none` | `overflow: visible; display: block; -webkit-box-orient: horizontal; -webkit-line-clamp: none` | No clamp |

## Examples

```html no-preview
<p visual="line-clamp:3">Text limited to 3 lines...</p>
```

## Preview

### Line Clamp

`visual="line-clamp:2"` — Truncate text after a fixed number of lines

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small w:[220px]" visual="bg:primary text:white rounded:small">
    <p space="m:none" visual="line-clamp:1">line-clamp:1 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
  <div space="p:small w:[220px]" visual="bg:success text:white rounded:small">
    <p space="m:none" visual="line-clamp:2">line-clamp:2 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
  <div space="p:small w:[220px]" visual="bg:warning text:black rounded:small">
    <p space="m:none" visual="line-clamp:3">line-clamp:3 — this long sentence keeps going so that it needs more lines than the clamp allows.</p>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="line-clamp:[value]"
```
