# Outline W

Tetapkan lebar garis luar (melukis garis pepejal melainkan outline-style ditetapkan)

## Sintaks
```
visual="outline-w:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-none)` | Tiada lebar garis luar (0px) |
| `thin` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-thin)` | Garis luar nipis (1px) |
| `regular` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-regular)` | Garis luar biasa (2px) |
| `thick` | `outline-style: var(--ss-outline-style, solid); outline-width: var(--s-thick)` | Garis luar tebal (3px) |

## Contoh

```html no-preview
<button visual="outline-w:regular outline:primary">Outlined button</button>
```

## Pratonton

### Lebar Garis Luar

`visual="outline-w:regular"` — Pilihan lebar garis luar berbeza

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:thin rounded:small">thin</div>
  <div space="p:medium" visual="outline:primary outline-w:regular rounded:small">regular</div>
  <div space="p:medium" visual="outline:primary outline-w:thick rounded:small">thick</div>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="outline-w:[value]"
```
