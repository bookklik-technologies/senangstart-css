# Logical Padding

Padding pada sisi logik (mula/akhir sebaris, mula/akhir blok) yang mengikut arah tulisan

## Sintaks
```
space="p-{s|e|bs|be}:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `p-s` | `padding-inline-start: var(--s-{value})` | Mula sebaris (kiri dalam LTR) |
| `p-e` | `padding-inline-end: var(--s-{value})` | Akhir sebaris (kanan dalam LTR) |
| `p-bs` | `padding-block-start: var(--s-{value})` | Mula blok (atas) |
| `p-be` | `padding-block-end: var(--s-{value})` | Akhir blok (bawah) |

## Contoh

```html no-preview
<div space="p-s:medium p-e:small">Direction-aware padding</div>
```

## Pratonton

### Padding logik

`space="p-s:big"` — Padding logik

```html
<div layout="flex" space="g:small" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p-s:big p-e:small p-bs:tiny p-be:tiny" visual="bg:primary text:white rounded:small">p-s:big</div>
  <div dir="rtl" space="p-s:big p-e:small p-bs:tiny p-be:tiny" visual="bg:primary text:white rounded:small">RTL p-s:big</div>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/padding)
