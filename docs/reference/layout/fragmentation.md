# Fragmentation

Control page/column breaks and how box decorations render across fragments

## Syntax
```
layout="break-before:[value] break-after:[value] break-inside:[value] box-decoration:[slice|clone]"
```

## Values

| Property | CSS Output | Description |
|--------|------------|-------------|
| `break-before` | `break-before: page` | `break-before:page` — break-before:page / break-after:page |
| `break-inside` | `break-inside: avoid` | `break-inside:avoid` — break-inside:avoid keeps a block together |
| `box-decoration` | `box-decoration-break: clone` | `box-decoration:clone` — box-decoration:clone repeats padding/border per line |

## Examples

```html no-preview
<section layout="print:break-before:page">Chapter</section>
<figure layout="break-inside:avoid">…</figure>
```

## Preview

### Fragment breaks

`layout="box-decoration:clone"` — Fragment breaks

```html
<div space="p:medium" visual="bg:neutral-100 dark:bg:neutral-900 rounded:medium">
  <span layout="box-decoration:clone" space="p-x:small" visual="bg:primary text:white rounded:small leading:loose">box-decoration:clone keeps padding and radius on every wrapped line of this inline text</span>
</div>
```
