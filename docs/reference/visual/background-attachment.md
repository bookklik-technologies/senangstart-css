# Background Attachment

Set background attachment behavior

## Syntax
```
visual="bg-attachment:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `fixed` | `background-attachment: fixed` | Fixed background |
| `local` | `background-attachment: local` | Local scroll |
| `scroll` | `background-attachment: scroll` | Scroll with page |

## Examples

```html no-preview
<div visual="bg-attachment:fixed">Parallax effect</div>
```

## Preview

### Background Attachment

`visual="bg-attachment:local"` — Scroll each panel: a local background moves with the content

```html
<div layout="grid grid-cols:2" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="overflow:auto" space="h:[120px] p:small" visual="bg-image:gradient-to-b from:blue-500 to:emerald-500 bg-attachment:scroll text:white rounded:small">
    <p space="m:none h:[320px]"><strong>bg-attachment:scroll</strong> — the gradient stays with the panel</p>
  </div>
  <div layout="overflow:auto" space="h:[120px] p:small" visual="bg-image:gradient-to-b from:blue-500 to:emerald-500 bg-attachment:local text:white rounded:small">
    <p space="m:none h:[320px]"><strong>bg-attachment:local</strong> — the gradient scrolls with the text</p>
  </div>
</div>
```
