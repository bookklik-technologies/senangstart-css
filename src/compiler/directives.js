/**
 * SenangStart CSS - CSS authoring directives (Tailwind CSS v4 parity)
 *
 * Processes a user stylesheet the way Tailwind v4 processes `app.css`:
 *
 *   @senangstart;   /  @import "senangstart";     → generated CSS (unchanged behaviour)
 *   @theme { --color-brand: #f60; … }             → theme tokens (+ emitted as :root variables)
 *   @utility glass { … }  /  @utility tab-* { tab-size: --value(integer); }
 *   @custom-variant theme-midnight (&:where([data-theme=midnight] *));
 *   @source "../views/**\/*.blade.php";  @source not "…";  @source inline("visual=bg:primary");
 *   @config "./senangstart.config.js";  @plugin "./my-plugin.js";  @reference "…";
 *   .btn { @apply p:medium rounded:big hover:bg:primary-600; }   (also tw(px-4 py-2) for Tailwind classes)
 *   .x { @variant dark { color: white; } }
 *   theme(--color-brand) · theme(colors.red-500 / 50%) · --theme(--spacing-4) · --spacing(4) · --alpha(red / 50%)
 *   @layer base | components | utilities  → the matching senangstart.* cascade layer
 *
 * The module is dependency-free (a small CSS tree parser below) and is shared
 * by build(), the CLI, the PostCSS plugin and the Vite plugin.
 */

import { tokenize } from '../core/tokenizer-core.js';
import { generateDeclarations } from '../engine/index.js';
import { TW_SPACING, TW_FONT_SIZE, TW_FONT_WEIGHT } from '../core/constants.js';
import {
  TW_CONTAINER, TW_BREAKPOINT, TW_BLUR, TW_SHADOW_V4, TW_INSET_SHADOW, TW_DROP_SHADOW, TW_TEXT_SHADOW, TW_RADIUS_V4,
  TW_EASE, TW_TRACKING, TW_LEADING, TW_PERSPECTIVE, TW_FONT_FAMILY
} from '../engine/tailwind-compat.js';

// ---------------------------------------------------------------------------
// Minimal CSS tree (comments, at-rules, rules, declarations)
// ---------------------------------------------------------------------------

/**
 * @typedef {{type:'comment',text:string}|{type:'decl',text:string}|{type:'atrule',name:string,params:string,block:Node[]|null}|{type:'rule',selector:string,block:Node[]}} Node
 */

/** Parse CSS text into a tree. Strings, comments, (), [] are respected. */
export function parseCSS(text) {
  let i = 0;
  const n = text.length;

  function parseBlock(top) {
    const nodes = [];
    let buf = '';
    while (i < n) {
      const ch = text[i];
      if (ch === '/' && text[i + 1] === '*') {
        const end = text.indexOf('*/', i + 2);
        const stop = end === -1 ? n : end + 2;
        if (!buf.trim()) nodes.push({ type: 'comment', text: text.slice(i, stop) });
        else buf += text.slice(i, stop);
        i = stop;
        continue;
      }
      if (ch === '"' || ch === "'") {
        let j = i + 1;
        while (j < n && text[j] !== ch) j += text[j] === '\\' ? 2 : 1;
        buf += text.slice(i, j + 1);
        i = j + 1;
        continue;
      }
      if (ch === '(' || ch === '[') {
        const close = ch === '(' ? ')' : ']';
        let depth = 0;
        let j = i;
        for (; j < n; j++) {
          const c = text[j];
          if (c === '"' || c === "'") { let k = j + 1; while (k < n && text[k] !== c) k += text[k] === '\\' ? 2 : 1; j = k; continue; }
          if (c === ch) depth++;
          else if (c === close && --depth === 0) break;
        }
        buf += text.slice(i, j + 1);
        i = j + 1;
        continue;
      }
      if (ch === '{') {
        i++;
        const prelude = buf.trim();
        buf = '';
        const block = parseBlock(false);
        if (prelude.startsWith('@')) {
          const m = /^@([\w-]+)\s*([\s\S]*)$/.exec(prelude);
          nodes.push({ type: 'atrule', name: m ? m[1] : prelude.slice(1), params: m ? m[2].trim() : '', block });
        } else {
          nodes.push({ type: 'rule', selector: prelude, block });
        }
        continue;
      }
      if (ch === ';' || (ch === '}' && !top)) {
        const s = buf.trim();
        buf = '';
        if (s) {
          if (s.startsWith('@')) {
            const m = /^@([\w-]+)\s*([\s\S]*)$/.exec(s);
            nodes.push({ type: 'atrule', name: m ? m[1] : s.slice(1), params: m ? m[2].trim() : '', block: null });
          } else {
            nodes.push({ type: 'decl', text: s });
          }
        }
        i++;
        if (ch === '}') return nodes;
        continue;
      }
      buf += ch;
      i++;
    }
    const s = buf.trim();
    if (s) nodes.push(s.startsWith('@') ? { type: 'atrule', name: s.slice(1).split(/\s/)[0], params: s.replace(/^@[\w-]+\s*/, ''), block: null } : { type: 'decl', text: s });
    return nodes;
  }

  return parseBlock(true);
}

