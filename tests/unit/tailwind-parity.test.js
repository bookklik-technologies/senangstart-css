/**
 * Tailwind v4 parity: composition, value grammar, new utilities, variants and
 * the spec-driven converter. (The exhaustive checks are `npm run parity` and
 * `npm run parity:matrix`; these are fast, focused regressions.)
 */
import { test, describe } from 'node:test';
import assert from 'node:assert/strict';
import { compileSource } from '../../src/index.js';
import { convertClass, convertClasses, convertHTML } from '../../src/converter/index.js';

const utilities = (html, config = {}) => {
  const r = compileSource(html, { preflight: false, ...config });
  assert.deepEqual(r.errors || [], [], JSON.stringify(r.errors));
  return { u: r.css.slice(r.css.indexOf('Utilities */')), css: r.css };
};
const rule = (u, raw) => {
  const i = u.indexOf(`~="${raw}"`);
  assert.ok(i >= 0, `no rule for ${raw}`);
  return u.slice(i, u.indexOf('}', i));
};
const one = (cls, exact = true) => {
  const r = convertClass(cls, { exact });
  return r ? r.filter((x) => x.cat !== 'meta').map((x) => `${x.cat}=${x.val}`).join(' ') : null;
};

describe('composition', () => {
  test('filters stack instead of overriding each other', () => {
    const { u, css } = utilities('<i visual="blur:small brightness:50 drop-shadow:tw-lg"></i>');
    assert.match(rule(u, 'blur:small'), /--ss-blur: blur\(4px\); filter: var\(--ss-blur,\) var\(--ss-brightness,\)/);
    assert.match(rule(u, 'brightness:50'), /--ss-brightness: brightness\(50%\)/);
    assert.match(rule(u, 'drop-shadow:tw-lg'), /--ss-drop-shadow: drop-shadow\(0 4px 4px var\(--ss-drop-shadow-color, rgb\(0 0 0 \/ 0.15\)\)\)/);
    assert.ok(css.includes('@property --ss-blur { syntax: "*"; inherits: false; }'));
  });
  test('shadow, inset shadow, ring, offset and inset ring are layers of one box-shadow', () => {
    const { u } = utilities('<i visual="shadow:big shadow-color:primary/40 ring:2 ring-offset:2 inset-shadow:tw-sm inset-ring:1"></i>');
    for (const raw of ['shadow:big', 'ring:2', 'inset-shadow:tw-sm', 'inset-ring:1']) {
      assert.ok(rule(u, raw).includes('box-shadow: var(--ss-inset-shadow, 0 0 #0000), var(--ss-inset-ring-shadow, 0 0 #0000), var(--ss-ring-offset-shadow, 0 0 #0000), var(--ss-ring-shadow, 0 0 #0000), var(--ss-shadow, 0 0 #0000)'), raw);
    }
    assert.ok(rule(u, 'shadow:big').includes('var(--ss-shadow-color, rgba(0,0,0,0.15))'));
    assert.ok(rule(u, 'shadow-color:primary/40').includes('--ss-shadow-color: color-mix('));
  });
  test('border style composes with widths and colours in any order', () => {
    const { u } = utilities('<i visual="border-w:2 border-style:dashed border:red-500"></i>');
    assert.ok(rule(u, 'border-w:2').includes('border-style: var(--ss-border-style, solid); border-width: 2px'));
    assert.ok(rule(u, 'border-style:dashed').includes('--ss-border-style: dashed'));
    assert.ok(rule(u, 'border:red-500').includes('border-style: var(--ss-border-style, solid)'));
  });
  test('space and divide target every child but the last, and reverse', () => {
    const { u } = utilities('<i visual="space-x:tw-4 space-x:reverse divide-y-w:2"></i>');
    assert.ok(u.includes(':where([visual~="space-x:tw-4"] > :not(:last-child)) { margin-inline-start: calc(var(--tw-4) * var(--ss-space-x-reverse, 0)); margin-inline-end: calc(var(--tw-4) * calc(1 - var(--ss-space-x-reverse, 0))); }'));
    assert.ok(u.includes(':where([visual~="space-x:reverse"] > :not(:last-child)) { --ss-space-x-reverse: 1; }'));
    assert.ok(rule(u, 'divide-y-w:2').includes('border-block-end-width: calc(2px * calc(1 - var(--ss-divide-y-reverse, 0)))'));
  });
});

