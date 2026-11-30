# Editor Support

The npm package includes static HTML data, framework attribute types, config schemas, and a typed language service. Static editor support works without an extension; the VS Code extension adds project-aware completions, diagnostics, hover and colour tools.

| What | Where it helps | Shipped file / entry |
|------|----------------|----------------------|
| Attribute value completions + descriptions | HTML (VS Code and other editors using the HTML language service) | `types/senang.html-data.json` (`/html-data`) |
| JSX / template attribute types | React, Preact, Solid, Vue, Svelte, Astro | `/react`, `/preact`, `/solid`, `/vue`, `/svelte`, `/astro` |
| Compile-time token validation | TS/TSX | `/typed` (`ss.*` helpers) |
| Config completions + validation | `senangstart.config.*` | `/node` (`Config`, `defineConfig`), `/schema` |
| Machine-readable token data | custom tooling, LLM prompts | `types/senang-data.json` (`/data`) |
| Context-aware editor features | VS Code extension and other editor integrations | `/language` (JavaScript API + TypeScript declarations) |

## VS Code extension

The VS Code extension provides completions that understand variants and values (`tab:hover:p:` → `medium`…), generated CSS on hover, live diagnostics with typo quick fixes, and editable colour swatches. It supports HTML, JSX/TSX, JavaScript/TypeScript templates, Vue, Svelte, Astro, PHP and Blade, including literal JSX/Vue bindings and unfinished quoted attributes.

Build and install from the repository root (Node 22+):

```sh
npm ci
npm run package:editor
code --install-extension .release/senangstart-css-0.5.0.vsix
```

Alternatively, select **Extensions: Install from VSIX…**. The extension bundles a fallback runtime, so it works without a project dependency. It prefers the project's installed language API and discovers the nearest `senangstart.config.*` between the document and workspace folder. Nested projects and multi-folder workspaces keep their own themes and prefixes. Config creation, changes and deletion reload the project. If config loading fails, features pause and the reason appears in **SenangStart CSS: Show Output**.

Settings: `senangstart.enable`, `senangstart.validate`, and `senangstart.colorDecorators` default to `true`; `senangstart.configFile` overrides discovery with an absolute or workspace-relative path. Use **SenangStart CSS: Reload Project** to refresh manually. Reload the VS Code window after upgrading the project package or changing an imported config helper, since Node caches those modules.

In untrusted workspaces, the extension uses bundled defaults without executing workspace packages or configuration. TypeScript configs require an extension host with Node type stripping. Computed expressions are skipped; diagnostics for statically written tokens follow the compiler.

### Language service API

Other editors can use the typed, editor-independent service:

```ts
import { createLanguageService } from '@bookklik/senangstart-css/language';
import { loadConfig } from '@bookklik/senangstart-css/node';

const { config } = await loadConfig(undefined, { cwd: process.cwd() });
const service = createLanguageService(config);
const source = '<div space="tab:hover:p:me">';
const items = service.complete(source, source.indexOf('me') + 2);
// Apply an item's insertText to its [start, end) range.
const diagnostics = service.diagnose(source);
const hover = service.hover(source, source.indexOf('tab:'));
const colors = service.colors('<div visual="bg:primary/50">');
```

All offsets are UTF-16, matching VS Code and JavaScript strings. Completion ranges cover the whole token; colour ranges cover only the utility value (including an opacity modifier). Diagnostics expose an optional validated `replacement` for quick fixes. Create a fresh service after configuration changes. The standalone API accepts resolved configuration; it does not watch files itself.

## HTML completions (VS Code)

Point VS Code's HTML custom data at the shipped file:

```json
// .vscode/settings.json
{
  "html.customData": [
    "./node_modules/@bookklik/senangstart-css/types/senang.html-data.json"
  ]
}
```

Reload the window. Typing `layout="`, `space="` or `visual="` now suggests every known token (layout ≈ 630, space ≈ 670, visual ≈ 1190 values) with a short description, and hovering an attribute explains the breakpoint (`mob`, `tab`, `lap`, `desk`, `print`, `tw-*`) and state (`hover`, `focus`, …) prefixes. `interact` and `listens` are listed as attributes without value completions.

Completions are offered per token, so variant-prefixed (`tab:hover:p:big`) and arbitrary (`w:[350px]`) tokens are valid even if they aren't suggested.

