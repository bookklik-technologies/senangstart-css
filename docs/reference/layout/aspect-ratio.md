# Aspect Ratio

Set element aspect ratio

## Syntax
```
layout="aspect:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `auto` | `aspect-ratio: auto` | Natural aspect ratio |
| `square` | `aspect-ratio: 1 / 1` | 1:1 square |
| `video` | `aspect-ratio: 16 / 9` | 16:9 video |

## Examples

```html no-preview
<div layout="aspect:square">Square</div>
<div layout="aspect:[4/3]">4:3</div>
```

## Preview

### Aspect Ratio Square

`layout="aspect:square"` — 1:1 aspect ratio

```html
<div layout="flex items:start" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="aspect:square flex center" visual="bg:primary text:white rounded:small" style="width: 80px;">1:1</div>
  <div layout="aspect:video flex center" visual="bg:primary text:white rounded:small" style="width: 80px;">16:9</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
layout="aspect:[value]"
```
