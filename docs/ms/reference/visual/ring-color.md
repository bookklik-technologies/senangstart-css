# Ring Color

Tetapkan warna cincin

## Sintaks
```
visual="ring-color:[color]/[opacity]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `primary` | `--ss-ring-color: var(--c-primary)` | Warna cincin utama |
| `blue-500` | `--ss-ring-color: var(--c-blue-500)` | Warna cincin biru |

## Contoh

```html no-preview
<button visual="ring:small ring-color:primary">Colored ring</button>
<button visual="ring:small ring-color:primary/50">50% opacity ring</button>
```

## Pratonton

### Warna Cincin

`visual="ring-color:primary"` — Tetapkan warna cincin fokus

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small p-x:medium" visual="ring:regular ring-color:primary bg:white dark:bg:neutral-800 rounded:small">primary</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-color:danger bg:white dark:bg:neutral-800 rounded:small">danger</button>
  <button space="p:small p-x:medium" visual="ring:regular ring-color:success bg:white dark:bg:neutral-800 rounded:small">success</button>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="ring-color:[color]/[opacity]"
```
