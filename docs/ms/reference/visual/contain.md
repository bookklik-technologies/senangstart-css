# Contain

Pencil rendering elemen untuk prestasi

## Sintaks
```
visual="contain:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `contain: none` | Tiada pengandungan |
| `strict` | `contain: strict` | Pengandungan penuh |
| `content` | `contain: content` | Pengandungan kandungan |
| `size` | `contain: size` | Pengandungan saiz |
| `layout` | `contain: layout` | Pengandungan susun atur |
| `style` | `contain: style` | Pengandungan gaya |
| `paint` | `contain: paint` | Pengandungan lukis |

## Contoh

```html no-preview
<div visual="contain:strict">Isolated rendering</div>
<div visual="contain:content">Content isolation</div>
```

## Pratonton

### Pembendungan

`visual="contain:paint"` — Pembendungan cat memotong anak yang ditolak keluar dari kotak

```html
<div layout="flex wrap" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[120px] h:[64px] p:small" visual="contain:none bg:white dark:bg:neutral-800 border-w:thin border:neutral-400 rounded:small">
      <div space="w:[96px] p:tiny" visual="translate-x:[40px] bg:primary text:white text-size:mini rounded:small">Pushed outside</div>
    </div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">contain:none</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[120px] h:[64px] p:small" visual="contain:paint bg:white dark:bg:neutral-800 border-w:thin border:neutral-400 rounded:small">
      <div space="w:[96px] p:tiny" visual="translate-x:[40px] bg:primary text:white text-size:mini rounded:small">Pushed outside</div>
    </div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">contain:paint</figcaption>
  </figure>
</div>
```
