# Ring Color

Set ring color

## Syntax
```
visual="ring-color:[color]/[opacity]"
```

## Values

| Value | CSS Output | Description |
|-------|------------|-------------|
| `primary` | `--ss-ring-color: var(--c-primary)` | Primary ring color |
| `blue-500` | `--ss-ring-color: var(--c-blue-500)` | Blue ring color |

## Examples

```html no-preview
<button visual="ring:small ring-color:primary">Colored ring</button>
<button visual="ring:small ring-color:primary/50">50% opacity ring</button>
```

## Preview

### Ring Color

`visual="ring-color:primary"` — Set the color of the focus ring

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small p-x:medium" visual="ring:regular ring-color:primary bg:white dark:bg:neutral-800 rounded:small">primary</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-color:danger bg:white dark:bg:neutral-800 rounded:small">danger</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-color:success bg:white dark:bg:neutral-800 rounded:small">success</button>
</div>
```

## Arbitrary Values

Replace the placeholders inside the brackets with appropriate values. If `{...}` lists alternatives, choose one.

```
visual="ring-color:[color]/[opacity]"
```
