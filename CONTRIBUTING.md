# Contributing to SenangStart CSS

Thanks for your interest in contributing!

## Getting Started

Use Node.js 22.19+ on the 22.x line or 24.5+ on the 24.x line for the repository’s development tools. The published library and CLI still support Node.js 20+.

```bash
git clone https://github.com/bookklik-technologies/senangstart-css
cd senangstart-css
npm ci
npm test
```

## Development Workflow

| Command | Description |
|---------|-------------|
| `npm test` | Run all unit + integration tests |
| `npm run test:watch` | Watch mode |
| `npm run test:coverage` | Coverage report |
| `npm run test:visual` | Playwright visual regression tests |
| `npm run lint:css` | Stylelint CSS validation |
| `npm run build:css` | Regenerate public CSS from demo sources |
| `npm run build:dist` | Build distribution bundles |
| `npm run docs:dev` | Start VitePress docs dev server |
| `npm run test:docs-previews` | After `npm run build:dist && npm run docs:build`: open every docs page and check each live preview renders |
| `npm run compare:fixture-css` | Compare the minified and gzipped production CSS for the same conformance fixtures |

The fixture comparison uses the locked Tailwind version, exact conversion, both frameworks’ resets, and the same CSS minifier and gzip level. It measures the generated stylesheets only, not HTML, runtime JavaScript, build speed, browser rendering speed, or overall Tailwind feature parity.

## Project Structure

The repository's `senangstart.config.js` limits CSS scanning to examples,
the main playground, and documentation components. Test fixtures and Markdown
documentation contain intentionally invalid tokens or illustrative placeholders
and must not be included in the public stylesheet. Run `npm run build:css`
after changing demo utilities. Generated CSS keeps compact rule formatting and
six-digit fraction precision; Stylelint still validates its property values.

```
src/
  core/           # Shared constants + tokenizer logic
  compiler/       # Parser, CSS generators, preflight
  config/         # Default configuration
  definitions/    # Utility definitions (single source of truth)
  cdn/            # JIT runtime + Tailwind converter
  cli/            # CLI commands (init, build, dev)
  utils/          # Shared utilities (sanitizer, I/O, logger)
tests/
  unit/           # Unit tests mirroring src/ structure
  integration/    # End-to-end compiler tests
  sync/           # Docs-code sync validation
  visual/         # Playwright visual regression tests
  fixtures/       # Test HTML fixtures
```

## Code Standards

- **No comments** in source files unless the logic is non-obvious (existing code style)
- **Use Node.js native test runner** (`node --test`) — no Jest/Mocha
- **All exports must have JSDoc types** for the TypeScript definition generator
- **Definitions** in `src/definitions/` are the canonical API reference
- **Run `npm test` before committing** — CI enforces this

## Adding a New Utility

1. Add the definition in `src/definitions/` (see existing files for the schema)
2. Add CSS generation logic in `src/compiler/generators/css.js`
3. Add tests in `tests/unit/compiler/generators/css.test.js`
4. Run `npm run docs:generate`, `npm run docs:syntax`, and `npm run docs:llms` to update the reference artifacts; run `npm run docs:sync-check` to verify them. When the default vocabulary or config changes, also run `npm run generate:types` and `npm run generate:schema`. The sync tests compile public examples with the default theme.
5. Run `npm test` to verify

## Known Technical Debt

- `src/cdn/tw-conversion-engine.js`: The `convertClass()` function is a 685-line monolith with sequential regex matching. A registry-based pattern (`pattern → handler` map) would be more maintainable. Contributions to refactor this are welcome.
- `src/cli/commands/dev.js`: The watcher restart mechanism uses event re-attachment rather than proper watcher replacement.
- `types/` directory: Currently gitignored but files exist on disk. The types should either be committed or generated during `npm install`.

## Documentation previews

Every ```` ```html ```` code block in `docs/` renders a live preview above its code, in an
isolated frame that loads the CDN runtime (`docs/.vitepress/preview.js`). Snippets with
responsive prefixes get breakpoint width buttons. Write snippets as complete, standalone
fragments that look meaningful on their own: give buttons padding and a text colour, give
inputs a border width, and avoid empty elements.

Mark a block ```` ```html no-preview ```` only when it cannot run standalone: a full document,
`<script>`, Tailwind `class` markup, template syntax, or tokens that need a custom theme or
plugin. `tests/sync/doc-previews.test.js` rejects other opt-outs, malformed markup and
diagnostics, and requires every utility reference preview to use the utility it documents.
`npm run test:docs-previews` then checks the built site in Chromium.
