# CSS-first Configuration & Directives

Everything you can put in `senangstart.config.js` can also live in your stylesheet, using the same directives as Tailwind CSS v4. The PostCSS plugin, the Vite plugin, `senangstart build --input` and the browser JIT all process them.

```css
/* src/app.css */
@import "senangstart";

@source "../resources/views/**/*.blade.php";
@source not "../resources/views/legacy/**";

@theme {
  --color-brand: #ff6600;
  --font-display: "Satoshi", sans-serif;
  --spacing-gutter: 22px;
  --breakpoint-3xl: 1920px;
}

@utility glass {
  backdrop-filter: blur(12px);
  background-color: rgb(255 255 255 / 0.1);
}

@custom-variant theme-midnight (&:where([data-theme=midnight] *));

@layer components {
  .btn {
    @apply inline-flex items:center p-x:medium p-y:small rounded:big bg:brand text:white hover:bg:brand/80 tab:p-x:big;
    font-family: theme(--font-display);
    margin-top: --spacing(2);
    @variant theme-midnight { color: navy; }
  }
}
```

```bash
npx senangstart build --input src/app.css --output dist/app.css
npx senangstart dev   --input src/app.css --output dist/app.css   # watches app.css too
```

With Vite or PostCSS, import the stylesheet as usual. Files that use any directive are processed automatically ([integrations](/guide/integrations)).

## Directives

| Directive | What it does |
|---|---|
| `@import "senangstart";` / `@senangstart;` | Where the generated utilities go |
| `@theme { --color-x: …; }` | Adds theme tokens. They become utility values (`bg:x`) and CSS variables (`var(--color-x)`) |
| `@utility name { … }` | A keyword utility usable in **any** attribute (`visual="glass"`, `layout="glass"`). May `@apply` other utilities |
| `@utility name-* { prop: --value(integer); }` | A valued utility: `name:4`. Also accepts `--value(number)`, `--value(percentage)`, `--value(--namespace-*)` and arbitrary `name:[..]` values |
| `@custom-variant name (selector);` | A variant (`name:bg:red`). Accepts `&` selectors (`&:hover, &:focus`), ancestor selectors (`[data-x] &`) and `@media`/`@supports` |
| `@source "glob";` / `@source not "glob";` | Adds/ignores content files (relative to the stylesheet) |
| `@source inline("visual=bg:primary p:big");` | Always generate these tokens (safelist) |
| `@config "./senangstart.config.js";` | Loads a config file |
| `@plugin "./my-plugin.js";` | Loads a [plugin](/guide/plugins) |
| `@apply tokens;` | Inlines utilities into your own rule (see below) |
| `@variant name { … }` | Applies a variant to declarations inside a rule (`@variant hover`, `@variant dark`, `@variant tab`, custom variants …) |
| `@reference "…";` | Accepted for Tailwind compatibility; not needed (`@apply` never duplicates the stylesheet) |
| `@layer base \| components \| utilities` | Mapped to SenangStart's `senangstart.base` / `.components` / `.utilities` cascade layers, so components never beat utilities |

## `@apply`

`@apply` takes SenangStart tokens. The attribute is inferred (`flex` → layout, `p:big` → space, `bg:red` → visual). Use a group when a token exists in more than one attribute:

```css
.prose-link { @apply visual(content:none underline) space(p-x:tiny); }
```

Variants become nested rules: `hover:` → `&:hover`, `tab:` → `@media`, `dark:` → the dark-mode media query or selector. `!` marks one token important; `@apply … !important;` marks them all.

Migrating? `tw(...)` accepts Tailwind classes directly:

```css
.card { @apply tw(rounded-xl bg-white p-6 shadow-lg md:p-8); }
```

## Functions

| Function | Result |
|---|---|
| `theme(--color-brand)` · `theme(colors.red-500)` | The token's value (your theme first, then Tailwind v4's defaults: `theme(--tracking-wide)`) |
| `theme(--color-brand / 50%)` · `--theme(…)` | With an opacity: `color-mix(in oklab, … 50%, transparent)` |
| `theme(--color-x, red)` | With a fallback |
| `--spacing(4)` | `calc(0.25rem * 4)` |
| `--alpha(var(--c-primary) / 40%)` | `color-mix(in oklab, var(--c-primary) 40%, transparent)` |

## In the browser (CDN)

The JIT runtime reads `<style type="text/senangstart">`, the equivalent of Tailwind's `<style type="text/tailwindcss">`:

```html no-preview
<script src="https://unpkg.com/@bookklik/senangstart-css/dist/senangstart-css.min.js"></script>
<style type="text/senangstart">
  @theme { --color-brand: #ff6600; }
  @utility glass { backdrop-filter: blur(12px); }
  .btn { @apply p:medium rounded:big bg:brand text:white; }
</style>
```

(`@source`, `@config` and `@plugin` need a build and are ignored in the browser.)

## Theme namespaces

| `@theme` variable | Utilities |
|---|---|
| `--color-*` | `bg:`, `text:`, `border:`, `ring-color:` … every colour utility |
| `--spacing-*` | `p:`, `m:`, `g:`, `w:`, `h:`, `inset:` … |
| `--breakpoint-*` | responsive variants (`3xl:`) |
| `--container-*` | container query variants (`@sidebar:`) |
| `--radius-*` · `--shadow-*` · `--drop-shadow-*` · `--inset-shadow-*` · `--text-shadow-*` | `rounded:`, `shadow:`, `drop-shadow:`, `inset-shadow:`, `text-shadow:` |
| `--text-*` · `--font-weight-*` · `--font-*` · `--leading-*` · `--tracking-*` | `text-size:`, `font:`, `font-family:`, `leading:`, `tracking:` |
| `--blur-*` · `--perspective-*` · `--ease-*` · `--animate-*` · `--z-*` | `blur:`, `perspective:`, `ease:`, `animate:`, `z:` |
| `@keyframes` inside `@theme` | available to `animate:` |
