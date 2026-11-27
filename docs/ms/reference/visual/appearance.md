# Appearance

Kawal penampilan asli

## Sintaks
```
visual="appearance:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `appearance: none` | Buang gaya asli |
| `auto` | `appearance: auto` | Penampilan lalai |

## Contoh

```html no-preview
<select visual="appearance:none">Custom select</select>
```

## Pratonton

### Penampilan

`visual="appearance:none"` — Buang gaya pelayar asli dari elemen borang

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <select space="p:tiny" visual="appearance:auto"><option>Native</option></select>
  <select space="p:tiny" visual="appearance:none bg:white border:neutral-300 rounded:small"><option>Custom</option></select>
</div>
```
