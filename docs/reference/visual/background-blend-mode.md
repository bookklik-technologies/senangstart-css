# Background Blend Mode

Set background blend mode

## Syntax
```
visual="bg-blend:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `normal` | `background-blend-mode: normal` | Normal blend |
| `multiply` | `background-blend-mode: multiply` | Multiply blend |
| `screen` | `background-blend-mode: screen` | Screen blend |
| `overlay` | `background-blend-mode: overlay` | Overlay blend |
| `darken` | `background-blend-mode: darken` | Darken blend |
| `lighten` | `background-blend-mode: lighten` | Lighten blend |

## Examples

```html no-preview
<div visual="bg-blend:multiply">Multiplied background</div>
```

## Preview

### Background Blend Mode

`visual="bg-blend:multiply"` — Blend a background image with the background colour

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:normal rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:normal</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:multiply rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:multiply</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:screen rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:screen</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:overlay rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:overlay</figcaption>
  </figure>
</div>
```
