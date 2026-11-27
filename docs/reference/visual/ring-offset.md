# Ring Offset

Add gap between ring and element

## Syntax
```
visual="ring-offset:[size]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `0` | `--ss-ring-offset-width: 0px` | No offset |
| `2` | `--ss-ring-offset-width: 2px` | 2px offset |
| `4` | `--ss-ring-offset-width: 4px` | 4px offset |

## Examples

```html no-preview
<button visual="ring:small ring-offset:2 ring-color:primary">With offset</button>
```

## Preview

### Ring Offset

`visual="ring-offset:2"` — Add space between ring and element

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small p-x:medium" visual="ring:regular ring-offset:0 ring-color:primary bg:white dark:bg:neutral-800 rounded:small">0</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-offset:2 ring-color:primary bg:white dark:bg:neutral-800 rounded:small">2px</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-offset:4 ring-color:primary bg:white dark:bg:neutral-800 rounded:small">4px</button>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="ring-offset:[size]"
```
