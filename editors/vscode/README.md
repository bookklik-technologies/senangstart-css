# SenangStart CSS IntelliSense

Completions, generated CSS on hover, live diagnostics with typo quick fixes, and editable colour swatches for `layout`, `space`, and `visual` attributes.

Supports HTML, JSX/TSX, JavaScript/TypeScript templates, Vue, Svelte, Astro, PHP and Blade. Suggestions understand stacked variants, theme values, custom utilities, plugins, and configured attribute prefixes. Literal JSX and Vue bindings are supported; dynamic expressions are skipped.

## Install

Build the extension from the repository root (Node 22 or newer):

```sh
npm ci
npm run package:editor
code --install-extension .release/senangstart-css-0.5.0.vsix
```

You can also use **Extensions: Install from VSIX…** in the command palette. The extension bundles the v0.5.0 runtime and works without a local npm installation. It prefers the project's installed `@bookklik/senangstart-css/language` API when available.

## Use

Type inside a utility attribute, for example `space="tab:hover:p:me"`, or press **Ctrl+Space**. Select `medium` to insert `tab:hover:p:medium`. Hover a complete token to see the generated CSS. Invalid tokens appear in Problems; use **Quick Fix…** to accept a validated spelling correction. Click a colour swatch to replace its value with an arbitrary hex colour, retaining variants and important modifiers.

The nearest `senangstart.config.{js,mjs,cjs,json,ts,mts}` between a document and its workspace folder supplies the theme, prefix, utilities and variants. Each project in a multi-folder workspace is resolved independently. TypeScript configs need an extension host with Node type stripping, as with the CLI. Config creation, changes and deletion trigger a reload. Imported config helpers follow Node's module caching; use **Developer: Reload Window** after changing those helpers or upgrading the installed framework package.

In an untrusted workspace, only the bundled defaults are used. Workspace packages and executable configuration are loaded after trust is granted. If configuration fails to load, project language features pause and the reason appears in **SenangStart CSS: Show Output**.

## Settings

| Setting | Default | Purpose |
| --- | --- | --- |
| `senangstart.enable` | `true` | Enable language features. |
| `senangstart.validate` | `true` | Show token diagnostics. |
| `senangstart.colorDecorators` | `true` | Show swatches and colour picker. |
| `senangstart.configFile` | `""` | Override discovery with an absolute or workspace-relative config path. |

Use **SenangStart CSS: Reload Project** to refresh the configuration manually. Remote workspaces are supported through the remote extension host; virtual browser-only workspaces are not supported.

## Development

From the repository root:

```sh
npm run build:editor
npm run test:editor
npm run package:editor
```

`test:editor` launches an isolated VS Code Extension Development Host, using `VSCODE_EXECUTABLE` when set, an installed Windows VS Code when available, or a downloaded stable build. It checks the registered providers through VS Code commands. It does not modify your VS Code profile.
