# Logical Inset

Ofset kedudukan pada sisi logik (inset-inline-start/end, inset-block-start/end)

## Sintaks
```
layout="inset-{s|e|bs|be}:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `inset-s` | `inset-inline-start: var(--s-{value})` | Mula sebaris |
| `inset-e` | `inset-inline-end: var(--s-{value})` | Akhir sebaris |
| `inset-bs` | `inset-block-start: var(--s-{value})` | Mula blok |
| `inset-be` | `inset-block-end: var(--s-{value})` | Akhir blok |

## Contoh

```html no-preview
<span layout="absolute inset-e:0 inset-bs:0">Badge</span>
```

## Pratonton

### Inset logik

`layout="inset-e:0"` — Inset logik

```html
<div layout="relative" space="h:tw-24" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="absolute inset-e:0 inset-bs:0" space="p:tiny" visual="bg:danger text:white rounded:small">inset-e:0</span>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/top-right-bottom-left)
