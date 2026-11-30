# Logical Size

Saiz sebaris (lebar dalam tulisan mendatar) dan saiz blok (tinggi), dengan varian min/maks

## Sintaks
```
space="{inline|block|min-inline|max-inline|min-block|max-block}:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `inline` | `inline-size: var(--s-{value})` | Saiz sebaris |
| `block` | `block-size: var(--s-{value})` | Saiz blok |
| `min-inline` | `min-inline-size: var(--s-{value})` | Saiz sebaris minimum |
| `max-inline` | `max-inline-size: var(--s-{value})` | Saiz sebaris maksimum |
| `min-block` | `min-block-size: var(--s-{value})` | Saiz blok minimum |
| `max-block` | `max-block-size: var(--s-{value})` | Saiz blok maksimum |

## Contoh

```html no-preview
<div space="inline:full max-inline:tw-2xl">Readable column</div>
<div space="min-block:dvh">Full viewport height</div>
```

## Pratonton

### Saiz sebaris & blok

`space="inline:half"` — Saiz sebaris & blok

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="inline:half block:tw-16" visual="bg:primary text:white rounded:small">inline:half block:tw-16</div>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/width)
