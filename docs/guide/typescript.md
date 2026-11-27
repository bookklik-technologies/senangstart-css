# TypeScript Integration

SenangStart CSS generates TypeScript type definitions for JSX attribute completions. For strict validation of literal token strings, use the `ss` helpers from `@bookklik/senangstart-css/typed`; see [Editor Support](/guide/editor-support#strict-validation-with-ss).

## Generated Types

`npx senangstart build` writes a project-specific declaration file only when `output.typescript` is set:

```js
// senangstart.config.js
export default {
  output: {
    typescript: './types/senang.d.ts'
  }
}
```

The generated file provides JSX attribute type augmentation for:

- **React** — `React.HTMLAttributes` interface extension
- **Vue** — `HTMLAttributes` interface extension
- **Svelte** — `svelteHTML.HTMLAttributes` declaration
- **Solid, Preact, and Astro** — framework JSX attribute augmentation

For default-theme completions without generating a file, use the [shipped framework-specific type entries](/guide/editor-support#framework-attribute-types).

### What Gets Typed

| Attribute | Type | Example Values |
|-----------|------|----------------|
| `layout` | Union of all layout keywords + colon syntax values | `'flex'`, `'grid'`, `'grid-cols:3'` |
| `space` | Union of all spacing properties with scale values | `'p:medium'`, `'m:big'`, `'w:[100px]'` |
| `visual` | Union of all visual properties with theme values | `'bg:primary'`, `'text:slate-500'` |

## Using in Your Project

### React / JSX

```tsx
// No imports needed — the .d.ts is ambient
<div layout="flex col" space="p:medium" visual="bg:white rounded:small">
  <h1 visual="text-size:big font:bold">Title</h1>
</div>
```

Supported editors offer completion for known tokens. Plain attributes accept arbitrary strings so you can use multiple tokens or dynamic values. The compiler remains the authoritative validation step.

### Vue

```vue
<template>
  <div layout="flex col" space="p:medium" visual="bg:white rounded:small">
    <h1 visual="text-size:big font:bold">Title</h1>
  </div>
</template>
```

### Configuring the Output Path

No declaration file is written by default. If you configured `./types/senang.d.ts` outside the paths already included by TypeScript, include the file along with your source paths:

```json
{
  "include": ["src", "types/senang.d.ts"]
}
```

Or place the output directly in your `src/` directory:

```js
export default {
  output: {
    typescript: './src/types/senang.d.ts'
  }
}
```

## Custom Theme Types

When you customize your theme (colors, spacing, breakpoints), the generated types automatically reflect your custom values. Re-run `npx senangstart build` after any theme changes to update the type definitions.

## Typed builds and extensions

`compileSource(html)` and `compileMultiple(files)` use the default theme. Both also accept a partial config, including custom spacing, colors, and screens together; you do not need to call `mergeConfig` first. `SenangStartConfig` types the shipped `hex` and `oklch` palettes, presets, declarative utilities, variants, and plugin callbacks.

```ts
import { compileSource, type SenangStartConfig } from '@bookklik/senangstart-css';

const config = {
  presets: ['prose'],
  theme: { palette: 'oklch', spacing: { roomy: '22px' } },
  plugins: [({ addUtility }) => addUtility('glass', { attr: 'visual', css: 'opacity: .9;' })]
} satisfies SenangStartConfig;

const result = compileSource('<article space="p:roomy" visual="prose glass"></article>', config);
```
