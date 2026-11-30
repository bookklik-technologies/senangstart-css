# Logical Margin

Margin pada sisi logik yang mengikut arah tulisan (menyokong nilai negatif dan auto)

## Sintaks
```
space="m-{s|e|bs|be}:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `m-s` | `margin-inline-start: var(--s-{value})` | Mula sebaris |
| `m-e` | `margin-inline-end: var(--s-{value})` | Akhir sebaris |
| `m-bs` | `margin-block-start: var(--s-{value})` | Mula blok |
| `m-be` | `margin-block-end: var(--s-{value})` | Akhir blok |

## Contoh

```html no-preview
<span space="m-s:auto">Pushed to the end</span>
<div space="m-bs:-small">Pulled up</div>
```

## Pratonton

### Margin logik

`space="m-s:auto"` — Margin logik

```html
<div layout="flex" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span space="p:small" visual="bg:primary text:white rounded:small">Start</span>
  <span space="m-s:auto p:small" visual="bg:primary text:white rounded:small">m-s:auto</span>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/margin)
