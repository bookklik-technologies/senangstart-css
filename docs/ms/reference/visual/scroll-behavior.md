# Scroll Behavior

Tetapkan kelakuan skrol

## Sintaks
```
visual="scroll-behavior:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `auto` | `scroll-behavior: auto` | Skrol serta-merta |
| `smooth` | `scroll-behavior: smooth` | Skrol lancar |

## Contoh

```html no-preview
<html visual="scroll-behavior:smooth">Smooth scrolling</html>
```

## Pratonton

### Tingkah Laku Tatal

`visual="scroll-behavior:smooth"` — Klik pautan untuk membandingkan lompatan serta-merta dengan tatal lancar

```html
<div layout="grid grid-cols:2" space="g:medium p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="overflow:auto" space="h:[120px] p:small" visual="scroll-behavior:auto bg:white dark:bg:neutral-800 rounded:small">
    <a href="#auto-end" visual="text:primary">scroll-behavior:auto — jump to the end ↓</a>
    <p space="h:[240px] m:none"></p>
    <p id="auto-end" space="m:none" visual="font:bold">End</p>
  </div>
  <div layout="overflow:auto" space="h:[120px] p:small" visual="scroll-behavior:smooth bg:white dark:bg:neutral-800 rounded:small">
    <a href="#smooth-end" visual="text:primary">scroll-behavior:smooth — jump to the end ↓</a>
    <p space="h:[240px] m:none"></p>
    <p id="smooth-end" space="m:none" visual="font:bold">End</p>
  </div>
</div>
```