## Framework attribute types

The attribute types accept any string (attribute values are space-separated lists), while surfacing known single tokens as completions. Opt in once per project — usually in an ambient `.d.ts`:

| Framework | Add to | Line |
|-----------|--------|------|
| React | `src/senang-env.d.ts` (or tsconfig `"types"`) | `import '@bookklik/senangstart-css/react';` |
| Preact | `src/senang-env.d.ts` | `import '@bookklik/senangstart-css/preact';` |
| Solid | `src/senang-env.d.ts` | `import '@bookklik/senangstart-css/solid';` |
| Vue 3 (Volar / vue-tsc) | `src/env.d.ts` | `import '@bookklik/senangstart-css/vue';` |
| Svelte (svelte-check) | `src/app.d.ts` | `import '@bookklik/senangstart-css/svelte';` |
| Astro | `src/env.d.ts` | `import '@bookklik/senangstart-css/astro';` |

```ts
// src/senang-env.d.ts
import '@bookklik/senangstart-css/react';
```

```tsx
<div layout="flex col center" space="p:big m-t:small" visual="bg:primary hover:bg:blue-500" />
```

These entries are type-only — import them from `.d.ts` files (or tsconfig `"types"`), not from runtime code.

The core types are also importable directly:

```ts
import type { LayoutAttr, SpaceAttr, VisualAttr, SenangAttributes } from '@bookklik/senangstart-css';
```

## Strict validation with `ss`

For compile-time errors on typos, wrap literal values with the typed helpers. They are identity functions at runtime; validation happens in the type system:

```tsx
import { ss } from '@bookklik/senangstart-css/typed';

<div space={ss.space('p:big m-t:small')} visual={ss.visual('bg:primary hover:bg:blue-500')} />

ss.space('p:bogus');   // ✗ type error: InvalidToken<'p:bogus', 'space'>
```

Only string literals can be validated — a `string` variable is rejected, so use the plain attribute types for dynamic values.

## Types for your theme

The shipped types describe the **default** theme. If you add colors or scale values, let the build emit project-specific types:

```js
// senangstart.config.js
export default {
  output: { typescript: './src/types/senang.d.ts' }
};
```

Re-run `senangstart build` after theme changes. The generated file carries a marker header and never overwrites a file you wrote yourself. (The Vite and PostCSS plugins don't write side outputs — use the CLI for this.) See [TypeScript](/guide/typescript).

## Config file completions

**JavaScript / TypeScript configs** — use the JSDoc type or `defineConfig`:

```js
// senangstart.config.mjs
/** @type {import('@bookklik/senangstart-css/node').Config} */
export default {
  content: ['./src/**/*.{html,tsx}']
};
```

```js
import { defineConfig } from '@bookklik/senangstart-css/node';

export default defineConfig({
  content: ['./src/**/*.{html,tsx}']
});
```

**JSON configs** — reference the JSON Schema (generated from the config defaults, with descriptions and defaults for every key):

```json
{
  "$schema": "./node_modules/@bookklik/senangstart-css/schema/senangstart.config.schema.json",
  "content": ["./src/**/*.html"]
}
```

Or map it in VS Code once for every project:

```json
// .vscode/settings.json
{
  "json.schemas": [
    {
      "fileMatch": ["senangstart.config.json"],
      "url": "./node_modules/@bookklik/senangstart-css/schema/senangstart.config.schema.json"
    }
  ]
}
```

The schema is also exported as `@bookklik/senangstart-css/schema` for tools that resolve package entries.

## Token data for tooling and AI

`types/senang-data.json` (`@bookklik/senangstart-css/data`) is a compact, machine-readable list of breakpoints, states, variants, scales, colors and per-attribute tokens — useful for custom linters, editor plugins, or feeding an LLM. For an AI-assistant context file tailored to your config, set `output.aiContext` (e.g. `./.cursorrules`) and run `senangstart build`.

## Diagnostics while you type

The VS Code extension validates static utility tokens while you type and offers spelling fixes when a corrected token compiles. Without the extension, editor custom data provides static token lists. The authoritative project check remains the build: unknown tokens are reported with `file:line` by `senangstart dev`, the [Vite plugin](/guide/integrations#vite) (dev warnings / build errors) and the [PostCSS plugin](/guide/integrations#postcss).
