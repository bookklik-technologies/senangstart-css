# Pointer Events

Kawal peristiwa penunjuk

## Sintaks
```
visual="pointer-events:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `pointer-events: none` | Abaikan peristiwa penunjuk |
| `auto` | `pointer-events: auto` | Peristiwa penunjuk normal |

## Contoh

```html no-preview
<div visual="pointer-events:none">Click through</div>
```

## Pratonton

### Peristiwa Penunjuk

`visual="pointer-events:none"` — Jadikan elemen boleh klik tembus atau interaktif

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="bg:primary text:white rounded:small pointer-events:auto">auto (clickable)</div>
  <div space="p:small" visual="bg:neutral-400 text:white rounded:small pointer-events:none">none (click-through)</div>
</div>
```
