# Place Items

Pintasan untuk align-items dan justify-items

## Sintaks
```
layout="place-items:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `start` | `place-items: start` | Jajar permulaan |
| `end` | `place-items: end` | Jajar hujung |
| `center` | `place-items: center` | Jajar tengah |
| `stretch` | `place-items: stretch` | Regangkan item |

## Contoh

```html no-preview
<div layout="grid place-items:center">Centered items</div>
```

## Pratonton

### Letakkan Item Tengah

`layout="place-items:center"` — Tengahkan semua item dalam sel grid mereka

```html
<div layout="grid grid-cols:3 place-items:center" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium" style="height: 100px;">
  <span space="p:small" visual="bg:primary text:white rounded:small">1</span>
  <span space="p:small" visual="bg:primary text:white rounded:small">2</span>
  <span space="p:small" visual="bg:primary text:white rounded:small">3</span>
</div>
```
