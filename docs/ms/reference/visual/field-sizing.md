# Field Sizing

Kawal saiz medan borang

## Sintaks
```
visual="field-sizing:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `fixed` | `field-sizing: fixed` | Saiz tetap |
| `content` | `field-sizing: content` | Saiz mengikut kandungan |

## Contoh

```html no-preview
<textarea visual="field-sizing:content">Auto-grow textarea</textarea>
```

## Pratonton

### Saiz Medan

`visual="field-sizing:content"` — Taip dalam setiap medan: saiz kandungan berkembang mengikut teks

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <input value="Type here" space="p:small" visual="field-sizing:fixed border-w:thin border:neutral-400 rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">field-sizing:fixed</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <input value="Type here" space="p:small" visual="field-sizing:content border-w:thin border:neutral-400 rounded:small">
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">field-sizing:content</figcaption>
  </figure>
</div>
```
