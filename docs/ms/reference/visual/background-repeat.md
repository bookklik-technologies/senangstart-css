# Background Repeat

Tetapkan kelakuan ulangan latar

## Sintaks
```
visual="bg-repeat:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `repeat` | `background-repeat: repeat` | Ulang kedua-dua paksi |
| `no-repeat` | `background-repeat: no-repeat` | Tiada ulangan |
| `repeat-x` | `background-repeat: repeat-x` | Ulang mendatar |
| `repeat-y` | `background-repeat: repeat-y` | Ulang menegak |
| `round` | `background-repeat: round` | Ulang bulat |
| `space` | `background-repeat: space` | Ulang berjarak |

## Contoh

```html no-preview
<div visual="bg-repeat:no-repeat">Single background</div>
```

## Pratonton

### Ulangan Latar

`visual="bg-repeat:repeat-x"` — Ulang imej latar kecil seperti jubin

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[32px_16px] bg-repeat:repeat rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-repeat:repeat</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[32px_16px] bg-repeat:repeat-x rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-repeat:repeat-x</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:neutral-300 dark:bg:neutral-700 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:[32px_16px] bg-repeat:no-repeat rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-repeat:no-repeat</figcaption>
  </figure>
</div>
```
