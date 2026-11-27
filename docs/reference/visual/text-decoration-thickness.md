# Text Decoration Thickness

Set text decoration thickness

## Syntax
```
visual="decoration-thickness:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `auto` | `text-decoration-thickness: auto` | Auto thickness |
| `from-font` | `text-decoration-thickness: from-font` | Use font-specified thickness |

## Examples

```html no-preview
<span visual="underline decoration-thickness:[3px]">3px underline</span>
<span visual="underline decoration-thickness:from-font">Font thickness</span>
```

## Preview

### Decoration Thickness

`visual="decoration-thickness:[3px]"` — Control underline/overline thickness

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="underline decoration-thickness:auto text-size:big">auto</span>
  <span visual="underline decoration-thickness:[3px] text-size:big">3px</span>
  <span visual="underline decoration-thickness:[5px] text-size:big">5px</span>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="decoration-thickness:[value]"
```
