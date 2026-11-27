# Resize

Kawal saiz semula elemen

## Sintaks
```
visual="resize:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `none` | `resize: none` | Tiada saiz semula |
| `both` | `resize: both` | Saiz semula kedua-dua |
| `x` | `resize: horizontal` | Saiz semula mendatar |
| `y` | `resize: vertical` | Saiz semula menegak |

## Contoh

```html no-preview
<textarea visual="resize:y">Vertical resize only</textarea>
```

## Pratonton

### Ubah Saiz

`visual="resize:both"` — Seret pemegang di sudut setiap medan

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:none border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:none</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:x border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:x</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:y border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:y</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <textarea space="w:[160px] h:[64px] p:small" visual="resize:both border-w:thin border:neutral-400 rounded:small">Resize me</textarea>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">resize:both</figcaption>
  </figure>
</div>
```
