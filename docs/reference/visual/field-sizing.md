# Field Sizing

Control form field sizing

## Syntax
```
visual="field-sizing:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `fixed` | `field-sizing: fixed` | Fixed size |
| `content` | `field-sizing: content` | Size to content |

## Examples

```html no-preview
<textarea visual="field-sizing:content">Auto-grow textarea</textarea>
```

## Preview

### Field Sizing

`visual="field-sizing:content"` — Type in each field: content sizing grows with the text

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <input value="Type here" space="p:small" visual="field-sizing:fixed border-w:thin border:neutral-400 rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">field-sizing:fixed</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <input value="Type here" space="p:small" visual="field-sizing:content border-w:thin border:neutral-400 rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">field-sizing:content</figcaption>
  </figure>
</div>
```
