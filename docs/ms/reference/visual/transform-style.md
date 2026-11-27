# Transform Style

Kekalkan ruang 3D untuk elemen transformasi bersarang

## Sintaks
```
visual="transform-style:[value]"
```

## Nilai

| Nilai | CSS Output | Huraian |
|-------|------------|-------------|
| `flat` | `transform-style: flat` | Ratakan anak 3D |
| `preserve-3d` | `transform-style: preserve-3d` | Kekalkan kedalaman 3D |

## Contoh

```html no-preview
<div visual="transform-style:preserve-3d">Nested 3D transforms preserved</div>
```

## Pratonton

### Gaya Transformasi

`visual="transform-style:preserve-3d"` — Rata atau kekalkan 3D untuk transformasi bersarang

```html
<div layout="flex" space="g:big p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">flat</span>
    <div space="p:medium" visual="perspective:normal transform-style:flat rotate-x:20">
      <div space="p:small" visual="bg:primary text:white rounded:small rotate-y:45">flat</div>
    </div>
  </div>
  <div layout="flex col" space="g:tiny">
    <span visual="text:neutral-500 text-size:mini">preserve-3d</span>
    <div space="p:medium" visual="perspective:normal transform-style:preserve-3d rotate-x:20">
      <div space="p:small" visual="bg:success text:white rounded:small rotate-y:45">3D</div>
    </div>
  </div>
</div>
```
