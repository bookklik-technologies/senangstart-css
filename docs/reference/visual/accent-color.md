# Accent Color

Set accent color for form controls

## Syntax
```
visual="accent:[color]/[opacity]"
```

## Examples

```html no-preview
<input type="checkbox" visual="accent:primary">Primary accent</input>
<input type="checkbox" visual="accent:primary/50">50% opacity</input>
```

## Preview

### Accent Color

`visual="accent:primary"` — Style native form controls (checkboxes, radios, range)

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <input type="checkbox" checked visual="accent:primary" space="w:[20px] h:[20px]">
  <input type="radio" checked visual="accent:success" space="w:[20px] h:[20px]">
  <input type="range" visual="accent:secondary" space="w:[100px]">
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="accent:[color]/[opacity]"
```
