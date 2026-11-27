# CLI Build

Use the CLI for production-ready builds with optimized output.

## Installation

```bash
# Install globally
npm install -g @bookklik/senangstart-css

# Or use npx (no install)
npx @bookklik/senangstart-css init
```

## Commands

### `senangstart init`

Create a configuration file:

```bash
senangstart init
```

Use `-f` / `--force` to replace an existing config. This creates `senangstart.config.mjs` in your project root, or `senangstart.config.js` when your project's `package.json` declares `"type": "module"`. Use `--js` to explicitly request the `.js` filename.

### `senangstart build`

Compile CSS from your source files:

```bash
senangstart build
```

**Options:**

| Option | Description |
|--------|-------------|
| `--minify` | Minify the output CSS |
| `-c, --config <path>` | Path to config file |
| `-o, --output <path>` | Override the output CSS file path |
| `--cwd <dir>` | Set the project root |
| `--content <glob...>` | Override configured content globs |
| `--safelist <token...>` | Append tokens to always generate |
| `--no-preflight` | Exclude Preflight base styles |
| `--ignore-invalid` | Warn instead of failing on invalid tokens |

```bash
# Production build with minification
senangstart build --minify

# Use custom config
senangstart build --config ./custom.config.js

# Custom output path
senangstart build -o ./dist/styles.css
```

### Invalid Token Handling

By default, the build **fails with exit code 1** when invalid tokens are found (e.g. unknown utilities or malformed values). Each invalid token is listed with its attribute type:

```text
pages/bad.html:3 totally_bogus (layout) → No rule generated
```

The build may still write CSS for valid tokens before exiting with code 1. With `--json`, diagnostics are included in the JSON on stdout.

To keep building despite errors (useful during migration), either pass the flag:

```bash
senangstart build --ignore-invalid
```

or set it in your config:

```js
// senangstart.config.js
export default {
  build: {
    ignoreInvalid: true
  }
}
```

In watch mode (`senangstart dev`), the process stays alive and logs invalid tokens without exiting.

### `senangstart dev`

Watch mode for development:

```bash
senangstart dev
```

This watches your source files and rebuilds automatically on changes.

Config edits are reloaded for both ESM and CommonJS files; watch mode also detects a new auto-discovered config file. If no source files match and no safelist tokens expand, the watcher reports `NO_SOURCES`, leaves the last stylesheet in place if one exists, and rebuilds when a matching file appears.

`dev` accepts `--cwd`, `-c/--config`, `-o/--output`, `--content`, `--no-preflight`, and `--ignore-invalid`. Global flags `-q/--quiet`, `--verbose`, and `--no-color` control logging; `--json` is for `build` only.

### `senangstart convert`

Preview a migration without writing: `npx senangstart convert "src/**/*.html" "!src/legacy/**" --check`. It lists files that would change. Exit 0 means no changes; exit 1 means pending changes or an input error. Unknown classes alone are not a failure. Use the same patterns with `--write` after reviewing the selection.

Convert Tailwind markup with the installed CLI; no repository checkout is necessary. See the [migration guide](/guide/migration#automated-conversion) for inputs, output modes, and options.

## Output Files

The CLI writes the stylesheet by default. AI context and TypeScript files are opt-in:

| File | Description | Enabled by default |
|------|-------------|--------------------|
| `public/senangstart.css` | Compiled stylesheet | Yes |
| `.cursorrules` | AI context file for LLMs (`output.aiContext`) | No |
| `types/senang.d.ts` | TypeScript definitions (`output.typescript`) | No |

Set `output.aiContext` or `output.typescript` to a file path to enable it. Generated side outputs carry a marker; existing files without that marker are never overwritten.

## Project Setup

### 1. Initialize

```bash
cd your-project
npm init -y
npm i @bookklik/senangstart-css
npx senangstart init
```

### 2. Add HTML

```html no-preview
<!DOCTYPE html>
<html>
<head>
  <link rel="stylesheet" href="./public/senangstart.css">
</head>
<body>
  <div
    layout="flex col center"
    space="p:big"
    visual="bg:primary text:white rounded:big"
  >
    Hello SenangStart!
  </div>
</body>
</html>
```

### 3. Build

```bash
npx senangstart build
```

### 4. Develop

```bash
npx senangstart dev
```

## Package.json Scripts

Add these scripts to your `package.json`:

```json
{
  "scripts": {
    "build:css": "senangstart build --minify",
    "dev:css": "senangstart dev"
  }
}
```

## Integration with Frameworks

### Vite / React / Vue

Prefer the [native Vite plugin](/guide/integrations#vite). If you deliberately want a separate CLI watcher, install `concurrently` as a dev dependency and add these scripts:

```json
{
  "scripts": {
    "dev": "concurrently \"vite\" \"senangstart dev\"",
    "build": "senangstart build --minify && vite build"
  }
}
```

### Next.js

Import the generated CSS in `_app.js`:

```jsx
import '../public/senangstart.css'

function MyApp({ Component, pageProps }) {
  return <Component {...pageProps} />
}

export default MyApp
```

## CI/CD Integration

Add to your build pipeline:

```yaml
# GitHub Actions example
- name: Build CSS
  run: npx senangstart build --minify
```

## CDN vs CLI Comparison

| Feature | CDN JIT | CLI Build |
|---------|---------|-----------|
| Setup | Zero config | Requires npm |
| Build Step | None | Required |
| Performance | Runtime overhead | Pre-compiled |
| File Size | Minified JavaScript runtime | Only CSS used |
| Use Case | Prototyping | Production |
| Dynamic Content | ✅ Automatic | Requires rebuild |