describe('value grammar', () => {
  test('any Tailwind spacing multiple, fractions, viewport units, container sizes', () => {
    const { u } = utilities('<i space="p:tw-13 w:1/5 h:dvh max-w:tw-2xl max-w:none m-t:-tw-2.5" layout="z:-10 aspect:3/2 z:auto"></i>');
    assert.ok(rule(u, 'p:tw-13').includes('padding: calc(0.25rem * 13)'));
    assert.ok(rule(u, 'w:1/5').includes('width: calc(1 / 5 * 100%)'));
    assert.ok(rule(u, 'h:dvh').includes('height: 100dvh'));
    assert.ok(rule(u, 'max-w:tw-2xl').includes('max-width: 42rem'));
    assert.ok(rule(u, 'max-w:none').includes('max-width: none'));
    assert.ok(rule(u, 'z:-10').includes('z-index: -10'));
    assert.ok(rule(u, 'aspect:3/2').includes('aspect-ratio: 3 / 2'));
  });
  test('Tailwind-style numbers on filters, timing and tracking', () => {
    const { u } = utilities('<i visual="grayscale:50 duration:300 delay:0 tracking:-tight leading:tw-6 opacity:35"></i>');
    assert.ok(rule(u, 'grayscale:50').includes('grayscale(50%)'));
    assert.ok(rule(u, 'duration:300').includes('transition-duration: 300ms'));
    assert.ok(rule(u, 'delay:0').includes('transition-delay: 0ms'));
    assert.ok(rule(u, 'tracking:-tight').includes('letter-spacing: 0.025em'));
    assert.ok(rule(u, 'leading:tw-6').includes('line-height: var(--tw-6)'));
  });
});

describe('modern utilities', () => {
  test('logical properties', () => {
    const { u } = utilities('<i space="p-s:tw-4 m-be:auto inline:full max-block:tw-md" layout="inset-e:0" visual="border-s-w:2 rounded-ee:big scroll-m-s:tw-2"></i>');
    assert.ok(rule(u, 'p-s:tw-4').includes('padding-inline-start: var(--tw-4)'));
    assert.ok(rule(u, 'm-be:auto').includes('margin-block-end: auto'));
    assert.ok(rule(u, 'inline:full').includes('inline-size: 100%'));
    assert.ok(rule(u, 'inset-e:0').includes('inset-inline-end: 0'));
    assert.ok(rule(u, 'border-s-w:2').includes('border-inline-start-width: 2px'));
    assert.ok(rule(u, 'rounded-ee:big').includes('border-end-end-radius: var(--r-big)'));
  });
  test('gradient masks intersect their layers', () => {
    const { u, css } = utilities('<i visual="mask-b-from:50 mask-radial-to:80 mask-radial-at:top-left"></i>');
    assert.ok(rule(u, 'mask-b-from:50').includes('mask-composite: intersect'));
    assert.ok(rule(u, 'mask-b-from:50').includes('--ss-mask-bottom-from-position: 50%'));
    assert.ok(rule(u, 'mask-radial-at:top-left').includes('--ss-mask-radial-position: top left'));
    assert.ok(css.includes('@property --ss-mask-bottom-from-position'));
  });
  test('screen-reader, flow-root, grid placement, scrollbars, fragmentation', () => {
    const { u } = utilities('<i layout="sr-only flow-root col:span-2 row:full break-inside:avoid" visual="scrollbar:thin scrollbar-thumb:primary snap-axis:x snap-mandatory wrap-anywhere"></i>');
    assert.ok(rule(u, 'sr-only').includes('clip-path: inset(50%)'));
    assert.ok(rule(u, 'col:span-2').includes('grid-column: span 2 / span 2'));
    assert.ok(rule(u, 'row:full').includes('grid-row: 1 / -1'));
    assert.ok(rule(u, 'snap-axis:x').includes('scroll-snap-type: x var(--ss-scroll-snap-strictness, proximity)'));
  });
});

