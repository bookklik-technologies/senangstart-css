# Background Size

Set background size

## Syntax
```
visual="bg-size:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `auto` | `background-size: auto` | Original size |
| `cover` | `background-size: cover` | Cover container |
| `contain` | `background-size: contain` | Contain in container |

## Examples

```html no-preview
<div visual="bg-size:cover">Full coverage background</div>
```

## Preview

### Background Size

`visual="bg-size:cover"` — Natural size, fill the box, or fit inside it

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[96px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-repeat:no-repeat bg-pos:center bg-size:auto rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-size:auto</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[96px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-repeat:no-repeat bg-pos:center bg-size:cover rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-size:cover</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[96px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-repeat:no-repeat bg-pos:center bg-size:contain rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-size:contain</figcaption>
  </figure>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="bg-size:[value]"
```
