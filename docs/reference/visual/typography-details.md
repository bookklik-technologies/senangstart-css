# Typography Details

Font stretch, OpenType features, tab size, list marker images, overflow wrapping and fraction glyphs

## Syntax
```
visual="font-stretch:[value] font-features:[value] tab-size:[n] list-image:[url] wrap-anywhere diagonal-fractions"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `font-stretch` | `font-stretch: condensed` | `font-stretch:condensed` — Keyword or percentage (font-stretch:75) |
| `font-features` | `font-feature-settings: "smcp"` | `font-features:["smcp"]` — OpenType feature settings |
| `font-family` | `font-family: Inter,sans-serif` | `font-family:[Inter,sans-serif]` — Any font stack (also font:[Inter] and font-family:sans|serif|mono) |
| `tab-size` | `tab-size: 4` | `tab-size:4` — Width of tab characters |
| `list-image` | `list-style-image: url(/check.svg)` | `list-image:[url(/check.svg)]` — Image list markers |
| `wrap-anywhere` | `overflow-wrap: anywhere` | `wrap-anywhere` — Break long words anywhere (also wrap-break-word, wrap-normal) |
| `diagonal-fractions` | `font-variant-numeric: diagonal-fractions` | `diagonal-fractions` — 1/2 → ½ (also stacked-fractions) |

## Examples

```html no-preview
<p visual="font-stretch:condensed wrap-anywhere">Supercalifragilistic</p>
<span visual="diagonal-fractions">1/2</span>
```

## Preview

### Typography details

`visual="diagonal-fractions"` — Typography details

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <p visual="diagonal-fractions">1/2 3/4</p>
  <p visual="wrap-anywhere font-stretch:condensed">Pneumonoultramicroscopicsilicovolcanoconiosis</p>
</div>
```
