# Logical Radius

Jejari sempadan pada sudut logik (mula/akhir), dicerminkan dalam susun atur kanan-ke-kiri

## Sintaks
```
visual="rounded-{s|e|ss|se|es|ee}:[value]"
```

## Nilai

| Properti | CSS Output | Huraian |
|--------|------------|-------------|
| `rounded-s` | `border-start-start-radius: var(--r-{value}); border-end-start-radius: var(--r-{value})` | sudut rounded-s |
| `rounded-e` | `border-start-end-radius: var(--r-{value}); border-end-end-radius: var(--r-{value})` | sudut rounded-e |
| `rounded-ss` | `border-start-start-radius: var(--r-{value})` | sudut rounded-ss |
| `rounded-se` | `border-start-end-radius: var(--r-{value})` | sudut rounded-se |
| `rounded-es` | `border-end-start-radius: var(--r-{value})` | sudut rounded-es |
| `rounded-ee` | `border-end-end-radius: var(--r-{value})` | sudut rounded-ee |

## Contoh

```html no-preview
<button visual="rounded-s:big">Segment</button>
```

## Pratonton

### Sudut logik

`visual="rounded-s:big"` — Sudut logik

```html
<div layout="flex" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded-s:big">Left</button>
  <button space="p:small" visual="bg:primary/80 text:white rounded-e:big">Right</button>
</div>
```

## Nota

> [!TIP]
> **Setara Tailwind CSS**
> 
> Ditukar secara automatik oleh `sen convert`; kunci `tw-*` dan nombor mengikut Tailwind v4 dengan tepat.
> 
> [Rujukan](https://tailwindcss.com/docs/border-radius)
