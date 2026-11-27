# Isolation

Cipta konteks tindanan baharu

## Sintaks
```
layout="isolation:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `isolate` | `isolation: isolate` | Cipta konteks tindanan |
| `auto` | `isolation: auto` | Pengasingan automatik |

## Contoh

```html no-preview
<div layout="isolation:isolate">Isolated</div>
```

## Pratonton

### Pengasingan

`layout="isolation:isolate"` — Cipta konteks tindanan baharu

```html
<div layout="relative" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="isolation:isolate" space="p:small" visual="bg:primary text:white rounded:small">isolation:isolate</div>
</div>
```
