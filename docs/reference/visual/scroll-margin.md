# Scroll Margin

Set scroll margin for snap

## Syntax
```
visual="scroll-m:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `scroll-m` | `scroll-margin: var(--s-{value})` | All sides |
| `scroll-m-t` | `scroll-margin-top: var(--s-{value})` | Top margin |
| `scroll-m-r` | `scroll-margin-right: var(--s-{value})` | Right margin |
| `scroll-m-b` | `scroll-margin-bottom: var(--s-{value})` | Bottom margin |
| `scroll-m-l` | `scroll-margin-left: var(--s-{value})` | Left margin |

## Examples

```html no-preview
<div visual="scroll-m:medium">Scroll margin</div>
```

## Preview

### Scroll Margin

`visual="scroll-m:big"` — Each slide reserves extra space when it snaps

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p space="m:none" visual="text-size:mini text:neutral-600 dark:text:neutral-400">scroll-m:big — snapped slides start 48px in</p>
  <div layout="flex overflow-x:auto" space="g:small p:small" visual="snap-type:x bg:white dark:bg:neutral-800 rounded:small">
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:primary text:white rounded:small">1</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:success text:white rounded:small">2</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:warning text:white rounded:small">3</div>
    <div layout="shrink-0 flex center" space="w:[70%] h:[72px]" visual="snap-align:start scroll-m:big bg:danger text:white rounded:small">4</div>
  </div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="scroll-m:[value]"
```
