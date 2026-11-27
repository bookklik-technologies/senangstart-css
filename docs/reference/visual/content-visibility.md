# Content Visibility

Optimize rendering by skipping off-screen content

## Syntax
```
visual="content-visibility:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `visible` | `content-visibility: visible` | Render all content |
| `auto` | `content-visibility: auto` | Skip when off-screen |
| `hidden` | `content-visibility: hidden` | Never render off-screen |

## Examples

```html no-preview
<section visual="content-visibility:auto">Large list</section>
<div visual="content-visibility:hidden">Hidden until needed</div>
```

## Preview

### Content Visibility

`visual="content-visibility:hidden"` — Hidden content is skipped entirely; auto renders it when needed

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[64px] p:small" visual="content-visibility:visible bg:primary text:white rounded:small">Rendered content</div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">content-visibility:visible</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[64px] p:small" visual="content-visibility:auto bg:primary text:white rounded:small">Rendered content</div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">content-visibility:auto</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[64px] p:small" visual="content-visibility:hidden bg:primary text:white rounded:small">Rendered content</div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">content-visibility:hidden</figcaption>
  </figure>
</div>
```