describe('variants', () => {
  test('group-*, peer-* (named), in-*, *, **', () => {
    const { u } = utilities('<i layout="group group/card peer"></i><b layout="group-hover:flex group-hover/card:grid peer-checked:hidden in-focus:flex *:flex **:block"></b>');
    assert.ok(u.includes(':where([layout~="group"]:hover) [layout~="group-hover:flex"]'));
    assert.ok(u.includes(':where([layout~="group/card"]:hover) [layout~="group-hover/card:grid"]'));
    assert.ok(u.includes(':where([layout~="peer"]:checked) ~ [layout~="peer-checked:hidden"]'));
    assert.ok(u.includes(':where(*:focus) [layout~="in-focus:flex"]'));
    assert.ok(u.includes(':is([layout~="*:flex"] > *)'));
    assert.ok(u.includes(':is([layout~="**:block"] *)'));
  });
  test('nth, has-state, supports, starting, noscript, arbitrary breakpoints and containers', () => {
    const { u } = utilities('<i layout="nth-3:flex has-checked:flex supports-[display:grid]:grid starting:hidden noscript:hidden min-[600px]:flex max-[600px]:block @[400px]:grid @tw-md:flex"></i>');
    assert.ok(u.includes('[layout~="nth-3:flex"]:nth-child(3)'));
    assert.ok(u.includes('[layout~="has-checked:flex"]:has(*:checked)'));
    assert.ok(u.includes('@supports (display:grid)'));
    assert.ok(u.includes('@starting-style {'));
    assert.ok(u.includes('@media (scripting: none)'));
    assert.ok(u.includes('@media (min-width: 600px)'));
    assert.ok(u.includes('@media (width < 600px)'));
    assert.ok(u.includes('@container (min-width: 400px)'));
    assert.ok(u.includes('@container (min-width: 28rem)'));
  });
  test('config variants still win over built-in relational names', () => {
    const { u } = utilities('<i visual="group-open:bg:black"></i>', { variants: { 'group-open': '[open] &' } });
    assert.ok(u.includes('[visual~="group-open:bg:black"]:where([open] *)'));
  });
});

describe('converter (exact)', () => {
  const cases = [
    ['shadow-red-500/40', 'visual=shadow-color:red-500/40'], ['inset-shadow-sm', 'visual=inset-shadow:tw-sm'],
    ['ring', 'visual=ring:1'], ['blur-sm', 'visual=blur:tw-sm'], ['-z-10', 'layout=z:-10'], ['ps-4', 'space=p-s:tw-4'],
    ['start-4', 'layout=inset-s:tw-4'], ['w-1/5', 'space=w:1/5'], ['h-dvh', 'space=h:dvh'], ['text-sm/6', 'visual=text-size:tw-sm visual=leading:tw-6'],
    ['mask-b-from-50%', 'visual=mask-b-from:50'], ['bg-linear-45', 'visual=bg-image:linear-45'], ['col-span-full', 'layout=col-span:full'],
    ['whitespace-nowrap', 'visual=whitespace:nowrap'], ['p-(--gutter)', 'space=p:[var(--gutter)]'], ['group/card', 'layout=group/card'],
    ['group-hover/card:underline', 'visual=group-hover/card:underline'], ['@md:flex', 'layout=@tw-md:flex'], ['*:p-2', 'space=*:p:tw-2']
  ];
  for (const [cls, expected] of cases) test(cls, () => assert.equal(one(cls), expected));

  test('exact class lists keep Tailwind\'s currentColor ring default', () => {
    assert.ok(convertClasses('ring-2', { exact: true }).visual.includes('ring-color:current'));
    assert.ok(!convertClasses('ring-2 ring-blue-500', { exact: true }).visual.includes('ring-color:current'));
  });

  test('converted markup compiles without diagnostics', () => {
    const html = convertHTML('<div class="group relative flex items-center gap-4 rounded-xl bg-white/80 p-6 shadow-lg shadow-black/5 ring-1 ring-slate-900/5 backdrop-blur-sm dark:bg-slate-800 md:p-8"><p class="truncate text-sm/6 font-semibold text-slate-900 group-hover:text-sky-500 *:underline">x</p></div>', { exact: true });
    assert.ok(!/class=/.test(html), html);
    utilities(html);
  });
});

describe('output size', () => {
  test('capability fallbacks are emitted only when the capability marker is used', () => {
    const without = compileSource('<b visual="hover:bg:red-500"></b>', { preflight: false }).css;
    assert.ok(!without.includes('hoverable'));
    const withMarker = compileSource('<a layout="hoverable"><b visual="hover:bg:red-500"></b></a>', { preflight: false }).css;
    assert.ok(withMarker.includes(':where([layout~="hoverable"]:not([layout~="disabled"]):hover) [visual~="hover:bg:red-500"]'));
  });
});
