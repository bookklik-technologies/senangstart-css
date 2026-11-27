# Writing Mode

Tetapkan arah penulisan untuk teks RTL/menegak

## Sintaks
```
visual="writing-mode:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `horizontal-tb` | `writing-mode: horizontal-tb` | Kiri ke kanan |
| `vertical-rl` | `writing-mode: vertical-rl` | Atas ke bawah RTL |
| `vertical-lr` | `writing-mode: vertical-lr` | Atas ke bawah LTR |
| `sideways-rl` | `writing-mode: sideways-rl` | Menyerong RTL |
| `sideways-lr` | `writing-mode: sideways-lr` | Menyerong LTR |

## Contoh

```html no-preview
<div visual="writing-mode:vertical-rl">Vertical text</div>
<div visual="writing-mode:horizontal-tb">Horizontal text</div>
```

## Pratonton

### Mod Penulisan

`visual="writing-mode:vertical-rl"` — Susun teks secara mendatar atau dalam baris menegak

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:small" visual="writing-mode:horizontal-tb bg:primary text:white rounded:small">writing-mode:horizontal-tb</div>
  <div space="p:small" visual="writing-mode:vertical-rl bg:primary text:white rounded:small">writing-mode:vertical-rl</div>
  <div space="p:small" visual="writing-mode:vertical-lr bg:primary text:white rounded:small">writing-mode:vertical-lr</div>
</div>
```
