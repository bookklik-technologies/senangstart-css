import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createLanguageService, findAttributes } from '../../src/language/service.js';

const ls = createLanguageService({});
const doc = '<div layout="flex ite" space="tab:hover:p:me" visual="bg:red-500 bgg:red"></div>';
const at = (s) => doc.indexOf(s) + s.length;

test('completes utilities, variants-aware values', () => {
  assert.ok(ls.complete(doc, at('flex ite')).some((c) => c.label === 'items:'));
  assert.ok(ls.complete(doc, at('tab:hover:p:me')).some((c) => c.insertText === 'tab:hover:p:medium'));
});
test('hover shows the generated rule', () => {
  assert.match(ls.hover(doc, at('bg:red-5')).css, /background-color: var\(--c-red-500\)/);
});
test('diagnostics and did-you-mean', () => {
  const d = ls.diagnose(doc);
  assert.deepEqual(d.map((x) => doc.slice(x.start, x.end)), ['ite', 'tab:hover:p:me', 'bgg:red']);
  assert.equal(d[2].suggestion, 'bg');
});
test('colour swatches', () => {
  assert.deepEqual(ls.colors(doc).map((c) => c.color), ['#EF4444']);
});

test('completes unfinished attributes and replaces the whole token at a mid-token cursor', () => {
  const unfinished = '<div space="tab:hover:p:me';
  assert.ok(ls.complete(unfinished, unfinished.length).some((c) => c.insertText === 'tab:hover:p:medium'));
  const source = '<div space="p:meXYZ!" />';
  const candidate = ls.complete(source, source.indexOf('me') + 2).find((c) => c.label === 'medium');
  assert.equal(source.slice(0, candidate.start) + candidate.insertText + source.slice(candidate.end), '<div space="p:medium!" />');
  assert.equal(ls.complete('<div class="p:me">', 16), null);
});

test('scans tags, literal framework bindings and configured prefixes without matching comments or text', () => {
  const source = `<!-- <div space="wrong"> -->
    plain space="wrong"
    <script>const text = '<div space="wrong">';</script>
    <div data-space="wrong" :space="spacing" :visual="'bg:red' + ' text:white'" />
    <div layout={"flex"} space={'p:medium'} visual={color} />
    <div :space="'p:big'" v-bind:visual="'bg:primary'" />`;
  assert.deepEqual(findAttributes(source).map((a) => a.value), ['flex', 'p:medium', 'p:big', 'bg:primary']);
  for (const attr of findAttributes(source)) assert.equal(source.slice(attr.start, attr.end), attr.value);
  const prefixed = createLanguageService({ prefix: 'ss' });
  assert.equal(prefixed.attributes('<div space="p:medium" ss-space="p:big">').length, 1);
  assert.deepEqual(prefixed.diagnose('<div ss-visual="bg:primry">').map((d) => d.replacement), ['bg:primary']);
});

test('keeps static tokens around template expressions and skips partially dynamic tokens', () => {
  const source = '<div space={`p:medium ${size ? "m:big" : "m:tiny"} p:${padding} p:medum`} />';
  const errors = ls.diagnose(source);
  assert.equal(errors.length, 1);
  assert.equal(source.slice(errors[0].start, errors[0].end), 'p:medum');
  assert.equal(errors[0].replacement, 'p:medium');
  assert.equal(ls.complete(source, source.indexOf('padding') + 3), null);
  assert.deepEqual(ls.diagnose('<div space="p:medium {{ condition ? one : two }} m:big">'), []);
  assert.deepEqual(ls.diagnose('<div space="p:medium {size} m:big">'), []);
});

test('diagnostics use compiler validation, including missing theme values and valid markers', () => {
  const source = '<div layout="hoverable group/card peer" visual="bg:primry hover:bgg:red-500 text:rebeccapurple [color:red]">';
  const errors = ls.diagnose(source);
  assert.deepEqual(errors.map((d) => source.slice(d.start, d.end)), ['bg:primry', 'hover:bgg:red-500', 'text:rebeccapurple']);
  assert.equal(errors[0].code, 'UNKNOWN_VALUE');
  assert.equal(errors[0].replacement, 'bg:primary');
  assert.equal(errors[1].replacement, 'hover:bg:red-500');
  assert.deepEqual(ls.diagnose('<div visual="content:[\'hello:world\']">'), []);
});

