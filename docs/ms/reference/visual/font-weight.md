# Font Weight

Tetapkan berat fon

## Sintaks
```
visual="font:[weight]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `normal` | `font-weight: var(--fw-normal)` | Berat normal |
| `medium` | `font-weight: var(--fw-medium)` | Berat sederhana |
| `bold` | `font-weight: var(--fw-bold)` | Berat tebal |

## Contoh

```html no-preview
<div visual="font:bold">Bold text</div>
<div visual="font:tw-semibold">Semibold text</div>
```

## Pratonton

### Berat Fon

`visual="font:bold"` — Kawal ketebalan teks

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="font:normal">normal</span>
  <span visual="font:medium">medium</span>
  <span visual="font:bold">bold</span>
</div>
```

## Nota

> [!TIP]
> **Sokongan Skala Tailwind**
> 
> Gunakan awalan `tw-` untuk mengakses skala berat fon Tailwind: `font:tw-thin` (100), `font:tw-semibold` (600), `font:tw-extrabold` (800)
> 
> [Rujukan](https://tailwindcss.com/docs/font-weight)