/** Serialise a tree back to CSS. */
export function stringifyCSS(nodes, indent = '') {
  let out = '';
  for (const node of nodes) {
    if (node.type === 'comment') out += `${indent}${node.text}\n`;
    else if (node.type === 'decl') out += `${indent}${node.text};\n`;
    else if (node.type === 'raw') out += node.text.endsWith('\n') ? node.text : `${node.text}\n`;
    else if (node.type === 'atrule') {
      const head = `${indent}@${node.name}${node.params ? ` ${node.params}` : ''}`;
      out += node.block === null ? `${head};\n` : `${head} {\n${stringifyCSS(node.block, `${indent}  `)}${indent}}\n`;
    } else if (node.type === 'rule') {
      out += `${indent}${node.selector} {\n${stringifyCSS(node.block, `${indent}  `)}${indent}}\n`;
    }
  }
  return out;
}

function walk(nodes, fn, parent = null) {
  for (const node of [...nodes]) {
    fn(node, nodes, parent);
    if (node.block) walk(node.block, fn, node);
  }
}

/** Split a selector list on top-level commas. */
function splitSelectors(sel) {
  const out = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < sel.length; i++) {
    const c = sel[i];
    if (c === '(' || c === '[') depth++;
    else if (c === ')' || c === ']') depth--;
    else if (c === ',' && depth === 0) { out.push(sel.slice(start, i)); start = i + 1; }
  }
  out.push(sel.slice(start));
  return out.map((s) => s.trim()).filter(Boolean);
}

