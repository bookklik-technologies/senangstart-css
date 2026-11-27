# Background Origin

Set background positioning origin

## Syntax
```
visual="bg-origin:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `border` | `background-origin: border-box` | Origin at border |
| `padding` | `background-origin: padding-box` | Origin at padding |
| `content` | `background-origin: content-box` | Origin at content |

## Examples

```html no-preview
<div visual="bg-origin:content">Content origin</div>
```

## Preview

### Background Origin

`visual="bg-origin:padding"` — Position the background from the border, padding or content box

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px] p:medium" visual="border-w:[8px] border-style:dashed border:neutral-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[48px_24px] bg-repeat:no-repeat bg-origin:border rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-origin:border</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px] p:medium" visual="border-w:[8px] border-style:dashed border:neutral-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[48px_24px] bg-repeat:no-repeat bg-origin:padding rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-origin:padding</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px] p:medium" visual="border-w:[8px] border-style:dashed border:neutral-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[48px_24px] bg-repeat:no-repeat bg-origin:content rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-origin:content</figcaption>
  </figure>
</div>
```
