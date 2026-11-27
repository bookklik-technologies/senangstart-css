# Object Position

Position replaced element content within container

## Syntax
```
layout="object-pos:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `center` | `object-position: center` | Center position |
| `top` | `object-position: top` | Top position |
| `bottom` | `object-position: bottom` | Bottom position |
| `left` | `object-position: left` | Left position |
| `right` | `object-position: right` | Right position |
| `top-left` | `object-position: top left` | Top left |
| `top-right` | `object-position: top right` | Top right |
| `bottom-left` | `object-position: bottom left` | Bottom left |
| `bottom-right` | `object-position: bottom right` | Bottom right |

## Examples

```html no-preview
<img layout="object:cover object-pos:top">Top positioned</img>
```

## Preview

### Object Position

`layout="object-pos:left"` — Choose which part of a cropped image stays visible

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <img src="/senangstart-css/assets/preview/landscape.svg" alt="" layout="object:cover object-pos:left" space="w:[96px] h:[96px]" visual="rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">object-pos:left</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <img src="/senangstart-css/assets/preview/landscape.svg" alt="" layout="object:cover object-pos:center" space="w:[96px] h:[96px]" visual="rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">object-pos:center</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <img src="/senangstart-css/assets/preview/landscape.svg" alt="" layout="object:cover object-pos:right" space="w:[96px] h:[96px]" visual="rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">object-pos:right</figcaption>
  </figure>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
layout="object-pos:[value]"
```
