# Background Repeat

Set background repeat behavior

## Syntax
```
visual="bg-repeat:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `repeat` | `background-repeat: repeat` | Repeat both axes |
| `no-repeat` | `background-repeat: no-repeat` | No repeat |
| `repeat-x` | `background-repeat: repeat-x` | Repeat horizontally |
| `repeat-y` | `background-repeat: repeat-y` | Repeat vertically |
| `round` | `background-repeat: round` | Round repeat |
| `space` | `background-repeat: space` | Spaced repeat |

## Examples

```html no-preview
<div visual="bg-repeat:no-repeat">Single background</div>
```

## Preview

### Background Repeat

`visual="bg-repeat:repeat-x"` — Tile a small background image

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[32px_16px] bg-repeat:repeat rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-repeat:repeat</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[32px_16px] bg-repeat:repeat-x rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-repeat:repeat-x</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[32px_16px] bg-repeat:no-repeat rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-repeat:no-repeat</figcaption>
  </figure>
</div>
```
