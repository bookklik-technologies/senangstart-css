# Outline Style

Set outline style

## Syntax
```
visual="outline-style:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `solid` | `--ss-outline-style: solid; outline-style: solid` | Solid outline |
| `dashed` | `--ss-outline-style: dashed; outline-style: dashed` | Dashed outline |
| `dotted` | `--ss-outline-style: dotted; outline-style: dotted` | Dotted outline |
| `double` | `--ss-outline-style: double; outline-style: double` | Double outline |
| `none` | `--ss-outline-style: none; outline-style: none` | No outline |

## Examples

```html no-preview
<button visual="outline-w:regular outline:primary outline-style:dashed">Dashed outline</button>
```

## Preview

### Outline Styles

`visual="outline-style:dashed"` — Different outline style options

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:solid rounded:small">solid</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:dashed rounded:small">dashed</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:dotted rounded:small">dotted</div>
</div>
```