const unquote = (s) => s.trim().replace(/^(['"])([\s\S]*)\1$/, '$2');

// ---------------------------------------------------------------------------
// Detection
// ---------------------------------------------------------------------------

const DIRECTIVE_RE = /@(senangstart|theme|utility|custom-variant|source|config|plugin|reference|apply|variant)\b|@import\s+(?:url\(\s*)?['"]?senangstart|(?:^|[^\w-])(?:--)?theme\(|--spacing\(|--alpha\(/;

/** Does a stylesheet use any SenangStart CSS directive or function? */
export function hasCSSDirectives(code) {
  return typeof code === 'string' && DIRECTIVE_RE.test(code.replace(/\/\*[\s\S]*?\*\//g, ''));
}

// ---------------------------------------------------------------------------
// Phase 1: configuration directives (before the build)
// ---------------------------------------------------------------------------

/** Tailwind theme namespace → SenangStart theme key. */
const NAMESPACES = [
  ['--color-', 'colors'], ['--spacing-', 'spacing'], ['--breakpoint-', 'screens'], ['--container-', 'containers'],
  ['--radius-', 'radius'], ['--shadow-', 'shadow'], ['--drop-shadow-', 'dropShadow'], ['--inset-shadow-', 'insetShadow'],
  ['--text-shadow-', 'textShadow'], ['--font-weight-', 'fontWeight'], ['--text-', 'fontSize'], ['--leading-', 'lineHeight'],
  ['--tracking-', 'letterSpacing'], ['--blur-', 'blur'], ['--perspective-', 'perspective'], ['--z-', 'zIndex'],
  ['--animate-', 'animation'], ['--ease-', 'ease'], ['--font-', 'fontFamily']
];

/**
 * Collect @theme / @utility / @custom-variant / @source / @config / @plugin.
 * @param {string} css
 * @param {{from?: string}} [opts]
 * @returns {{ theme: Object, themeVars: Object, utilities: Object, variants: Object, keyframes: Object,
 *            sources: string[], ignores: string[], inline: string[], configPath: string|null, plugins: string[], warnings: string[] }}
 */
export function extractCSSConfig(css) {
  const out = { theme: {}, themeVars: {}, utilities: {}, variants: {}, keyframes: {}, sources: [], ignores: [], inline: [], configPath: null, plugins: [], warnings: [] };
  const tree = parseCSS(css);

  walk(tree, (node) => {
    if (node.type !== 'atrule') return;
    if (node.name === 'theme' && node.block) {
      for (const child of node.block) {
        if (child.type === 'atrule' && child.name === 'keyframes' && child.block) {
          out.keyframes[child.params.trim()] = stringifyCSS(child.block).replace(/\s+/g, ' ').trim();
          continue;
        }
        if (child.type !== 'decl') continue;
        const m = /^(--[\w-]+)\s*:\s*([\s\S]+)$/.exec(child.text);
        if (!m) continue;
        const [, name, value] = m;
        out.themeVars[name] = value.trim();
        if (name === '--spacing') { out.theme.spacingBase = value.trim(); continue; }
        // --text-xl--line-height etc. pair with their size
        if (/--line-height$|--letter-spacing$|--font-weight$/.test(name)) continue;
        for (const [prefix, key] of NAMESPACES) {
          if (name.startsWith(prefix)) {
            const token = name.slice(prefix.length);
            if (!token || token === '*') break;
            (out.theme[key] = out.theme[key] || {})[token] = value.trim();
            break;
          }
        }
      }
    } else if (node.name === 'custom-variant') {
      const name = node.params.split(/[\s(]/)[0];
      let def = null;
      const paren = /\(([\s\S]*)\)\s*$/.exec(node.params);
      if (paren) def = paren[1].trim();
      else if (node.block) {
        const inner = node.block.find((c) => c.type === 'rule' || (c.type === 'atrule' && c.block));
        if (inner && inner.type === 'rule') def = inner.selector;
        else if (inner) def = `@${inner.name} ${inner.params}`;
      }
      if (name && def) out.variants[name] = def;
      else out.warnings.push(`@custom-variant ${node.params}: could not read the variant`);
    } else if (node.name === 'source') {
      const p = node.params.trim();
      const inline = /^(not\s+)?inline\((['"])([\s\S]*)\2\)$/.exec(p);
      if (inline) { if (!inline[1]) out.inline.push(inline[3]); return; }
      const not = /^not\s+/.test(p);
      const path = unquote(p.replace(/^not\s+/, ''));
      if (path === 'none') return;
      (not ? out.ignores : out.sources).push(path);
    } else if (node.name === 'config') {
      out.configPath = unquote(node.params);
    } else if (node.name === 'plugin') {
      out.plugins.push(unquote(node.params));
    }
  });

  // @utility after @theme (functional utilities read theme namespaces)
  walk(tree, (node) => {
    if (node.type !== 'atrule' || node.name !== 'utility' || !node.block) return;
    const name = node.params.trim();
    const decls = node.block.filter((c) => c.type === 'decl').map((c) => `${c.text};`).join(' ');
    const applies = node.block.filter((c) => c.type === 'atrule' && c.name === 'apply').map((c) => c.params);
    if (node.block.some((c) => c.type === 'rule' || (c.type === 'atrule' && c.name !== 'apply'))) {
      out.warnings.push(`@utility ${name}: nested rules are not supported in utilities; use @variant in a regular rule`);
    }
    if (name.endsWith('-*')) {
      const key = name.slice(0, -2);
      const spec = { attr: 'any', arbitrary: true, apply: applies };
      const literals = {};
      let template = decls.replace(/--value\(([^)]*)\)/g, (m, args) => {
        for (const a of args.split(',').map((s) => s.trim())) {
          if (a === 'integer' || a === 'number') spec.numeric = { unit: '', divide: null, integer: a === 'integer' };
          else if (a === 'percentage') spec.numeric = { unit: '%', divide: null };
          else if (/^--[\w-]+-\*$/.test(a)) {
            const ns = a.slice(0, -1);
            for (const [v, val] of Object.entries(out.themeVars)) if (v.startsWith(ns)) literals[v.slice(ns.length)] = val;
          } else if (/^(['"]).*\1$/.test(a)) literals[unquote(a)] = unquote(a);
        }
        return '{value}';
      });
      template = template.replace(/--modifier\([^)]*\)/g, 'initial');
      spec.template = template;
      if (Object.keys(literals).length) spec.literals = literals;
      out.utilities[key] = spec;
    } else {
      out.utilities[name] = { attr: 'any', css: decls, apply: applies };
    }
  });
  return out;
}

/**
 * Merge extracted directives into a (merged) SenangStart config. Returns a new object.
 * @param {Object} config
 * @param {ReturnType<typeof extractCSSConfig>} ext
 */
export function applyCSSConfig(config, ext) {
  const theme = { ...(config.theme || {}) };
  for (const [key, values] of Object.entries(ext.theme)) {
    if (key === 'spacingBase') continue;
    theme[key] = { ...(theme[key] || {}), ...values };
  }
  if (Object.keys(ext.keyframes).length) theme.keyframes = { ...(theme.keyframes || {}), ...ext.keyframes };
  const next = {
    ...config,
    theme,
    variants: { ...(config.variants || {}), ...ext.variants },
    utilities: { ...(config.utilities || {}) }
  };
  // @utility bodies may @apply other utilities: resolve them against the config so far
  for (const [key, spec] of Object.entries(ext.utilities)) {
    const s = { ...spec };
    if (s.apply && s.apply.length) {
      const extra = [];
      for (const params of s.apply) {
        // a copy: registries are cached per config object, and `next` is still being filled
        const r = expandApply(params, { ...next, utilities: { ...next.utilities } });
        extra.push(...r.decls);
      }
      if (s.css !== undefined) s.css = `${extra.map((d) => `${d};`).join(' ')} ${s.css}`.trim();
      else s.template = `${extra.map((d) => `${d};`).join(' ')} ${s.template}`.trim();
    }
    delete s.apply;
    next.utilities[key] = s;
  }
  return next;
}

// ---------------------------------------------------------------------------
// Phase 2: @apply, @variant, theme() …  (after the build)
// ---------------------------------------------------------------------------

const ATTRS = ['layout', 'space', 'visual'];
const ATTR_SEL = /\[(?:[\w-]+-)?(layout|space|visual)~="((?:[^"\\]|\\.)*)"\]/g;

/** Split @apply params into [{attr|null, raw}] (groups: layout(...), space(...), visual(...), tw(...)). */
function applyItems(params) {
  const items = [];
  const re = /\b(layout|space|visual|tw)\(((?:[^()]|\([^()]*\))*)\)|(\S+)/g;
  let m;
  while ((m = re.exec(params))) {
    if (m[1]) for (const raw of m[2].trim().split(/\s+/).filter(Boolean)) items.push({ attr: m[1], raw });
    else items.push({ attr: null, raw: m[3] });
  }
  return items;
}

let twConvert = null;
/** Register the Tailwind converter for tw(...) groups (kept optional so the JIT stays small). */
export function setApplyConverter(fn) { twConvert = fn; }

function inferAttr(raw, config) {
  for (const attr of ATTRS) {
    const tok = tokenize(raw, attr, config);
    if (!tok || tok.error) continue;
    try {
      const r = generateDeclarations(tok, config);
      if (r && r.css) return attr;
    } catch { /* try next */ }
  }
  return null;
}

let compileFn = null;
/**
 * Provide the compiler used to render @apply tokens: (tokensByAttr, config) → { css, errors }.
 * Set by compiler/index.js (Node) and the browser JIT, which avoids an import cycle.
 */
export function setApplyCompiler(fn) { compileFn = fn; }

/**
 * Render tokens to CSS fragments.
 * @returns {{ decls: string[], nested: Node[], support: string[], errors: string[] }}
 */
export function expandApply(params, config) {
  const errors = [];
  const byAttr = { layout: [], space: [], visual: [] };
  for (const { attr, raw } of applyItems(params)) {
    if (attr === 'tw') {
      if (!twConvert) { errors.push(`tw(${raw}): the Tailwind converter is not available here`); continue; }
      const r = twConvert(raw, { exact: true });
      if (r.unknown && r.unknown.length) errors.push(`tw(${r.unknown.join(' ')}): no SenangStart equivalent`);
      for (const a of ATTRS) byAttr[a].push(...r[a]);
      continue;
    }
    const target = attr || inferAttr(raw.replace(/^!/, ''), config);
    if (!target) { errors.push(`@apply ${raw}: unknown utility`); continue; }
    byAttr[target].push(raw);
  }
  if (!compileFn) throw new Error('expandApply: no compiler registered');
  const res = compileFn(byAttr, { ...config, preflight: false, layers: false, prefix: '' });
  for (const e of res.errors || []) errors.push(`@apply ${e.raw || ''}: ${e.message}`);
  const tree = parseCSS(res.css);
  const decls = [];
  const nested = [];
  const support = [];
  const visit = (nodes, wrappers) => {
    for (const node of nodes) {
      if (node.type === 'comment') continue;
      if (node.type === 'rule') {
        if (!ATTR_SEL.test(node.selector)) { if (!wrappers.length) support.push(stringifyCSS([node])); continue; }
        ATTR_SEL.lastIndex = 0;
        // drop the attribute-capability fallbacks (hoverable/focusable parents, interact/listens peers);
        // they target markup, not the rule @apply is written in
        const parts = splitSelectors(node.selector).filter((p) => !/~="disabled"\]\)|\[(?:[\w-]+-)?(?:interact|listens)~=/.test(p));
        const selector = parts.map((p) => p.trim().replace(ATTR_SEL, '&')).join(', ');
        ATTR_SEL.lastIndex = 0;
        const body = node.block.filter((c) => c.type === 'decl');
        if (selector === '&' && wrappers.length === 0) { decls.push(...body.map((d) => d.text)); continue; }
        let out = { type: 'rule', selector, block: body };
        for (const w of [...wrappers].reverse()) out = { type: 'atrule', name: w.name, params: w.params, block: [out] };
        nested.push(out);
      } else if (node.type === 'atrule') {
        if (node.block && ['media', 'supports', 'container', 'starting-style', 'layer'].includes(node.name) && JSON.stringify(node.block).includes('~=\\"')) {
          visit(node.block, node.name === 'layer' ? wrappers : [...wrappers, node]);
        } else if (!wrappers.length) {
          support.push(stringifyCSS([node]));
        }
      }
    }
  };
  visit(tree, []);
  return { decls, nested, support, errors };
}

/** Selector + at-rule wrappers for `@variant <name>` (rendered through a probe utility). */
function variantWrappers(name, config) {
  const r = expandApply(`visual(${name}:[--ss-variant:1])`, config);
  if (r.errors.length || (!r.nested.length && !r.decls.length)) return null;
  return r.nested;
}

// ---- theme() / --theme() / --spacing() / --alpha() --------------------------

/** Tailwind v4 default theme tokens, so theme(--tracking-wide) etc. resolve like in Tailwind. */
const TW_DEFAULTS = {
  spacing: TW_SPACING, radius: TW_RADIUS_V4, fontSize: TW_FONT_SIZE, fontWeight: TW_FONT_WEIGHT, containers: TW_CONTAINER,
  screens: TW_BREAKPOINT, blur: TW_BLUR, shadow: TW_SHADOW_V4, insetShadow: TW_INSET_SHADOW, dropShadow: TW_DROP_SHADOW,
  textShadow: TW_TEXT_SHADOW, ease: TW_EASE, letterSpacing: TW_TRACKING, lineHeight: TW_LEADING, perspective: TW_PERSPECTIVE,
  fontFamily: TW_FONT_FAMILY
};

/** Value of a theme reference (`--color-red-500`, `colors.red.500`, `spacing.medium`). */
export function themeValue(ref, config, themeVars = {}) {
  ref = ref.trim();
  if (themeVars[ref] !== undefined) return themeVars[ref];
  const theme = (config && config.theme) || {};
  let key;
  let token;
  if (ref.startsWith('--')) {
    if (ref === '--spacing') return '0.25rem';
    for (const [prefix, k] of NAMESPACES) if (ref.startsWith(prefix)) { key = k; token = ref.slice(prefix.length); break; }
  } else {
    const parts = ref.split('.');
    key = parts[0];
    token = parts.slice(1).join('-');
  }
  if (!key) return null;
  const scale = theme[key];
  if (scale && Object.prototype.hasOwnProperty.call(scale, token)) return String(scale[token]);
  const legacy = TW_DEFAULTS[key];
  if (legacy) {
    const k = key === 'spacing' ? token.replace(/\./g, '-') : token;
    if (k in legacy) return legacy[k];
    if (key === 'spacing' && /^\d+(\.\d+)?$/.test(token)) return `calc(0.25rem * ${token})`;
  }
  return null;
}

function withAlpha(color, alpha) {
  const a = /%$/.test(alpha) ? alpha : `${parseFloat(alpha) <= 1 ? parseFloat(alpha) * 100 : parseFloat(alpha)}%`;
  return `color-mix(in oklab, ${color} ${a}, transparent)`;
}

/** Replace theme() / --theme() / --spacing() / --alpha() in a declaration value. */
export function resolveFunctions(value, config, themeVars, errors) {
  if (!/theme\(|--spacing\(|--alpha\(/.test(value)) return value;
  let out = value;
  for (let guard = 0; guard < 10 && /(?:--)?theme\(|--spacing\(|--alpha\(/.test(out); guard++) {
    out = out.replace(/(--)?theme\(([^()]*(?:\([^()]*\))?[^()]*)\)/g, (m, dash, args) => {
      const [refPart, ...fallback] = args.split(',');
      const [ref, alpha] = refPart.split('/').map((s) => s && s.trim());
      let v = themeValue(unquote(ref), config, themeVars);
      if (v === null) {
        if (fallback.length) return fallback.join(',').trim();
        errors.push(`${m}: unknown theme value`);
        return m.replace(/theme\(/, 'theme-unresolved(');
      }
      if (alpha) v = withAlpha(v, alpha);
      return v;
    });
    out = out.replace(/--spacing\(([^()]+)\)/g, (m, n) => `calc(${themeVars['--spacing'] || '0.25rem'} * ${n.trim()})`);
    out = out.replace(/--alpha\(([^()]*(?:\([^()]*\))?[^()]*)\)/g, (m, args) => {
      const i = args.lastIndexOf('/');
      return i === -1 ? args.trim() : withAlpha(args.slice(0, i).trim(), args.slice(i + 1).trim());
    });
  }
  return out;
}

/**
 * Apply every directive to a stylesheet.
 * @param {string} css - the user stylesheet
 * @param {Object} config - merged config (after applyCSSConfig)
 * @param {{ generated?: string, themeVars?: Object, layers?: boolean }} [opts]
 * @returns {{ css: string, errors: string[], warnings: string[] }}
 */
export function applyCSSDirectives(css, config, opts = {}) {
  const errors = [];
  const warnings = [];
  const themeVars = opts.themeVars || {};
  const tree = parseCSS(css);
  const support = new Set();
  let generatedPlaced = false;
  const layers = config.layers !== false;
  const layerName = { base: 'senangstart.base', components: 'senangstart.components', utilities: 'senangstart.utilities' };

  const process = (nodes) => {
    const out = [];
    for (const node of nodes) {
      if (node.type === 'atrule') {
        const name = node.name;
        if ((name === 'senangstart' && !node.block) || (name === 'import' && /^(?:url\(\s*)?['"]?senangstart['"]?\s*\)?$/.test(node.params.trim()))) {
          if (!generatedPlaced && opts.generated !== undefined) out.push({ type: 'raw', text: opts.generated });
          generatedPlaced = true;
          continue;
        }
        if (['source', 'config', 'plugin', 'reference', 'custom-variant', 'utility'].includes(name)) continue;
        if (name === 'theme') {
          // Tailwind exposes theme tokens as variables; so do we (minus the `*` resets)
          const vars = (node.block || []).filter((c) => c.type === 'decl' && /^--[\w-]+\s*:/.test(c.text) && !/^--[\w-]*\*/.test(c.text));
          const kf = (node.block || []).filter((c) => c.type === 'atrule' && c.name === 'keyframes');
          if (vars.length && !/\b(reference|inline)\b/.test(node.params)) {
            const root = { type: 'rule', selector: ':root, :host', block: vars.map((v) => ({ type: 'decl', text: resolveFunctions(v.text, config, themeVars, errors) })) };
            out.push(layers ? { type: 'atrule', name: 'layer', params: 'senangstart.theme', block: [root] } : root);
          }
          out.push(...kf);
          continue;
        }
        if (name === 'apply') {
          const r = expandApply(node.params.replace(/!important\s*$/, ''), config);
          errors.push(...r.errors);
          const imp = /!important\s*$/.test(node.params);
          for (const d of r.decls) out.push({ type: 'decl', text: imp && !/!important$/.test(d) ? `${d} !important` : d });
          out.push(...r.nested);
          for (const s of r.support) support.add(s);
          continue;
        }
        if (name === 'variant' && node.block) {
          const wrappers = variantWrappers(node.params.trim(), config);
          if (!wrappers) { errors.push(`@variant ${node.params}: unknown variant`); continue; }
          const inner = process(node.block);
          for (const w of wrappers) out.push(fill(w, inner));
          continue;
        }
        if (name === 'layer' && layers && node.block && layerName[node.params.trim()]) {
          out.push({ ...node, params: layerName[node.params.trim()], block: process(node.block) });
          continue;
        }
        out.push(node.block ? { ...node, block: process(node.block) } : node);
      } else if (node.type === 'rule') {
        out.push({ ...node, block: process(node.block) });
      } else if (node.type === 'decl') {
        out.push({ type: 'decl', text: resolveFunctions(node.text, config, themeVars, errors) });
      } else {
        out.push(node);
      }
    }
    return out;
  };

  // replace the probe declaration inside a wrapper with real content
  function fill(wrapper, content) {
    if (wrapper.type === 'rule') {
      if (wrapper.selector === '&') return { type: 'rule', selector: '&', block: content };
      return { type: 'rule', selector: wrapper.selector, block: content };
    }
    return { ...wrapper, block: wrapper.block.map((c) => fill(c, content)) };
  }

  const result = process(tree);
  let text = stringifyCSS(result);
  if (support.size) {
    const extra = [...support].join('');
    text = generatedPlaced && opts.generated !== undefined ? text.replace(opts.generated, `${opts.generated}${extra}`) : `${extra}${text}`;
  }
  return { css: text, errors, warnings };
}

export default { parseCSS, stringifyCSS, hasCSSDirectives, extractCSSConfig, applyCSSConfig, applyCSSDirectives, expandApply, themeValue, resolveFunctions };
