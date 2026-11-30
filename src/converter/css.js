/**
 * Tailwind → SenangStart stylesheet conversion.
 *
 *   @import "tailwindcss";             → @import "senangstart";
 *   @tailwind base|components|utilities → @senangstart;   (v3, once)
 *   @apply px-4 py-2 hover:bg-sky-500;  → @apply space(p-x:tw-4 p-y:tw-2) visual(hover:bg:sky-500);
 *   @variant md { … }                   → @variant tw-md { … }
 *   @screen md { … }   (v3)             → @variant tw-md { … }
 *   @plugin "@tailwindcss/typography"   → a note: use presets: ['prose']
 *
 * @theme, @utility, @custom-variant, @source, @config, theme(), --spacing() and
 * --alpha() use the same syntax in SenangStart and are kept as they are.
 */
import { convertClasses, themeFromCSS } from './index.js';
import { convertVariant } from './variants.js';

const SKIP = /\/\*[\s\S]*?\*\/|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'/g;

/**
 * @param {string} css
 * @param {{ exact?: boolean }} [options]
 * @returns {{ css: string, converted: number, unknown: Map<string, number> }}
 */
export function convertCSS(css, options = {}) {
  const opts = { exact: options.exact !== false, ...options };
  // project tokens from this stylesheet's @theme (plus any passed in)
  const own = themeFromCSS(css);
  opts.theme = { ...own, ...(options.theme || {}) };
  const unknown = new Map();
  let converted = 0;
  let placedTailwind = false;

  // Work on a copy with comments/strings masked so directives inside them are ignored.
  const masks = [];
  const masked = css.replace(SKIP, (m) => {
    if (/^['"]/.test(m) && /tailwindcss/.test(m)) return m; // @import "tailwindcss" must stay visible
    masks.push(m);
    return `\u0000${masks.length - 1}\u0000`;
  });

  let out = masked
    .replace(/@import\s+(?:url\(\s*)?(['"])tailwindcss(?:\/[\w.-]+)?\1\s*\)?[^;]*;/g, () => {
      converted++;
      if (placedTailwind) return '';
      placedTailwind = true;
      return '@import "senangstart";';
    })
    .replace(/@tailwind\s+[\w-]+\s*;/g, () => {
      converted++;
      if (placedTailwind) return '';
      placedTailwind = true;
      return '@senangstart;';
    })
    .replace(/@plugin\s+(['"])@tailwindcss\/(typography|forms)\1\s*;/g, (m, q, name) => {
      converted++;
      return `/* ${name === 'typography' ? "@tailwindcss/typography → presets: ['prose']" : "@tailwindcss/forms → presets: ['forms']"} in senangstart.config */`;
    })
    .replace(/@apply\s+([^;{}]+?)(\s*!important)?\s*;/g, (m, list, imp) => {
      const r = convertClasses(list.trim(), opts);
      const groups = ['layout', 'space', 'visual'].filter((a) => r[a].length).map((a) => `${a}(${r[a].join(' ')})`);
      for (const u of r.unknown) unknown.set(u, (unknown.get(u) || 0) + 1);
      converted++;
      const note = r.unknown.length ? ` /* senangstart: no equivalent for ${r.unknown.join(' ')} */` : '';
      return groups.length ? `@apply ${groups.join(' ')}${imp || ''};${note}` : `/* @apply ${list.trim()} — no SenangStart equivalent */`;
    })
    .replace(/@(variant|screen)\s+([\w@\[\]().:/-]+)\s*\{/g, (m, kind, name) => {
      const v = convertVariant(name);
      if (!v) return m;
      converted++;
      return `@variant ${v.prefix} {`;
    });

  out = out.replace(/\u0000(\d+)\u0000/g, (m, i) => masks[Number(i)]);
  return { css: out, converted, unknown };
}

export default { convertCSS };
