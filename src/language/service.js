/** Editor-agnostic completions, hover, diagnostics and colours, using the real compiler. */
import { parse as parseColor, converter } from 'culori';
import { mergeConfig } from '../config/defaults.js';
import { tokenize } from '../core/tokenizer-core.js';
import { registryFor } from '../engine/registry.js';
import { STATE_VARIANTS, MEDIA_VARIANTS, splitVariants } from '../engine/variants.js';
import { extensionsFor } from '../engine/plugins.js';
import { attrPrefix } from '../core/constants.js';
import { normalizeArbitraryValue } from '../core/value-grammar.js';
import { generateCSSWithErrors } from '../compiler/generators/css.js';
import { findAttributes, staticTokens, dynamicRanges } from './source.js';

export { findAttributes } from './source.js';
const toRgb = converter('rgb');
const clamp = (n) => Math.min(1, Math.max(0, n));

/** Split variant/value segments without splitting arbitrary values or selectors. */
function segments(value, delimiter = ':') {
  const out = [];
  let depth = 0, start = 0;
  for (let i = 0; i < value.length; i++) {
    if (value[i] === '[') depth++;
    if (value[i] === ']') depth--;
    if (value[i] === delimiter && depth === 0) { out.push(value.slice(start, i)); start = i + 1; }
  }
  out.push(value.slice(start));
  return out;
}

function locate(text, offset, prefix) {
  const attribute = findAttributes(text, prefix).find((a) => offset >= a.start && offset <= a.end);
  if (!attribute) return null;
  const relative = offset - attribute.start;
  if (dynamicRanges(attribute.value).some(([start, end]) => relative >= start && relative < end)) return null;
  let start = offset, end = offset;
  while (start > attribute.start && !/\s/.test(text[start - 1])) start--;
  while (end < attribute.end && !/\s/.test(text[end])) end++;
  const token = text.slice(start, end);
  if (token && !staticTokens(attribute).some((t) => t.start === start && t.end === end)) return null;
  return { attribute, token, start, end, typed: text.slice(start, offset) };
}

