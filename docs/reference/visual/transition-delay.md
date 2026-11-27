# Transition Delay

Set transition delay

## Syntax
```
visual="delay:[value]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `instant` | `transition-delay: 75ms` | 75ms delay |
| `quick` | `transition-delay: 100ms` | 100ms delay |
| `fast` | `transition-delay: 150ms` | 150ms delay |
| `normal` | `transition-delay: 200ms` | 200ms delay |
| `slow` | `transition-delay: 300ms` | 300ms delay |

## Examples

```html no-preview
<div visual="transition:all delay:slow">Delayed transition</div>
```

## Preview

### Transition Delay

`visual="delay:slow"` — Delay before transition starts

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded:small transition:all delay:instant hover:scale:110">instant</button>
  <button space="p:small" visual="bg:primary text:white rounded:small transition:all delay:slow hover:scale:110">slow</button>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="delay:[value]"
```
