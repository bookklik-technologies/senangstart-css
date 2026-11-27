# Flex Basis

Set initial size of flex item

## Syntax
```
layout="basis:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `auto` | `flex-basis: auto` | Auto basis |
| `0` | `flex-basis: 0` | Zero basis |

## Examples

```html no-preview
<div layout="basis:[200px]">200px basis</div>
```

## Preview

### Fixed Basis

`layout="basis:[100px]"` — Items with different basis sizes

```html
<div layout="flex" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="basis:[100px]" space="p:small" visual="bg:primary text:white rounded:small text:center">100px</span>
  <span layout="basis:[150px]" space="p:small" visual="bg:primary text:white rounded:small text:center">150px</span>
  <span layout="basis:auto" space="p:small" visual="bg:neutral-300 dark:bg:neutral-700 text:neutral-800 dark:text:neutral-200 rounded:small">auto</span>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
layout="basis:[value]"
```
