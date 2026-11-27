# Outline Style

Tetapkan gaya garis luar

## Sintaks
```
visual="outline-style:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `solid` | `--ss-outline-style: solid; outline-style: solid` | Garis luar pepejal |
| `dashed` | `--ss-outline-style: dashed; outline-style: dashed` | Garis luar putus-putus |
| `dotted` | `--ss-outline-style: dotted; outline-style: dotted` | Garis luar bertitik |
| `double` | `--ss-outline-style: double; outline-style: double` | Garis luar berganda |
| `none` | `--ss-outline-style: none; outline-style: none` | Tiada garis luar |

## Contoh

```html no-preview
<button visual="outline-w:regular outline:primary outline-style:dashed">Dashed outline</button>
```

## Pratonton

### Gaya Garis Luar

`visual="outline-style:dashed"` — Pilihan gaya garis luar berbeza

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:solid rounded:small">solid</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:dashed rounded:small">dashed</div>
  <div space="p:medium" visual="outline:primary outline-w:regular outline-style:dotted rounded:small">dotted</div>
</div>
```
