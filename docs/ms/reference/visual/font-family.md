# Font Family

Tetapkan keluarga fon

## Sintaks
```
visual="font:[family]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `sans` | `font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", "Noto Sans", Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol", "Noto Color Emoji"` | Sans-serif |
| `serif` | `font-family: ui-serif, Georgia, Cambria, "Times New Roman", Times, serif` | Serif |
| `mono` | `font-family: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, "Liberation Mono", "Courier New", monospace` | Monospace |

## Contoh

```html no-preview
<div visual="font:mono">Monospace text</div>
```

## Pratonton

### Keluarga Fon

`visual="font:sans"` — Pilih antara sans, serif, atau mono

```html
<div layout="flex col" space="g:small p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span visual="font:sans">Sans-serif font</span>
  <span visual="font:serif">Serif font</span>
  <span visual="font:mono">Monospace font</span>
</div>
```
