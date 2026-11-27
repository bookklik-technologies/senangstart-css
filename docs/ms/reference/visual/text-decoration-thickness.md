# Text Decoration Thickness

Tetapkan ketebalan hiasan teks

## Sintaks
```
visual="decoration-thickness:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `text-decoration-thickness: auto` | Ketebalan automatik |
| `from-font` | `text-decoration-thickness: from-font` | Gunakan ketebalan yang ditetapkan fon |

## Contoh

```html no-preview
<span visual="underline decoration-thickness:[3px]">3px underline</span>
<span visual="underline decoration-thickness:from-font">Font thickness</span>
```

## Pratonton

### Ketebalan Hiasan

`visual="decoration-thickness:[3px]"` — Kawal ketebalan garis bawah/atas

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="underline decoration-thickness:auto text-size:big">auto</span>
  <span visual="underline decoration-thickness:[3px] text-size:big">3px</span>
  <span visual="underline decoration-thickness:[5px] text-size:big">5px</span>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="decoration-thickness:[value]"
```
