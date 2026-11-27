# Transition Delay

Tetapkan kelewatan peralihan

## Sintaks
```
visual="delay:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `instant` | `transition-delay: 75ms` | Kelewatan 75ms |
| `quick` | `transition-delay: 100ms` | Kelewatan 100ms |
| `fast` | `transition-delay: 150ms` | Kelewatan 150ms |
| `normal` | `transition-delay: 200ms` | Kelewatan 200ms |
| `slow` | `transition-delay: 300ms` | Kelewatan 300ms |

## Contoh

```html no-preview
<div visual="transition:all delay:slow">Delayed transition</div>
```

## Pratonton

### Kelewatan Peralihan

`visual="delay:slow"` — Kelewatan sebelum peralihan bermula

```html
<div layout="flex" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <button space="p:small" visual="bg:primary text:white rounded:small transition:all delay:instant hover:scale:110">instant</button>
  <button space="p:small" visual="bg:primary text:white rounded:small transition:all delay:slow hover:scale:110">slow</button>
</div>
```

## Nilai Arbitrari

Gantikan ruang letak dalam kurungan segi empat dengan nilai yang sesuai. Jika terdapat pilihan dalam `{...}`, pilih satu sahaja.

```
visual="delay:[value]"
```
