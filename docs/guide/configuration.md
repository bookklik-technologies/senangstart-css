# Configuration

Customize SenangStart CSS with `senangstart.config.mjs` (ESM), `.js`, `.cjs` (CommonJS), or `.json`. On Node with native TypeScript support, `.ts` and `.mts` are also auto-discovered; `.cts` must be selected explicitly.

Discovery checks the project working directory in this order: `.js`, `.mjs`, `.cjs`, `.json`, then `.ts` and `.mts` when supported. If no config is found, the defaults apply. A missing explicit path or an invalid config is an error.

## Creating a Config File

Run the init command to create a config file:

```bash
senangstart init
```

`init` uses `.mjs` unless your project's `package.json` declares `"type": "module"`, in which case it uses `.js`. The CLI, Node API, Vite plugin, and PostCSS plugin reload edits to both ESM and CommonJS configs when fresh loading is enabled. Imported helper modules are not recursively refreshed.

Or create it manually:

```javascript
// senangstart.config.mjs
export default {
  // Files to scan for SenangStart attributes
  content: [
    './**/*.html',
    './src/**/*.{html,jsx,tsx,vue,svelte}',
    './components/**/*.{html,jsx,tsx}'
  ],

  // Output configuration
  output: {
    css: './public/senangstart.css',
    minify: true,
    aiContext: null,
    typescript: null
  },

  // Build behavior
  build: {
    ignoreInvalid: false  // true = warn instead of failing on invalid tokens
  },

  // Base reset styles (disable if you have your own reset)
  preflight: true,

  // Theme customization
  theme: {
    // Your overrides here
  }
}
```

## Content Patterns

Specify which files to scan:

```javascript
content: [
  './**/*.html',           // All HTML files
  './src/**/*.jsx',        // React components
  './pages/**/*.vue',      // Vue pages
  './components/**/*.svelte'
]
```

## Output Options

| Option | Default | Description |
|--------|---------|-------------|
| `css` | `./public/senangstart.css` | Output CSS file path |
| `minify` | `false` | Minify the generated CSS |
| `aiContext` | `null` | Opt-in output path for an AI assistant context file, e.g. `./.cursorrules` |
| `typescript` | `null` | Opt-in output path for generated TypeScript definitions, e.g. `./types/senang.d.ts` |

Side outputs only overwrite files carrying the SenangStart generated-file marker. Existing user-authored files are preserved and listed in `result.outputs.skipped` by the Node API.

## Build Options

| Option | Default | Description |
|--------|---------|-------------|
| `build.ignoreInvalid` | `false` | When `false` (default), the build **fails with exit code 1** if invalid tokens are found. Set `true` (or pass `--ignore-invalid`) to log warnings instead — useful during migration. |

The top-level `ignoreInvalid` alias is also accepted. If both are set, `build.ignoreInvalid` takes precedence. The `$schema` field in JSON configs is editor metadata, not a runtime option.

## Preflight

Preflight is the opinionated base reset applied to your output. It is enabled by default:

```js
preflight: true   // default — include base reset
// preflight: false  // disable if you already have your own reset/normalize
```

See [Preflight](/guide/preflight) for what it includes, or the [migration guide](/guide/migration) for when to disable it.

## Dark Mode

SenangStart supports two dark mode strategies:

| Option | Config | How It Works |
|--------|--------|-------------|
| **Media** (default) | `darkMode: 'media'` | Follows OS preference via `@media (prefers-color-scheme: dark)`. No JS required, but users cannot manually toggle. |
| **Selector** | `darkMode: 'selector'` | Uses a `.dark` class on `<html>` or `<body>`. You control the toggle with JavaScript — ideal for sites with a dark mode switch. |
| **Custom** | `darkMode: ['selector', '.my-theme']` | Uses any CSS selector of your choice for maximum flexibility. |

```js
export default {
  darkMode: 'selector',  // Enable manual dark mode toggle
  // darkMode: 'media',  // Follow OS preference (default)
  // darkMode: ['selector', '.theme-dark'],  // Custom selector
}
```

> **Tip:** The `'media'` strategy requires no code but cannot be toggled by the user on the page. Use `'selector'` if you want to offer a manual dark mode button.

## Theme Customization

### Custom Spacing

```javascript
theme: {
  spacing: {
    'tiny': '2px',       // Override existing
    'huge': '256px',     // Add new scale
    'massive': '512px'
  }
}
```

### Custom Colors

```javascript
theme: {
  colors: {
    'brand': '#38BDF8',
    'accent': '#EC4899',
    'custom': '#FF5733'
  }
}
```

### Custom Breakpoints

```javascript
theme: {
  screens: {
    'mob': '480px',
    'tab': '768px',
    'lap': '1024px',
    'desk': '1280px',
    'wide': '1536px'    // Add wider breakpoint
  }
}
```

### Custom Shadows

```javascript
theme: {
  shadow: {
    'glow': '0 0 20px rgba(59, 130, 246, 0.5)',
    'inset': 'inset 0 2px 4px rgba(0,0,0,0.1)'
  }
}
```

## Full Example

```javascript
export default {
  content: [
    './src/**/*.{html,jsx,tsx}',
    './components/**/*.vue'
  ],

  output: {
    css: './dist/styles.css',
    minify: true,
    aiContext: './.cursorrules',
    typescript: './src/types/senang.d.ts'
  },

  theme: {
    spacing: {
      'huge': '256px'
    },
    colors: {
      'brand': '#38BDF8',
      'accent': '#EC4899'
    },
    screens: {
      'wide': '1536px'
    }
  }
}
```

## Using Custom Values

After configuring, use your custom scales:

```html no-preview
<div space="p:huge">Custom huge padding</div>
<div visual="bg:brand text:accent">Custom colors</div>
<div space="tab:p:big wide:p:huge">Custom breakpoint</div>
```

## Colour palette: hex or oklch

The default palette uses Tailwind v3's hex values. Opt into Tailwind v4's wider-gamut
oklch palette with:

```js
export default { theme: { palette: 'oklch' } };
```

Every shade (`blue-500`, …) and the semantic aliases (`primary` = blue-600, `success` =
emerald-500, `danger` = red-500, …) switch to oklch; colours you define yourself are
kept. `white`, `black` and `dark` are unchanged. The browser CDN runtime ships the hex
palette only. With the oklch palette, markup converted from Tailwind renders with
identical colours (this is how the conformance suite runs).
