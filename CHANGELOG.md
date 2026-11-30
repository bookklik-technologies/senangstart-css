# Changelog

All notable changes to SenangStart CSS will be documented in this file.

---

## [0.5.0] — 2026-11-30

Tailwind CSS v4 parity, CSS-first authoring, and editor tooling.

SenangStart now covers the entire Tailwind CSS v4.3 utility surface. `npm run parity` converts and
compiles all 23,357 classes and variants in Tailwind's design system. `npm run parity:matrix` renders
23,402 probes (every class, composition combinations, arbitrary values) in Chromium, Firefox and WebKit
against Tailwind's own CSS. Every computed property matches. Both run in CI.

### Added

- **CSS-first authoring (Tailwind v4 directives).** Stylesheets processed by the PostCSS plugin, the Vite
  plugin, `senangstart build|dev --input <css>`, `build({ css, cssFrom })` and the CDN runtime
  (`<style type="text/senangstart">`) support `@theme` (tokens become utility values and CSS variables),
  `@utility` (static and `name-*` functional, usable in every attribute, may `@apply`), `@custom-variant`,
  `@variant`, `@apply` (variants become nested rules; `tw(…)` accepts Tailwind classes), `@source`
  (`not`, `inline()`), `@config`, `@plugin`, `@reference`, `theme()` / `--theme()` (with opacity and
  fallbacks; Tailwind's default tokens resolve too), `--spacing()`, `--alpha()`, and `@layer
  base|components|utilities` mapped to the SenangStart cascade layers.
- `sen convert` converts stylesheets (`@import "tailwindcss"`, `@tailwind`, `@apply`, `@variant`, `@screen`,
  `@plugin "@tailwindcss/typography|forms"`), and uses `@theme` tokens and `@utility` names from the
  converted stylesheets (or `--theme-css <file>`) when converting markup. API: `convertCSS()`, `themeFromCSS()`.
- A conformance test compiles a Tailwind stylesheet using these directives with Tailwind, converts and
  builds it with SenangStart, and compares computed styles at rest, hovered, in dark mode and at a wide viewport.
- **Editor tooling.** `@bookklik/senangstart-css/language` (context-aware completions incl. variants and
  values, generated CSS on hover, diagnostics with did-you-mean, colour swatches, using the project config)
  and a typed API. The VS Code extension in `editors/vscode` packages as an installable VSIX with a bundled
  fallback runtime, nearest-project/multi-root config discovery and live reload, typo quick fixes,
  editable colour swatches (including modern CSS colours and opacity), settings and workspace trust support.
  Completions work in unfinished literal attributes and replace complete tokens; diagnostics skip template
  expressions and use the compiler's validation. `npm run test:editor` verifies registered providers in VS Code.
- `npm run benchmark`: CSS generation time and output size vs Tailwind v4 for the same design. Typical app
  (2,344 classes): generation 35 ms vs Tailwind 44 ms; output 23.1 KB vs 22.4 KB min+gzip.
- hover:/focus:/… rules only carry the parent-capability fallback selectors (`layout="hoverable"` …) when the
  project uses that capability (smaller output).
- **Composition.** Filter and backdrop-filter functions, box-shadow layers (`shadow`, `inset-shadow`, `ring`,
  `ring-offset`, `inset-ring`) and border styles each live in their own non-inheriting `--ss-*` property and
  stack instead of overriding each other (`blur:small brightness:50`, `shadow:big ring:2`).
- **New utilities:** logical padding/margin/inset/size/borders/radius/scroll (`p-s`, `m-be`, `inset-e`,
  `inline`, `max-block`, `border-s-w`, `rounded-ee`, `scroll-m-s`); `shadow-color`, `inset-shadow`,
  `inset-ring`, `text-shadow-color`, `drop-shadow-color`; `filter:none`, `backdrop-filter:none`;
  composable gradient masks (`mask-{t|r|b|l|x|y}-{from|to}`, `mask-linear`, `mask-radial`, `mask-conic`, …);
  `col:` / `row:` placement; `break-before|after|inside`, `box-decoration`; `sr-only` / `not-sr-only`;
  `flow-root` and the remaining table display types; `font-stretch`, `font-features`, `font-family`,
  `tab-size`, `list-image`, `wrap-anywhere|break-word|normal`, `diagonal-fractions`, `stacked-fractions`;
  `translate:` / `skew:` (both axes), `scale-z`, `scale-3d`, `zoom`, `transform-box`, `transform-gpu|cpu|none`;
  `scrollbar`, `scrollbar-gutter`, `scrollbar-thumb`, `scrollbar-track`; `snap-axis` + `snap-mandatory|proximity`.
- **Values:** any Tailwind spacing multiple (`p:tw-13`), any fraction (`w:1/5`), viewport units (`h:dvh`),
  container sizes (`max-w:tw-2xl`), `aspect:3/2`, numeric `z`/filters/`duration`/`delay`, negative
  `tracking`/`indent`/`outline-offset`/grid lines, `bg-image:linear-45|linear-to-r|conic-90`, start/end
  alignment, `-safe` alignment, colour keywords for `accent:auto`, `float:start`, `clear:end`, and more.
- **Variants:** `group-*` / `peer-*` (also named: `group-hover/card:` with `layout="group/card"`), `in-*`,
  `*:` and `**:`, `nth-*`, `has-<state>`, `supports-*`, `starting:`, `noscript:`, `inert:`, `inverted-colors:`,
  `pointer-none:`, `any-pointer-*:`, `details-content:`, `only-of-type:`, arbitrary breakpoints
  (`min-[600px]:`, `max-[600px]:`) and arbitrary container queries (`@[400px]:`).
- Tailwind v4.3's `mauve`, `olive`, `mist` and `taupe` colour families in the default palette.
- Converter: a spec-driven Tailwind v4 converter covering every utility; exact mode follows Tailwind's values
  precisely. Tooling: `scripts/parity-audit.mjs`, `scripts/class-matrix.mjs`, `npm run tw:css` (Tailwind's CSS
  next to SenangStart's for any class).
- Documentation: 17 new reference pages and a [Tailwind CSS parity guide](docs/guide/tailwind-parity.md).

### Changed

- `shadow:*` values are inlined (so `shadow-color` can recolour them) and every box-shadow utility writes the
  composed `box-shadow` list.
- `space-x/y` and `divide-*` style every child except the last (Tailwind v4 model) and support `:reverse`
  for both.
- `@tw-sm` … `@tw-7xl` container variants use Tailwind v4 container sizes (`@tw-md` = 28rem) unless
  `theme.containers` is set.
- `group` / `peer` (converter) now produce native `group` / `peer` markers and `group-*` / `peer-*`
  variants instead of the capability approximation.
- `transition` / `transition:colors` / `transition:transform` property lists match Tailwind v4 (they include
  `translate`, `scale`, `rotate`, so SenangStart's composable transforms now animate).
- `font:sans|serif|mono` and the preflight default font use Tailwind v4.3's font stacks; `font:[Inter]` sets the family (numbers set the weight).
- The browser JIT budget is 55 KB gzip (53.7 KB, including the CSS directive processor).

### Fixed

- `select:*` and `hyphens:*` emit the `-webkit-` prefixed property Safari needs.
- Vite dev server: a build finishing after `server.close()` no longer re-opens file watchers (kept the
  process alive).
- `max-w:none` / `max-h:none` produced `0px` instead of `none`.
- A border colour utility could reset `border-style:dashed` back to solid.
- The converter emitted keywords that don't exist (`whitespace-nowrap`, `hyphens-auto`) and `font-family:` with
  no matching utility.

## [0.4.3] — 2026-11-27

### Changed

- `outline-w:*` now draws a solid outline unless an `outline-style:*` is set, matching Tailwind CSS v4's `outline-<width>`. Previously a width alone produced no visible outline. `outline-style:*` also sets the non-inheriting `--ss-outline-style` property.

### Documentation

- Every documentation HTML snippet renders as a live, isolated preview with breakpoint width controls for responsive code.
- 29 utility reference pages that previously showed placeholder boxes now demonstrate their own utility (backgrounds, backdrop filters, scroll snapping, writing mode, containment, and more).
- Fixed snippets that were malformed, used utilities in the wrong attribute, or rendered nothing.

## [0.4.2] — 2026-11-01

### Fixed
- `drop-shadow:*` handles multiple drop shadows and emits valid CSS for `none`.

### Changed
- Public CSS scanning is restricted to demo sources and `build:css` added; Stylelint rules adjusted for generated CSS.
- JIT browser CI runner pinned to Ubuntu 24.04.

## [0.4.1] — 2026-10-28

### Security
- Updated compatible tooling dependencies in the lockfile, including Vite, Vue, source-map-js, follow-redirects, fast-uri, and qs. Raised the VitePress Vite override to `^6.4.5`.

### Release
- Added `npm run release:check` for lint, types, docs sync, dependency auditing, golden checks, a fresh build before packaging tests, and bundle-size limits. `prepublishOnly` runs the same gate.
- Added a maintainer release checklist and package/lockfile version consistency checks.

### Fixed
- Fresh config loading now clears the CommonJS module cache as well as cache-busting ESM imports, so `.cjs` and CommonJS `.js` edits take effect in long-running builds.
- Empty builds retain resolved config metadata and content patterns for Node, Vite, and PostCSS watchers, including non-HTML sources. Node watchers now share the file scanner's default ignored directories.
- Build diagnostics use extractor locations keyed by attribute and token, avoiding incorrect files or lines when tokens also appear in another attribute, comments, or text.
- CSS minification preserves descendant combinators before pseudo-classes, including type selectors nested in media queries.

### Documentation
- Corrected English and Malay CLI/configuration guides: `init` chooses `.mjs` outside ESM projects, and AI context / TypeScript outputs are opt-in with `null` defaults and overwrite protection.
- Documented CommonJS reload behavior, non-recursive helper-module caching, and empty-project watch recovery.

## [0.4.0] — 2026-10-01

### Security
- **CRITICAL (C1):** Closed CSS injection through attribute values. Every raw token now passes a shared gate (`checkRawToken`) rejecting `{ } ; < > \\` newline/control characters and misplaced `@`; plain and bracketed values are validated by a balanced-grammar check; attribute selectors are escaped. Build and browser JIT share the same path. Covered by an 18-payload injection suite.

### Changed (BREAKING — output)
- Output is wrapped in `@layer senangstart.theme, senangstart.base, senangstart.utilities`. Set `layers: false` for unlayered output.
- Rule order is deterministic: shorthands before longhands, then declaration count, then token name; independent of file order.
- Responsive blocks ordered by numeric min-width; `print` emits `@media print`.
- Dark selector mode now uses a zero-specificity `:where(.dark, :is(.dark) *)` wrapper (matches the `.dark` element itself; `hover:` still wins in dark mode).
- Unused palette shades and `--tw-*` variables are pruned (`theme.exposeAll: true` restores them). Landing-page benchmark: 18.6 KB → 12.1 KB min, 5.68 KB → 3.54 KB gzip.

### Fixed
- `darkMode: 'class'` applied dark styles unconditionally; it is now an alias of `'selector'`.
- Custom dark selectors and arbitrary values containing commas (e.g. `rgb(1,2,3)`) are no longer split apart.
- Tokens containing quotes (e.g. `content:["hi"]`) produce valid selectors; the JIT no longer drops them.
- Removed dead `display: revert-layer` resets.

### Added — variants
- Stacked variants in any order: `dark:hover:`, `tab:dark:hover:`, `hover:focus:`.
- Structural/state: `first last only odd even first-of-type last-of-type empty visited target enabled indeterminate default autofill read-only placeholder-shown in-range out-of-range user-valid user-invalid open`.
- Pseudo-elements: `before after selection marker file backdrop first-line first-letter` (before/after get a default `content`).
- Attribute and relational: `aria-<name>`, `aria-[name=value]`, `data-<name>`, `data-[name=value]`, `has-[…]`, `not-<state>`, `not-[…]`.
- Media features: `motion-safe motion-reduce contrast-more contrast-less forced-colors portrait landscape pointer-fine pointer-coarse hover-none`, plus working `print:`.
- Direction: `rtl:` / `ltr:`.
- Breakpoint ranges: `max-tab:` and `tab-lap:`; custom `theme.screens` names now work as variants.

### Fixed
- Peer (`interact`/`listens`) selectors are only emitted for ids that something listens to.
- `compileSource()` / `compileMultiple()` accept a partial or missing config, and pass config to the tokenizer (custom screens were ignored).

### Added — diagnostics
- Tokens that produce no CSS are now specific errors instead of disappearing: `UNKNOWN_VARIANT`, `UNKNOWN_PROPERTY` (including "this is a space utility"), `UNKNOWN_VALUE` and `INVALID_VALUE`, each with a did-you-mean suggestion. Values that would reference a non-existent theme token (`bg:primry` → `var(--c-primry)`) are rejected.
- `compileSource()` / `compileMultiple()` return these diagnostics in `errors` and never write to the console.

### Fixed
- `bg:current` (and other colour utilities) emit `currentColor`; `basis:auto` / `basis:0` emit CSS keywords instead of undefined variables.

### Changed (BREAKING — output) — engine
- CSS declarations now come from a table-driven registry built from `src/definitions` (the 360-line hand-written generator and `visual-rules.js` are gone; `css.js` 1,234 → ~830 lines). 84 documented tokens that silently produced nothing in 0.3.x now work (e.g. `grid-flow:*`, `float:*`, `clear:*`, `isolation:*`, `box:*`); 81 deliberate corrections are recorded in `tests/golden/CHANGES-0.4.0.json`.
- **Transforms compose.** `rotate:`, `scale:` and `translate-*:` use the standalone CSS `rotate` / `scale` / `translate` properties; `rotate-x/y/z` and `skew-*` compose through one variable-based `transform`. Non-inheriting `@property` registrations are emitted only when used. Previously each transform utility overwrote the others.

### Fixed — utilities
- `bg-image:[url(x)]` / `mask-image:[url(x)]` are no longer double-wrapped; `mask-image:none` emits `none`.
- Negative `top:`, `inset:`, `translate-*:` values, `z:[5]`, `bg:primary/[.35]` and `calc()` auto-spacing in arbitrary values.
- Inline scales (blur, brightness, …) fall back to the defaults when a partial theme omits them.

### Changed — browser JIT (CDN)
- Bundle shrunk from 69 KB to **34 KB gzipped**: the CDN build ships an engine-only view of the utility definitions (documentation metadata stays in the Node library).
- Incremental runtime: scans only mutated elements, caches generated rules, recompiles in a microtask (the 200 ms debounce and its flash of unstyled content are gone).
- Styles are injected through a constructed `CSSStyleSheet` + `adoptedStyleSheets` (with a `<style>` fallback) and shared with every shadow root, including declarative roots and roots attached after load.
- New `window.SenangStart` API: `css()`, `tokens()`, `recompile()`, `version`. The console banner is now opt-in via `"debug": true`.
- Generated rules are memoised per config in the compiler (`generateRule`), which also speeds up CLI watch rebuilds (~19 ms → ~1.5 ms for the benchmark page).

### Added — parity features
- `!important` modifier: `!p:big` or `p:big!`.
- Arbitrary properties: `[mask-type:luminance]`, `[--brand:#123456]`, stackable with variants (`hover:[outline:none]`).
- Container queries: `@tab:` / `@max-tab:` / `@tab/name:` variants (sizes from `theme.containers`, falling back to `theme.screens`) plus `container-type:` and `container-name:` utilities.
- `prefix` option: `prefix: 'ss'` → `ss-layout` / `ss-space` / `ss-visual` (and `ss-interact` / `ss-listens`) in the extractor, generator, preflight and browser JIT; unprefixed attributes are then ignored.
- Plugin API: `utilities`, `variants`, `theme.keyframes`, `theme.animation` config keys and functional `plugins: [({ addUtilities, addVariants, addKeyframes, addAnimation, theme }) => …]`. See `docs/guide/plugins.md`.

### Changed — Tailwind converter
- One implementation (`src/converter`, exported as `@bookklik/senangstart-css/converter`) replaces the two divergent copies; `scripts/convert-tailwind.js` and the browser bundle (`window.SenangStartTW`) are thin wrappers. New CLI command: `senangstart convert <files|globs> [--write|-o out] [--exact] [--prefix ss] [--keep-class]` and `--string`.
- Proper HTML rewriting: quote-aware tag scanner; comments, `<script>`, `<style>`, `<pre>`, `<textarea>`, `data-class`, `:class` and dynamic `class={expr}` are left untouched; JSX `className="…"`/`className={"…"}`; existing `layout`/`space`/`visual` attributes are merged. The old regex corrupted attributes containing apostrophes and rewrote `data-class`.
- Converts stacked variants (`md:dark:hover:`), `!` (both forms), `max-*`, `@container` sizes, `first/last/odd/even/before/after/…`, `aria-*`, `data-*`, `has-[]`, `not-*`, `group-*`/`peer-*`, media variants, arbitrary values with type detection (`text-[14px]` → `text-size`, `bg-[url()]` → `bg-image`) and arbitrary properties.
- Fixes: `rounded-t-lg` kept its side (was `rounded`), `w-full`/`w-min`/`w-1/2` use named values, `border`/`border-2` are pixel widths in exact mode (were spacing), Tailwind **v4** shadow names in exact mode, `translate-z`, `rotate/scale/skew`, `space-x/space-y` (new `visual="space-y:…"` utility), named `max-w-*` sizes, `mask-*`, `perspective-*`, `origin-*`.
- `divide-*` and `space-*` child selectors are wrapped in `:where()` so utilities on the children win (as in Tailwind).
- New **conformance suite** (`npm run test:conformance`, runs in CI): Tailwind markup is rendered with Tailwind v4 CSS and, converted in exact mode, with SenangStart CSS; computed styles of probed elements must match (palette deltas between v4 oklch and v3 hex are reported and bounded).
- Value grammar accepts non-ASCII printable text (`content:['“']`).

### Added — gradients, palette, presets
- Gradients: `bg-image:gradient-[45deg]`, `bg-image:radial`, `bg-image:radial-[at_top]`, `bg-image:conic`, `bg-image:conic-[from_90deg]`; stop positions `from-pos:10` / `via-pos:60` / `to-pos:[95%]`; `via:` composes correctly with `from:`/`to:`. Gradient variables are registered with non-inheriting `@property`. Converter maps Tailwind v4 `bg-linear-*`, `bg-radial*`, `bg-conic*` and `from-10%`.
- `theme.palette: 'oklch'` — opt-in Tailwind v4 oklch palette generated from `tailwindcss/theme.css` (`npm run generate:oklch`); semantic colours (`primary`, `success`, …) follow it; user colours are kept. The CDN runtime keeps the hex palette. The conformance suite now runs in strict colour mode.
- `presets: ['prose', 'forms']` — opt-in typography (`visual="prose prose-lg prose-invert"`) and form-control styling in a new `senangstart.components` layer (below utilities). Options: `prose.maxWidth`, `forms.accent/border/radius`. Converter maps `prose*` classes.
- Registry gains `patterns` (regex → template) for bracketed utility values.

### Fixed — group/peer specificity
- Group (`hoverable`, `focusable`, …) and peer (`interact`/`listens`) selectors dropped from (0,4,0)/(0,5,0) to **(0,2,0)**, the same as the child's own state rules (and Tailwind v4's `group-hover:`), by wrapping the parent/peer part in `:where()`. Previously a parent's hover overrode the child's other states, e.g. a `disabled:` button inside a hovered card took the hover colour.
- State variants are ordered like Tailwind v4 (structural → hover → focus → active → enabled/disabled), so `disabled:` wins over `hover:` at equal specificity.

See `docs/guide/cascade.md` for migration notes.

### ⚠ BREAKING
- **Side outputs are opt-in.** `output.aiContext` and `output.typescript` now default to `null`. The default build no longer writes `./.cursorrules` or `./types/senang.d.ts`. Set them explicitly to re-enable. Generated files start with a marker line (`/* generated by SenangStart CSS — do not edit */` or `# generated by SenangStart CSS — do not edit`); an existing file **without** the marker is never overwritten (an error is printed, the file is skipped, the CSS build still exits 0).
- **Config errors fail the build.** A `--config` path that is missing or fails to load, an auto-discovered config that throws, or a config with wrong types (`validateConfig`) now exits with code 1. The CLI never silently falls back to defaults when a config exists.
- **Node ≥ 20** (`engines.node: ">=20.0.0"`). Node 18 is no longer supported. CI runs on 20/22/24.
- **`./cli` export is side-effect free.** `@bookklik/senangstart-css/cli` now resolves to `src/cli/program.js` (exports `program`, `createProgram`, `getVersion`) and no longer runs `program.parse()` on import. The `senangstart` / `sen` bins are unchanged.
- **Default `content` globs widened** to `html, php, blade.php, js, jsx, ts, tsx, vue, svelte, astro, md, mdx` (node_modules/.git/dist are ignored automatically).
- **Deterministic `@layer` output** (engine team): utilities are emitted inside cascade layers in a stable order; toggle with the new `layers` config field.
- `init` now writes **`senangstart.config.mjs`** (ESM) unless the nearest `package.json` has `"type": "module"` (then `.js`). Use `--js` to force `.js`, `--force` to overwrite.

### Added
- **Programmatic API** `@bookklik/senangstart-css/node` (ESM-only): `build(options)`, `watch(options, onResult)`, `loadConfig(pathOrObject, options)`, `defineConfig(cfg)`, plus `ConfigError` / `BuildError`. The CLI `build`/`dev` commands are thin wrappers over it.
- **Config**: `safelist` (raw tokens, `attr=token` strings or `{ attr, tokens }`; appended to the token set before generation), `prefix` (reserved, variant engine), `layers`, `theme.exposeAll` (engine), and `theme.extend` (Tailwind-style; merges into the base theme and wins over direct keys — previously silently ignored). `mergeConfig` deep-clones via `structuredClone`; `defaultConfig` is deeply frozen. New `validateConfig(config) → { errors, warnings }` — unknown keys warn, wrong types error; the CLI prints both.
- **Config discovery**: `senangstart.config.{js,mjs,cjs,json}` (+ `.ts`/`.mts` on Node runtimes with type stripping). Paths are `path.resolve`d, so absolute paths and configs outside cwd work. Config factories (`export default () => ({...})`) are supported. Watch mode cache-busts ESM imports so config edits apply without restart.
- **Globs via tinyglobby**: negation (`!pattern`), literal paths, brace expansion, multi-dot extensions (`*.blade.php`), nested dirs; symlinks are not followed.
- **CLI flags**: `--quiet`, `--verbose`, `--json` (machine-readable build summary on stdout), `--no-color`, `--content <glob...>`, `--safelist <token...>`, `--cwd <dir>`, `-c/--config`. `-o/--output` accepts absolute paths.
- **Diagnostics**: `file:line token (attr) → message (did you mean X?)` with a summary count; handles both the legacy token shape (`.raw/.error`, `{ type, token, message }`) and the new structured `{ raw, attrType, code, message, suggestion? }`. `--ignore-invalid` downgrades to warnings.
- **Logger**: warnings/errors go to stderr; respects `NO_COLOR`, `FORCE_COLOR=0`, `TERM=dumb` and non-TTY streams (no ANSI in CI logs).
- **Dev mode**: watches exactly the resolved `content` globs plus the config file (chokidar v3), debounced, re-creates the watcher when `content` changes, prints errors without crashing, clean SIGINT/SIGTERM shutdown.
- **Packaging**: export map entries `./node`, `./cli`, `./vite`, `./postcss`, `./schema`, `./dist/*`; `sideEffects` list; `size-limit` config (`dist/senangstart-css.min.js` ≤ 70 KB gzip, `dist/senangstart.min.css` ≤ 30 KB gzip); scripts `size`, `golden`, `typecheck`, `lint:all`, `test:packaging`; quoted recursive test globs; `.npmignore`; `publishConfig` with provenance.
- **CI**: Node 20/22/24 matrix (test → golden → docs sync → build:dist → size → typecheck), publint + `npm pack --dry-run`. **Release** workflow publishes on `v*` tags with `npm publish --provenance --access public` (requires the `NPM_TOKEN` repository secret; verifies the tag matches `package.json` version).
- Tests: `tests/unit/config-merge-validate.test.js`, `tests/unit/cli-*.test.js`, `tests/integration/cli-process.test.js` (real CLI via `child_process`), `tests/integration/cli-node-api.test.js`, `tests/packaging/manifest.test.js`.

### Fixed
- `scripts/generate-docs.js --compare` falsely reported the Malay `transition-property` docs as missing `colors`: the table parser skipped any row containing the word "Properti" (the description of that row is "Properti warna"). Header detection now inspects only the first cell.
- `-o` / `output.css` / `--config` used `path.join(process.cwd(), …)`, breaking absolute paths and rejecting configs outside cwd.
- Hand-rolled glob parser ignored negations, literal paths and multi-dot extensions.
- `mergeConfig` returned an object sharing nested references with `defaultConfig`, so consumers could mutate the defaults.

---

## [0.3.0] — 2026-05-16

### Fixed
- **CRITICAL:** Fixed uncaught `ReferenceError` in `src/utils/common.js` — `logger` imported without being required, causing runtime crashes on memory-limit batch processing.
- **Version sync:** `scripts/build-dist.js` and `src/cli/index.js` now read version dynamically from `package.json` (fixes banner showing `v0.2.0` and CLI showing `1.0.0` while actual version was `0.2.12`).
- **CLI build:** `findFiles()` now respects user's `config.content` glob patterns instead of ignoring them and walking the entire CWD with hardcoded extensions.
- **Build exit codes:** `senangstart build` now exits with code `1` on failure (no files found, all files fail, tokenization failure, CSS generation failure, write failures) so CI/CD pipelines correctly detect failures.
- **TW scale consolidation:** `src/compiler/generators/css.js` now imports Tailwind scales (`TW_SPACING`, `TW_RADIUS`, `TW_SHADOW`, `TW_FONT_SIZE`, `TW_LEADING`, `TW_FONT_WEIGHT`) from `src/core/constants.js` instead of hardcoding ~70 lines of duplicated data.

### Added
- **Source maps:** Enabled `sourcemap: true` on all esbuild dist bundles (`senangstart-css.js`, `senangstart-css.min.js`, `senangstart-tw.js`, `senangstart-tw.min.js`).
- **JIT engine debounce:** Added 200ms debounce on `MutationObserver` callback to prevent performance degradation on mutation-heavy pages (SPAs, React, live data).
- **Token caching:** JIT engine now caches the last DOM token set and skips recompilation when tokens haven't changed between mutations, avoiding redundant CSS generation.

---

## [0.2.12] — 2026-05-14

### Fixed
- Outline and ring utility bug fixes.

---

## [0.2.11] — 2026-05-13

### Changed
- Version bump.

### Added
- AGENTS.md with agent skills and workflows.
- Restructured test units.

---

## [0.2.10] — 2026-05-12

### Added
- Directional border radius utilities (`rounded-t`, `rounded-b`, `rounded-l`, `rounded-r`, `rounded-tl`, `rounded-tr`, `rounded-bl`, `rounded-br`).
- Fixed divide utilities.

### Changed
- Enhanced Tailwind converter with critical bug fixes and 44+ new utility mappings.
- Documentation sync pass — all definitions now match docs.

---

## [0.2.9] — 2026-05-10

### Fixed
- Critical bug fixes: Tailwind font scale compatibility in CSS generator.
- Removed redundant `border-style` from divide utilities.
- Added missing `--ss-divide-x-reverse` / `--ss-divide-y-reverse` CSS variables.
- Enhanced security sanitization in `src/utils/common.js`.
- Fixed parser regex for quoted attributes.

### Added
- Improved preflight with theme customization.
- Placeholder theme property with CSS variable support.
- Safe-area-inset utilities for modern devices.
- Gradient CSS variables for better flexibility.
- Scroll snap, field-sizing, and transform utility docs.

---

## [0.2.8] and earlier

### Added
- Natural Language engine (layout, space, visual tri-attribute syntax).
- JIT browser runtime with MutationObserver.
- CLI compiler (`senangstart init`, `build`, `dev`) with Commander.
- Complete Tailwind-compatible color palette (22 color families × 11 shades).
- The "Natural Object" spacing scale (none → vast-10x).
- Responsive breakpoints: `mob:`, `tab:`, `lap:`, `desk:`, `print:`.
- Dark mode support: `media` and `selector` strategies.
- State prefixes: `hover:`, `focus:`, `active:`, `disabled:`, `dark:`, `expanded:`, `selected:`.
- Group and peer interaction patterns (`interact` / `listens` attributes).
- Tailwind CSS to SenangStart conversion engine.
- Bilingual documentation (EN + MS) via VitePress.
- AI context generation (`.cursorrules`, `llms.txt`).
- TypeScript definition generation (`senang.d.ts`).
- Security: CSS injection sanitization, XSS vector blocking, path traversal protection.
- 630 automated tests (unit + integration + sync).
- CDN deployment support via unpkg.