test('completions and hover honour custom scales, utilities, plugin variants, important and arbitrary variants', () => {
  const custom = createLanguageService({ theme: { spacing: { roomy: '5rem' }, colors: { brand: '#abc' } },
    utilities: { glass: { attr: 'visual', css: 'opacity: .5;' } },
    plugins: [({ addVariant }) => addVariant('hocus', '&:hover, &:focus')] });
  const source = '<div space="!hocus:p:ro" visual="glass hocus:bg:brand">';
  assert.ok(custom.complete(source, source.indexOf('ro"') + 2).some((c) => c.insertText === '!hocus:p:roomy'));
  assert.match(custom.hover(source, source.indexOf('bg:brand')).css, /--c-brand/);
  assert.deepEqual(custom.diagnose(source.replace('p:ro"', 'p:roomy"')), []);
  const incomplete = '<div visual="ho';
  assert.ok(custom.complete(incomplete, incomplete.length).some((c) => c.label === 'hocus:'));
  const arbitrary = '<div space="has-[a:hover]:p:me';
  assert.ok(custom.complete(arbitrary, arbitrary.length).some((c) => c.insertText === 'has-[a:hover]:p:medium'));
});

test('colours include short hex, alpha, modern CSS and opacity; editing replaces only the value', () => {
  const custom = createLanguageService({ theme: { colors: { brand: 'oklch(60% 0.1 200)', faded: 'rgb(255 0 0 / 50%)' } } });
  const source = '<div visual="hover:bg:[#abc]/50! text:[#1234] bg:brand border:faded/50 bg:[hsl(120_100%_50%)]">';
  const colors = custom.colors(source);
  assert.equal(colors.length, 5);
  assert.equal(colors[0].rgba.alpha, .5);
  assert.equal(colors[0].rgba.red, 170 / 255);
  assert.equal(colors[1].rgba.alpha, 68 / 255);
  assert.equal(colors[3].rgba.alpha, .25);
  assert.equal(colors[4].rgba.green, 1);
  assert.equal(source.slice(colors[0].start, colors[0].end), '[#abc]/50');
  const replaced = source.slice(0, colors[0].start) + '[#ffffff]' + source.slice(colors[0].end);
  assert.ok(replaced.includes('hover:bg:[#ffffff]!'));
});

test('hover compiles literal quoted arbitrary values instead of round-tripping through HTML', () => {
  const source = '<div visual="content:[\'a:b\']">';
  assert.match(ls.hover(source, source.indexOf('a:b')).css, /content: 'a:b'/);
  assert.equal(ls.hover('<div visual="bg:primry">', 15), null);
});

test('self-closing script and style tags do not hide following markup, and JSX comments are skipped', () => {
  const source = '<script src="component.js" /><style src="theme.css" /><div space="p:medium" />{/* <div visual="bg:wrong" /> */}';
  assert.deepEqual(findAttributes(source).map((a) => a.value), ['p:medium']);
  assert.deepEqual(ls.diagnose(source), []);
});

test('empty completion contexts inside dynamic expressions are skipped', () => {
  const source = '<div space={`p:medium ${size  ? one : two} m:big`} />';
  const offset = source.indexOf('size  ') + 'size '.length;
  assert.equal(ls.complete(source, offset), null);
  assert.equal(ls.hover(source, offset), null);
  const outside = '<div space={`p:medium ${size}  m:big`} />';
  assert.ok(ls.complete(outside, outside.indexOf('  ') + 1).some((c) => c.label === 'p:'));
});

test('batched diagnostics retain each occurrence and keep attributes separate', () => {
  const source = '<i visual="bg:primry bg:primry" space="bg:primry p:medum" />';
  const errors = ls.diagnose(source);
  assert.equal(errors.length, 4);
  assert.deepEqual(errors.map((d) => source.slice(d.start, d.end)), ['bg:primry', 'bg:primry', 'bg:primry', 'p:medum']);
  assert.deepEqual(errors.map((d) => d.code), ['UNKNOWN_VALUE', 'UNKNOWN_VALUE', 'UNKNOWN_PROPERTY', 'UNKNOWN_VALUE']);
  assert.deepEqual(errors.map((d) => d.replacement), ['bg:primary', 'bg:primary', undefined, 'p:medium']);
});
