# Contain

Isolate element rendering for performance

## Syntax
```
visual="contain:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `contain: none` | No containment |
| `strict` | `contain: strict` | Full containment |
| `content` | `contain: content` | Content containment |
| `size` | `contain: size` | Size containment |
| `layout` | `contain: layout` | Layout containment |
| `style` | `contain: style` | Style containment |
| `paint` | `contain: paint` | Paint containment |

## Examples

```html no-preview
<div visual="contain:strict">Isolated rendering</div>
<div visual="contain:content">Content isolation</div>
```

## Preview

### Contain

`visual="contain:paint"` — Paint containment clips a child that is pushed outside the box

```html
<div layout="flex wrap" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[120px] h:[64px] p:small" visual="contain:none bg:white dark:bg:neutral-800 border-w:thin border:neutral-400 rounded:small">
      <div space="w:[96px] p:tiny" visual="translate-x:[40px] bg:primary text:white text-size:mini rounded:small">Pushed outside</div>
    </div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">contain:none</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[120px] h:[64px] p:small" visual="contain:paint bg:white dark:bg:neutral-800 border-w:thin border:neutral-400 rounded:small">
      <div space="w:[96px] p:tiny" visual="translate-x:[40px] bg:primary text:white text-size:mini rounded:small">Pushed outside</div>
    </div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">contain:paint</figcaption>
  </figure>
</div>
```
