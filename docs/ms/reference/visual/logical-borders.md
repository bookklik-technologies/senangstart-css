# Logical Borders

Warna dan lebar sempadan pada sisi logik (mengikut arah tulisan)

## Sintaks
```
visual="border-{s|e|bs|be}:[color] border-{s|e|bs|be}-w:[width]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `border-s` | `border-inline-start-color: …; border-inline-start-width: …` | sisi inline-start |
| `border-e` | `border-inline-end-color: …; border-inline-end-width: …` | sisi inline-end |
| `border-bs` | `border-block-start-color: …; border-block-start-width: …` | sisi block-start |
| `border-be` | `border-block-end-color: …; border-block-end-width: …` | sisi block-end |

## Contoh

```html no-preview
<blockquote visual="border-s-w:thick border-s:primary">Quote</blockquote>
```

## Pratonton

### Sempadan mula

`visual="border-s:primary"` — Sempadan mula

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <blockquote space="p-s:medium" visual="border-s-w:thick border-s:primary">A start-side accent border.</blockquote>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/border-width)
