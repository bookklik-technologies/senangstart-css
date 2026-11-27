# Text Decoration Color

Set text decoration color

## Syntax
```
visual="decoration:[color]/[opacity]"
```

## Examples

```html no-preview
<span visual="underline decoration:primary">Colored underline</span>
<span visual="underline decoration:[#FF5733]">Custom color</span>
<span visual="underline decoration:primary/50">50% opacity underline</span>
```

## Preview

### Decoration Color

`visual="decoration:primary"` — Set text underline/overline color

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="underline decoration:primary text-size:big">primary underline</span>
  <span visual="line-through decoration:danger text-size:big">danger strikethrough</span>
  <span visual="underline decoration:success text-size:big">success underline</span>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="decoration:[color]/[opacity]"
```
