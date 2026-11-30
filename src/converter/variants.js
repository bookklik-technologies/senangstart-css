/**
 * Tailwind variant prefixes → SenangStart variant prefixes.
 *
 * Any number of stacked variants is supported (`md:dark:hover:bg-red-500` →
 * `tw-md:dark:hover:bg:red-500`). Returns null for a variant SenangStart cannot
 * express, in which case the whole class stays in `class=""`.
 */

const SCREENS = new Set(['sm', 'md', 'lg', 'xl', '2xl']);
const CONTAINERS = new Set(['3xs', '2xs', 'xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl', '4xl', '5xl', '6xl', '7xl']);

/** Tailwind variant names that exist in SenangStart under the same name. */
const SAME = new Set([
  'hover', 'focus', 'focus-visible', 'focus-within', 'active', 'visited', 'target', 'checked', 'indeterminate',
  'default', 'required', 'optional', 'valid', 'invalid', 'user-valid', 'user-invalid', 'in-range', 'out-of-range',
  'placeholder-shown', 'autofill', 'read-only', 'disabled', 'enabled', 'empty', 'open', 'first', 'last', 'only',
  'odd', 'even', 'first-of-type', 'last-of-type', 'only-of-type', 'inert', 'before', 'after', 'first-letter', 'first-line', 'marker',
  'selection', 'file', 'backdrop', 'placeholder', 'details-content', 'dark', 'rtl', 'ltr', 'print', 'portrait', 'landscape',
  'motion-safe', 'motion-reduce', 'contrast-more', 'contrast-less', 'forced-colors', 'inverted-colors',
  'pointer-fine', 'pointer-coarse', 'pointer-none', 'any-pointer-fine', 'any-pointer-coarse', 'any-pointer-none',
  'noscript', 'starting', '*', '**'
]);

const ARB = /^\[[^\s]+\]$/;
const LENGTH_ARB = /^\[\d*\.?\d+(px|r?em|vw|vh|ch|%)\]$/;

/** Inner variant of group-* / peer-* / in-* / not-* / has-* (a state, aria/data, or arbitrary selector). */
function innerState(v) {
  if (SAME.has(v) && !['dark', 'print', 'portrait', 'landscape', 'rtl', 'ltr', 'starting', '*', '**', 'noscript'].includes(v) && !/^(motion|contrast|forced|inverted|pointer|any-pointer)/.test(v)) return v;
  if (/^aria-(\[.+\]|[a-z]+)$/.test(v) || /^data-(\[.+\]|[a-z][a-z0-9-]*)$/.test(v)) return v;
  if (/^nth-(last-)?(of-type-)?(\d+|\[.+\])$/.test(v)) return v;
  if (ARB.test(v)) return v;
  return null;
}

/**
 * @param {string} variant - without the trailing colon
 * @returns {{ prefix: string, extra?: {cat:string,val:string} } | null}
 */
export function convertVariant(variant) {
  if (SAME.has(variant)) return { prefix: variant };

  // Responsive
  if (SCREENS.has(variant)) return { prefix: `tw-${variant}` };
  if (variant.startsWith('max-') && SCREENS.has(variant.slice(4))) return { prefix: `max-tw-${variant.slice(4)}` };
  if (variant.startsWith('min-') && SCREENS.has(variant.slice(4))) return { prefix: `tw-${variant.slice(4)}` };
  if (/^(min|max)-\[.+\]$/.test(variant)) return LENGTH_ARB.test(variant.slice(4)) ? { prefix: variant } : null;

  // Container queries: @md → @tw-md (Tailwind v4 container sizes), @[400px], @md/name
  if (variant.startsWith('@')) {
    const [size, name] = variant.slice(1).split('/');
    if (name !== undefined && !/^[a-zA-Z][\w-]*$/.test(name)) return null;
    const isMax = size.startsWith('max-');
    let key = isMax ? size.slice(4) : size;
    if (key.startsWith('min-')) key = key.slice(4);
    let ss;
    if (CONTAINERS.has(key)) ss = `tw-${key}`;
    else if (LENGTH_ARB.test(key)) ss = key;
    else return null;
    return { prefix: `@${isMax ? 'max-' : ''}${ss}${name ? `/${name}` : ''}` };
  }

  // group-* / peer-* / in-* (optionally named: group-hover/card)
  const rel = /^(group|peer|in)-(.+?)(?:\/([\w-]+))?$/.exec(variant);
  if (rel) {
    const inner = innerState(rel[2]);
    if (!inner || (rel[1] === 'in' && rel[3])) return null;
    return { prefix: `${rel[1]}-${inner}${rel[3] ? `/${rel[3]}` : ''}` };
  }

  // aria-*, data-*, has-*, not-*, nth-*, supports-*
  if (/^aria-(\[.+\]|[a-z]+)$/.test(variant)) return { prefix: variant };
  if (/^data-(\[.+\]|[a-z][a-z0-9-]*)$/.test(variant)) return { prefix: variant };
  if (/^nth-(last-)?(of-type-)?(\d+|\[[0-9n+\-_]+\])$/.test(variant)) return { prefix: variant };
  if (/^has-\[.+\]$/.test(variant)) return { prefix: variant };
  if (variant.startsWith('has-') && innerState(variant.slice(4)) && SAME.has(variant.slice(4))) return { prefix: variant };
  if (/^(not-)?supports-(\[.+\]|[a-z][a-z-]*)$/.test(variant)) return { prefix: variant };
  if (variant.startsWith('not-')) {
    const inner = variant.slice(4);
    if (SAME.has(inner) || /^\[.+\]$/.test(inner)) return { prefix: variant };
    return null;
  }
  return null;
}

/**
 * Split a Tailwind class into [variants[], base, important] respecting brackets.
 * Handles `!p-4`, `p-4!`, `hover:!p-4`, `md:dark:hover:bg-red-500`, `data-[state=open]:p-4`.
 * @param {string} cls
 */
export function splitClass(cls) {
  const parts = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < cls.length; i++) {
    const ch = cls[i];
    if (ch === '[' || ch === '(') depth++;
    else if (ch === ']' || ch === ')') depth = Math.max(0, depth - 1);
    else if (ch === ':' && depth === 0) { parts.push(cls.slice(start, i)); start = i + 1; }
  }
  parts.push(cls.slice(start));
  let base = parts.pop();
  let important = false;
  if (base.startsWith('!')) { important = true; base = base.slice(1); }
  if (base.endsWith('!') && !base.endsWith(']!')) { important = true; base = base.slice(0, -1); }
  else if (base.endsWith(']!')) { important = true; base = base.slice(0, -1); }
  return { variants: parts, base, important };
}

export default { convertVariant, splitClass };
