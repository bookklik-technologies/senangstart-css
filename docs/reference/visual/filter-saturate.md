# Filter Saturate

Adjust saturation

## Syntax
```
visual="saturate:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `none` | `filter: saturate(0)` | Desaturated |
| `low` | `filter: saturate(0.5)` | Low saturation |
| `normal` | `filter: saturate(1)` | Normal saturation |
| `high` | `filter: saturate(1.5)` | High saturation |
| `vivid` | `filter: saturate(2)` | Very saturated |

## Examples

```html no-preview
<img visual="saturate:vivid">Vivid colors</img>
```

## Preview

### Saturate Filter

`visual="saturate:vivid"` — Adjust color saturation

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small saturate:none">none</div>
  <div space="p:small" visual="bg:primary text:white rounded:small">normal</div>
  <div space="p:small" visual="bg:primary text:white rounded:small saturate:vivid">vivid</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="saturate:[value]"
```
