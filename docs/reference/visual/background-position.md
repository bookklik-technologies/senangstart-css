# Background Position

Set background position

## Syntax
```
visual="bg-pos:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `center` | `background-position: center` | Center position |
| `top` | `background-position: top` | Top position |
| `bottom` | `background-position: bottom` | Bottom position |
| `left` | `background-position: left` | Left position |
| `right` | `background-position: right` | Right position |
| `top-left` | `background-position: top left` | Top left |
| `top-right` | `background-position: top right` | Top right |
| `bottom-left` | `background-position: bottom left` | Bottom left |
| `bottom-right` | `background-position: bottom right` | Bottom right |

## Examples

```html no-preview
<div visual="bg-pos:center">Centered background</div>
```

## Preview

### Background Position

`visual="bg-pos:center"` — Place a non-repeating background image

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[64px_32px] bg-repeat:no-repeat bg-pos:top-left rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-pos:top-left</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[64px_32px] bg-repeat:no-repeat bg-pos:center rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-pos:center</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[64px_32px] bg-repeat:no-repeat bg-pos:bottom-right rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-pos:bottom-right</figcaption>
  </figure>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="bg-pos:[value]"
```
