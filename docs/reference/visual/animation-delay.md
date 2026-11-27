# Animation Delay

Set animation delay

## Syntax
```
visual="animation-delay:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `instant` | `animation-delay: 75ms` | 75ms delay |
| `quick` | `animation-delay: 100ms` | 100ms delay |
| `fast` | `animation-delay: 150ms` | 150ms delay |
| `normal` | `animation-delay: 200ms` | 200ms delay |
| `slow` | `animation-delay: 300ms` | 300ms delay |

## Examples

```html no-preview
<div visual="animate:bounce animation-delay:slow">Delayed bounce</div>
```

## Preview

### Animation Delay

`visual="animation-delay:slow"` — Delay before animation starts

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small animate:pulse animation-delay:instant">instant</div>
  <div space="p:small" visual="bg:primary text:white rounded:small animate:pulse animation-delay:slow">slow</div>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="animation-delay:[value]"
```
