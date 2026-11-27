# Outline W

Set outline width (draws a solid outline unless outline-style is set)

## Syntax
```
visual="outline-w:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-none)` | No outline width (0px) |
| `thin` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-thin)` | Thin outline (1px) |
| `regular` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-regular)` | Regular outline (2px) |
| `thick` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-thick)` | Thick outline (3px) |

## Examples

```html no-preview
<button visual="outline-w:regular outline:primary">Outlined button</button>
```

## Preview

### Outline Widths

`visual="outline-w:regular"` — Different outline width options

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:thin rounded:small">thin</div>
  <div space="p:medium" visual="outline:primary outline-w:regular rounded:small">regular</div>
  <div space="p:medium" visual="outline:primary outline-w:thick rounded:small">thick</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="outline-w:[value]"
```
