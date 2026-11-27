# Background Blend Mode

Tetapkan mod campuran latar

## Sintaks
```
visual="bg-blend:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `normal` | `background-blend-mode: normal` | Campuran normal |
| `multiply` | `background-blend-mode: multiply` | Campuran darab |
| `screen` | `background-blend-mode: screen` | Campuran skrin |
| `overlay` | `background-blend-mode: overlay` | Campuran tindanan |
| `darken` | `background-blend-mode: darken` | Campuran gelap |
| `lighten` | `background-blend-mode: lighten` | Campuran cerah |

## Contoh

```html no-preview
<div visual="bg-blend:multiply">Multiplied background</div>
```

## Pratonton

### Mod Adunan Latar

`visual="bg-blend:multiply"` — Adunkan imej latar dengan warna latar

```html
<div layout="flex wrap" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:normal rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:normal</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:multiply rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:multiply</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:screen rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:screen</figcaption>
  </figure>
  <figure layout="flex col" space="g:tiny m:none">
    <div space="w:[128px] h:[80px]" visual="bg:pink-500 bg-image:[url('/senangstart-css/assets/preview/landscape.svg')] bg-size:cover bg-blend:overlay rounded:small"></div>
    <figcaption visual="text-size:mini text:neutral-600 dark:text:neutral-400">bg-blend:overlay</figcaption>
  </figure>
</div>
```
