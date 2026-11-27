# Background Attachment

Tetapkan kelakuan lampiran latar

## Sintaks
```
visual="bg-attachment:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `fixed` | `background-attachment: fixed` | Latar tetap |
| `local` | `background-attachment: local` | Skrol tempatan |
| `scroll` | `background-attachment: scroll` | Skrol dengan halaman |

## Contoh

```html no-preview
<div visual="bg-attachment:fixed">Parallax effect</div>
```

## Pratonton

### Lampiran Latar

`visual="bg-attachment:local"` — Tatal setiap panel: latar local bergerak bersama kandungan

```html
<div layout="grid grid-cols:2" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="overflow:auto" space="h:[120px] p:small" visual="bg-image:gradient-to-b from:blue-500 to:emerald-500 bg-attachment:scroll text:white rounded:small">
    <p space="m:none h:[320px]"><strong>bg-attachment:scroll</strong> — the gradient stays with the panel</p>
  </div>
  <div layout="overflow:auto" space="h:[120px] p:small" visual="bg-image:gradient-to-b from:blue-500 to:emerald-500 bg-attachment:local text:white rounded:small">
    <p space="m:none h:[320px]"><strong>bg-attachment:local</strong> — the gradient scrolls with the text</p>
  </div>
</div>
```
