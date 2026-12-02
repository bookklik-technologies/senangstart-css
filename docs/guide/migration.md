# Migration Guide

Migrating to SenangStart CSS from other CSS frameworks.

## From Tailwind CSS

SenangStart provides a [Tailwind conversion engine](https://unpkg.com/@bookklik/senangstart-css/dist/senangstart-tw.min.js) that automatically translates Tailwind classes to SenangStart attribute syntax.

::: tip Try it in the browser
Open the [Playground](/playground?example=blank-tailwind), paste a Tailwind snippet and press **Convert to SenangStart**. The preview updates so you can compare the result with the original.
:::

### Automated Conversion

Preview a migration without writing: `npx senangstart convert "src/**/*.html" "!src/legacy/**" --check`. It lists files that would change. Exit 0 means no changes; exit 1 means pending changes or an input error. Unknown classes alone are not a failure. Use the same patterns with `--write` after reviewing the selection.

**Option A — npm CLI:**

```bash
npm install -D @bookklik/senangstart-css
npx senangstart convert input.html -o output.html
npx senangstart convert --string '<div class="flex p-4">Hi</div>'
npx senangstart convert "src/**/*.html" --write
```

A single file without an output flag prints only converted HTML to stdout. `-o` / `--output` writes one output file; `-w` / `--write` rewrites the inputs in place and is required for multiple files. `-s` / `--string` prints inline HTML to stdout and cannot be combined with file inputs or output flags. Use `--cwd` to set the project root, `--prefix ss` to match `config.prefix`, and `--keep-class` to retain the original class attribute. Unconverted classes stay in `class` and are reported as warnings.

**Option B — Browser (anywhere, via CDN):**

```html no-preview
<script src="https://unpkg.com/@bookklik/senangstart-css/dist/senangstart-tw.min.js"></script>
<script>
  const html = document.documentElement.outerHTML;
  const converted = window.SenangStartTW.convertHTML(html);
  console.log(converted);
</script>
```

`window.SenangStartTW` exposes `convertHTML(html)`, `convertClass(twClass)` and `convertClasses(classString)`.

**Option C — JavaScript API:** import `convertHTML`, `convertClasses`, or `convertClass` from `@bookklik/senangstart-css/converter`.

### Manual Mapping

| Tailwind | SenangStart |
|----------|-------------|
| `flex` | `layout="flex"` |
| `flex-col` | `layout="col"` |
| `items-center` | `layout="items:center"` |
| `justify-between` | `layout="between"` |
| `grid grid-cols-3` | `layout="grid grid-cols:3"` |
| `p-4` | `space="p:medium"` |
| `m-2` | `space="m:small"` |
| `gap-4` | `space="g:medium"` |
| `w-full` | `space="w:full"` |
| `bg-blue-500` | `visual="bg:blue-500"` |
| `text-white` | `visual="text:white"` |
| `rounded-lg` | `visual="rounded:medium"` |
| `shadow-md` | `visual="shadow:medium"` |
| `font-bold` | `visual="font:bold"` |
| `hover:bg-blue-700` | `visual="hover:bg:blue-700"` |
| `dark:bg-gray-800` | `visual="dark:bg:gray-800"` |
| `md:flex-row` | `layout="tw-md:row"` |

### Exact Mode (TW Prefix)

For projects that need Tailwind scale fidelity without semantic mapping:

```bash
npx senangstart convert --exact input.html -o output.html
```

This preserves supported Tailwind numeric scales using the `tw-` prefix (`space="p:tw-4"`). It is not a guarantee of identical rendering for every Tailwind project: review unconverted classes, custom theme values, and reset or cascade differences.

## From Bootstrap

Bootstrap uses component classes that don't map 1:1 to utility classes. Recommended approach:

1. **Use the CDN JIT engine** alongside your existing Bootstrap setup with preflight disabled
2. **Replace Bootstrap utilities** one section at a time
3. **Keep Bootstrap's grid** or migrate to SenangStart's native grid

```js
// senangstart.config.js
export default {
  preflight: false,  // Disable preflight to avoid conflicts with Bootstrap's reboot
}
```

## From Vanilla CSS / Other Frameworks

1. **Disable preflight** if you have your own reset/normalize
2. **Start with visual attributes** (`visual="bg:primary text:white rounded:small"`)
3. **Add layout attributes** as you refactor components
4. **Use space attributes** for padding, margin, and gap

## Upgrading Between SenangStart Versions

SenangStart is pre-1.0, meaning breaking changes may occur between minor versions. Check the [CHANGELOG](https://github.com/bookklik-technologies/senangstart-css/blob/master/CHANGELOG.md) before upgrading.

### v0.2.x → v0.3.0

- **Perspective values changed**: `small/medium/big/giant/vast` → `dramatic/near/normal/midrange/far/distant`
- **Preflight deduplicated**: The `box-sizing: border-box` rule now appears once. If you relied on the duplicate for override purposes, add your own rule.
- **CSS variable fallbacks added**: Critical spacing variables now have fallback values for edge cases.
