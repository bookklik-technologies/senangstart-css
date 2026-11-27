# Touch Action

Kawal interaksi sentuh

## Sintaks
```
visual="touch:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `touch-action: auto` | Sentuh lalai |
| `none` | `touch-action: none` | Lumpuhkan sentuh |
| `pan-x` | `touch-action: pan-x` | Pan mendatar |
| `pan-y` | `touch-action: pan-y` | Pan menegak |
| `pan-left` | `touch-action: pan-left` | Pan kiri |
| `pan-right` | `touch-action: pan-right` | Pan kanan |
| `pinch-zoom` | `touch-action: pinch-zoom` | Cubit untuk zum |
| `manipulation` | `touch-action: manipulation` | Pan dan cubit sahaja |

## Contoh

```html no-preview
<div visual="touch:manipulation">Touch optimized</div>
```

## Pratonton

### Tindakan Sentuh

`visual="touch:pan-x"` — Gunakan skrin sentuh untuk mencuba menatal dalam setiap kotak

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:auto bg:primary text:white rounded:small">touch:auto</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:pan-x bg:primary text:white rounded:small">touch:pan-x</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:pan-y bg:primary text:white rounded:small">touch:pan-y</div>
  <div layout="flex center" space="w:[128px] h:[80px]" visual="touch:none bg:primary text:white rounded:small">touch:none</div>
</div>
```