/** A fresh service is an immutable snapshot of a project's resolved configuration. */
export function createLanguageService(userConfig = {}) {
  const config = mergeConfig(userConfig || {}, { silent: true });
  const previewConfig = mergeConfig({ ...config, preflight: false, layers: false,
    output: { ...config.output, minify: false } }, { silent: true });
  const prefix = attrPrefix(config);
  const registry = registryFor(config);
  const theme = config.theme;
  const screens = Object.keys(theme.screens);
  const variantNames = [...new Set([
    ...screens, ...screens.map((s) => `max-${s}`), 'dark',
    ...Object.keys(STATE_VARIANTS), ...Object.keys(MEDIA_VARIANTS), 'starting', 'noscript', '*', '**',
    ...Object.keys(STATE_VARIANTS).filter((s) => !STATE_VARIANTS[s].pseudoElement)
      .flatMap((s) => [`group-${s}`, `peer-${s}`, `in-${s}`, `not-${s}`, `has-${s}`]),
    ...Object.keys(extensionsFor(config).variants)
  ])];
  const cache = new Map();
  function compiled(attr, raw) {
    const key = `${attr}\0${raw}`;
    if (cache.has(key)) return cache.get(key);
    const token = tokenize(raw, attr, previewConfig);
    const result = token.error
      ? { css: '', errors: [{ message: token.error, code: token.errorCode || 'INVALID_TOKEN' }] }
      : generateCSSWithErrors([token], previewConfig);
    const css = (result.css.split('/* SenangStart CSS - Utilities */')[1] || '').trim();
    const value = { css, errors: result.errors };
    if (cache.size >= 512) cache.delete(cache.keys().next().value);
    cache.set(key, value);
    return value;
  }
  function valuesFor(entry) {
    const values = new Set([...Object.keys(entry.enum || {}), ...Object.keys(entry.literals || {}),
      ...(entry.scaleValues || []), ...Object.keys(theme[entry.scale] || {})]);
    if (entry.negatable) for (const value of [...values]) if (value !== 'none' && value !== 'auto') values.add(`-${value}`);
    return [...values];
  }
  function replacement(raw, attr, error) {
    if (!error.suggestion || /[="\s]/.test(error.suggestion)) return undefined;
    const bang = raw.startsWith('!') ? '!' : '';
    const tail = raw.endsWith('!') ? '!' : '';
    const parts = segments(raw.slice(bang.length, tail ? -1 : undefined));
    const { variants, rest } = splitVariants(parts, config);
    if (error.code === 'UNKNOWN_VARIANT' || error.code === 'UNKNOWN_PROPERTY') rest[0] = error.suggestion;
    else if (error.code === 'UNKNOWN_VALUE') {
      const [base, opacity] = segments(rest.slice(1).join(':'), '/');
      rest.splice(1, rest.length - 1, `${base.startsWith('-') ? '-' : ''}${error.suggestion}${opacity ? `/${opacity}` : ''}`);
    } else return undefined;
    const fixed = `${bang}${[...variants, ...rest].join(':')}${tail}`;
    return fixed !== raw && !compiled(attr, fixed).errors.length ? fixed : undefined;
  }
  return {
    config,
    attributes: (text) => findAttributes(text, prefix),
    complete(text, offset) {
      const at = locate(text, offset, prefix);
      if (!at) return null;
      const attr = at.attribute.attr;
      const bang = at.typed.startsWith('!') ? '!' : '';
      const parts = segments(at.typed.slice(bang.length));
      const current = parts.pop();
      const { variants, rest } = splitVariants([...parts, '__x'], config);
      const entry = rest.length === 2 ? registry.utility(attr, rest[0]) : null;
      const tail = at.token.endsWith('!') && !at.typed.endsWith('!') ? '!' : '';
      const candidates = [];
      const add = (label, raw, kind, detail) => candidates.push({ label, insertText: `${bang}${raw}${tail}`,
        kind, detail, attr, start: at.start, end: at.end });
      if (entry) {
        const lead = parts.join(':');
        for (const value of valuesFor(entry)) {
          if (!value.startsWith(current)) continue;
          const raw = `${lead}:${value}`;
          add(value, raw, 'value', `${entry.key}:${value}`);
        }
      } else if (rest.length === 1) {
        const lead = variants.length ? `${variants.join(':')}:` : '';
        for (const value of variantNames) if (value.startsWith(current) && !variants.includes(value)) add(`${value}:`, `${lead}${value}:`, 'variant', 'Variant');
        for (const key of new Set(registry.keys(attr))) {
          if (!key.startsWith(current)) continue;
          if (registry.keyword(attr, key)) add(key, `${lead}${key}`, 'keyword', registry.keyword(attr, key).css || 'Layout marker');
          if (registry.utility(attr, key)) add(`${key}:`, `${lead}${key}:`, 'utility', 'Utility');
        }
      }
      return candidates;
    },
    resolve: (attr, raw) => compiled(attr, raw).css,
    hover(text, offset) {
      const at = locate(text, offset, prefix);
      if (!at || !at.token) return null;
      const { css } = compiled(at.attribute.attr, at.token);
      return css ? { token: at.token, attr: at.attribute.attr, start: at.start, end: at.end, css } : null;
    },
    diagnose(text) {
      const occurrences = [];
      const tokens = new Map();
      const issues = new Map();
      for (const attribute of findAttributes(text, prefix)) {
        for (const token of staticTokens(attribute)) {
          const key = `${attribute.attr}\0${token.raw}`;
          occurrences.push({ ...token, attr: attribute.attr, key });
          if (tokens.has(key)) continue;
          const parsed = tokenize(token.raw, attribute.attr, previewConfig);
          tokens.set(key, parsed);
          if (parsed.error) issues.set(key, { message: parsed.error, code: parsed.errorCode || 'INVALID_TOKEN' });
        }
      }
      // Generate the theme and validate all unique tokens once per document.
      // Locations remain per occurrence, including repeated invalid tokens.
      const { errors } = generateCSSWithErrors([...tokens.values()], previewConfig);
      for (const error of errors) {
        const key = `${error.attrType}\0${error.raw}`;
        if (!issues.has(key)) issues.set(key, error);
      }
      return occurrences.flatMap((token) => {
        const error = issues.get(token.key);
        return error ? [{ start: token.start, end: token.end, message: error.message,
          code: error.code || 'INVALID_VALUE', suggestion: error.suggestion,
          replacement: replacement(token.raw, token.attr, error) }] : [];
      });
    },
    colors(text) {
      const out = [];
      for (const attribute of findAttributes(text, prefix)) {
        for (const token of staticTokens(attribute)) {
          const parsed = tokenize(token.raw, attribute.attr, config);
          if (parsed.error || !registry.utility(attribute.attr, parsed.property)?.color) continue;
          if (compiled(attribute.attr, token.raw).errors.length) continue;
          const body = token.raw.replace(/^!|!$/g, '');
          const { rest } = splitVariants(segments(body), config);
          const rawValue = rest.slice(1).join(':');
          const [base, opacity] = segments(rawValue, '/');
          let color = base.startsWith('[') && base.endsWith(']')
            ? normalizeArbitraryValue(base.slice(1, -1)) : theme.colors[base] || base;
          if (typeof color !== 'string') continue;
          const variable = /^var\(--c-([\w-]+)\)$/.exec(color);
          if (variable) color = theme.colors[variable[1]] || color;
          const rgb = toRgb(parseColor(color));
          if (!rgb || ![rgb.r, rgb.g, rgb.b].every(Number.isFinite)) continue;
          let alpha = rgb.alpha ?? 1;
          if (opacity !== undefined) {
            const factor = opacity.startsWith('[') ? Number(opacity.slice(1, -1)) : Number(opacity) / 100;
            if (!Number.isFinite(factor)) continue;
            alpha *= factor;
          }
          const start = token.start + body.length - rawValue.length + (token.raw.startsWith('!') ? 1 : 0);
          out.push({ start, end: start + rawValue.length, color,
            rgba: { red: clamp(rgb.r), green: clamp(rgb.g), blue: clamp(rgb.b), alpha: clamp(alpha) } });
        }
      }
      return out;
    }
  };
}

export default { createLanguageService, findAttributes };
