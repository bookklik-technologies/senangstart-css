# Size

Set width and height simultaneously

## Syntax
```
space="size:[value]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `size` | `width: var(--s-{value}); height: var(--s-{value})` | Size (width + height) |

## Scale Values

`none`, `thin`, `regular`, `thick`, `tiny`, `tiny-2x`, `small`, `small-2x`, `small-3x`, `small-4x`, `medium`, `medium-2x`, `medium-3x`, `medium-4x`, `large`, `large-2x`, `large-3x`, `large-4x`, `big`, `big-2x`, `big-3x`, `big-4x`, `giant`, `giant-2x`, `giant-3x`, `giant-4x`, `vast`, `vast-2x`, `vast-3x`, `vast-4x`, `vast-5x`, `vast-6x`, `vast-7x`, `vast-8x`, `vast-9x`, `vast-10x`, `min`, `max`, `fit`, `full`, `half`, `third`, `third-2x`, `quarter`, `quarter-3x`, `1/1`, `1/2`, `1/3`, `2/3`, `1/4`, `2/4`, `3/4`

## Examples

```html no-preview
<div space="size:medium">Square element</div>
<div space="size:full">Full width and height</div>
<div space="size:[200px]">Custom square size</div>
```

## Preview

### Size

`space="size:big"` — Set width and height together

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="size:medium" visual="bg:primary rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">size:medium</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="size:big" visual="bg:pink-600 rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">size:big</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="size:giant" visual="bg:success rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">size:giant</figcaption>
  </figure>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
space="size:[value]"
```

## Notes

> [!TIP]
> **Size vs Width/Height**
> 
> Use `size` when you need identical width and height. For separate values, use `w` and `h` individually.
