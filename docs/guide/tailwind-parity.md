# Tailwind CSS Parity

SenangStart CSS covers the **entire Tailwind CSS v4 utility surface**. Every utility Tailwind v4.3 ships converts to SenangStart attribute syntax and renders the same: this is checked in CI for each release, not estimated.

| Check | What it proves | Result |
|---|---|---|
| `npm run parity` | Every class in Tailwind's design system (`getClassList()`) plus every variant converts and compiles with no diagnostics | **23,357 / 23,357** |
| `npm run parity:matrix` | Each class (plus composition combos and arbitrary `[…]` / `(--var)` values) is rendered twice, with Tailwind's CSS and with SenangStart's, and every computed property is compared | **23,402 / 23,402 identical** in Chromium, Firefox and WebKit |
| `npm run test:conformance` | Real component fixtures (cards, forms, lists, variants, interaction states) compute to the same styles | pass in Chromium, Firefox and WebKit |
| `directives.spec.js` (part of `test:conformance`) | A Tailwind v4 stylesheet using `@theme`, `@apply` (state, responsive, dark), `@utility`, `@custom-variant`, `@variant`, `theme()`, `--spacing()`, `--alpha()`, `@layer` is compiled by Tailwind, converted with `sen convert`, built by SenangStart; every computed property matches at rest, hovered, in dark mode and at a wide viewport | pass |

To see what Tailwind emits for a class next to SenangStart's output:

```bash
npm run tw:css -- shadow-lg ring-2 mask-b-from-50%
```

## Converting a project

```bash
npx senangstart convert "src/**/*.{html,css}" --exact --check   # preview
npx senangstart convert "src/**/*.{html,css}" --exact --write   # rewrite in place
```

Stylesheets convert too: `@import "tailwindcss"` → `@import "senangstart"`, `@apply` lists become SenangStart tokens, `@variant md` → `@variant tw-md`, and v3 `@tailwind` / `@screen` directives are rewritten. `@theme`, `@utility`, `@custom-variant`, `@source`, `theme()`, `--spacing()` and `--alpha()` keep the same syntax ([CSS-first configuration](/guide/css-first)). The `@theme` tokens and `@utility` names from the converted stylesheets are used for the markup, so `bg-brand`, `font-display` or `glass` convert. Pass `--theme-css app.css` when you convert markup separately.

`--exact` keeps Tailwind's numbers (`p-4` → `space="p:tw-4"`, `shadow-lg` → `visual="shadow:tw-lg"`) so the result renders like the original. Without it, the converter maps to SenangStart's natural scale (`p:medium`, `shadow:big`) where a close value exists.

## How Tailwind concepts map

| Tailwind | SenangStart | Notes |
|---|---|---|
| `p-4`, `p-13`, `w-1/5`, `h-dvh` | `p:tw-4`, `p:tw-13`, `w:1/5`, `h:dvh` | Any spacing multiple, any fraction, viewport units |
| `max-w-2xl`, `basis-lg`, `columns-sm` | `max-w:tw-2xl`, `basis:tw-lg`, `cols:tw-sm` | Tailwind container sizes |
| `ps-4`, `me-2`, `start-0`, `border-s-2`, `rounded-e-lg` | `p-s:tw-4`, `m-e:tw-2`, `inset-s:0`, `border-s-w:2`, `rounded-e:tw-lg` | Logical (RTL-aware) properties |
| `shadow-lg shadow-red-500/40 ring-2 ring-offset-2` | `shadow:tw-lg shadow-color:red-500/40 ring:2 ring-offset:2` | Shadow, inset shadow, ring, ring offset and inset ring are layers of one `box-shadow`; they stack |
| `blur-sm brightness-50 grayscale` | `blur:tw-sm brightness:50 grayscale:100` | Filter and backdrop-filter functions compose |
| `translate-x-4 rotate-45 scale-110` | `translate-x:tw-4 rotate:45 scale:110` | Transforms compose |
| `text-sm/6` | `text-size:tw-sm leading:tw-6` | Size with line height |
| `bg-linear-to-r from-sky-500 to-indigo-500` | `bg-image:linear-to-r from:sky-500 to:indigo-500` | Also `linear-45`, `radial`, `conic-90`, stop positions |
| `mask-b-from-50% mask-radial-to-80%` | `mask-b-from:50 mask-radial-to:80` | Composable gradient masks |
| `border-dashed border-2` | `border-style:dashed border-w:2` | Style composes with widths and colours in any order |
| `divide-y`, `space-x-4 space-x-reverse` | `divide-y-w:1`, `space-x:tw-4 space-x:reverse` | Every child but the last, like v4 |
| `group` / `group-hover:` / `group/card` / `group-hover/card:` | `layout="group"` / `group-hover:` / `layout="group/card"` / `group-hover/card:` | Also `peer-*`, `in-*`, `group-[.open]:`, `group-aria-expanded:` |
| `*:p-2`, `**:text-sm` | `*:p:tw-2`, `**:text-size:tw-sm` | Children / descendants |
| `nth-3:`, `has-checked:`, `not-first:` | same names | |
| `supports-[display:grid]:`, `starting:`, `noscript:`, `inert:` | same names | `@supports`, `@starting-style`, `@media (scripting: none)` |
| `min-[600px]:`, `max-[600px]:` | same names | Arbitrary breakpoints |
| `@container`, `@md:`, `@max-md:`, `@[400px]:`, `@md/sidebar:` | `layout="container-type:inline"`, `@tw-md:`, `@max-tw-md:`, `@[400px]:`, `@tw-md/sidebar:` | v4 container sizes (`@tw-md` = 28rem) |
| `sm:` … `2xl:` | `tw-sm:` … `tw-2xl:` | Or SenangStart's `mob:` `tab:` `lap:` `desk:` |
| `w-[350px]`, `bg-(--brand)`, `font-[Inter]` | `w:[350px]`, `bg:[var(--brand)]`, `font:[Inter]` | Arbitrary values and CSS variables |
| `[mask-type:luminance]` | `visual="[mask-type:luminance]"` | Arbitrary properties |

The default palette includes every Tailwind v4.3 colour family (including `mauve`, `olive`, `mist` and `taupe`). Set `theme: { palette: 'oklch' }` to use Tailwind v4's exact oklch values.

## Intentional differences

- **Attribute syntax.** Utilities live in `layout`, `space` and `visual` attributes instead of `class`.
- **Default ring colour.** `ring:2` uses your theme's `primary` colour; Tailwind defaults to `currentColor`. `sen convert --exact` adds `ring-color:current` when the original markup set no ring colour.
- **Variable names.** Composition variables are `--ss-*` (Tailwind: `--tw-*`).
- **`@apply` takes SenangStart tokens** (`@apply p:big hover:bg:primary`). Tailwind classes work inside `tw(…)`, and `sen convert` rewrites existing `@apply` lists for you.
- **Preflight.** SenangStart's base styles differ in small ways from Tailwind's (for example buttons get `cursor: pointer`). Utilities and directives compute identically; see [Preflight](/guide/preflight).

## CSS-first authoring

Tailwind v4's stylesheet directives are supported with the same syntax: `@theme`, `@utility` (static and `name-*` functional), `@custom-variant`, `@variant`, `@apply`, `@source` (including `not` and `inline()`), `@config`, `@plugin`, `@reference`, `theme()` / `--theme()`, `--spacing()`, `--alpha()` and `@layer base|components|utilities`. They work with PostCSS, Vite, `senangstart build --input` and in the browser via `<style type="text/senangstart">`. See [CSS-first configuration & directives](/guide/css-first).
