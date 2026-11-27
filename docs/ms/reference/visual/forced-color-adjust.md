# Forced Color Adjust

Kawal kelakuan mod warna paksa

## Sintaks
```
visual="forced-color:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `forced-color-adjust: auto` | Penyesuaian automatik |
| `none` | `forced-color-adjust: none` | Tiada penyesuaian |

## Contoh

```html no-preview
<div visual="forced-color:none">Preserve colors in high contrast</div>
```

## Pratonton

### Pelarasan Warna Paksa

`visual="forced-color:none"` — Perbezaan kelihatan dalam mod warna paksa seperti tema kontras Windows

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="forced-color:auto bg:primary text:white rounded:small">forced-color:auto</div>
  <div space="p:small" visual="forced-color:none bg:primary text:white rounded:small">forced-color:none</div>
</div>
```
