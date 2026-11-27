# Columns

Cipta susun atur berbilang lajur

## Sintaks
```
layout="cols:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `1-12` | `columns: {n}` | N lajur |
| `auto` | `columns: auto` | Lajur automatik |

## Contoh

```html no-preview
<div layout="cols:3">Three columns</div>
```

## Pratonton

### Susun Atur Berbilang Lajur

`layout="cols:2"` — Teks mengalir ke berbilang lajur

```html
<div layout="cols:2" space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p visual="text:neutral-800 dark:text:neutral-200">This text will automatically flow into two columns. Great for newspaper-style layouts and improving readability of long text content.</p>
</div>
```
