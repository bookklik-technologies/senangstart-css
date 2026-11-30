/** A tolerant tag scanner: incomplete markup is normal while editing. Offsets are UTF-16. */
const ATTRS = ['layout', 'space', 'visual'];

function quotedEnd(text, start, quote) {
  for (let i = start; i < text.length; i++) {
    if (text[i] === '\\') { i++; continue; }
    if (quote === '`' && text[i] === '$' && text[i + 1] === '{') { i = expressionEnd(text, i + 2); continue; }
    if (text[i] === quote) return i;
  }
  return text.length;
}

function expressionEnd(text, start) {
  let depth = 1;
  for (let i = start; i < text.length; i++) {
    if ('"\'`'.includes(text[i])) { i = quotedEnd(text, i + 1, text[i]); continue; }
    if (text[i] === '{') depth++;
    if (text[i] === '}' && --depth === 0) return i;
  }
  return text.length;
}

/** Find static quoted attributes in HTML, JSX, Vue, Svelte, Astro, PHP and Blade. */
export function findAttributes(text, prefix = '') {
  const out = [];
  const tag = /<!--[\s\S]*?(?:-->|$)|\/\*[\s\S]*?(?:\*\/|$)|<([A-Za-z][\w:.-]*)(?=[\s/>]|$)/g;
  let match;
  while ((match = tag.exec(text))) {
    if (!match[1]) continue;
    let i = tag.lastIndex;
    while (i < text.length) {
      while (/\s/.test(text[i] || '') && i < text.length) i++;
      if (text[i] === '>' || text[i] === '/' && text[i + 1] === '>') break;
      if (text[i] === '{') { i = expressionEnd(text, i + 1) + 1; continue; }
      const name = /^[^\s=<>/{}]+/.exec(text.slice(i));
      if (!name) break;
      i += name[0].length;
      while (/\s/.test(text[i] || '') && i < text.length) i++;
      if (text[i] !== '=') continue;
      i++;
      while (/\s/.test(text[i] || '') && i < text.length) i++;
      const expression = text[i] === '{';
      if (expression) { i++; while (/\s/.test(text[i] || '') && i < text.length) i++; }
      const quote = text[i];
      if (!quote || !'"\'`'.includes(quote)) {
        if (expression) i = expressionEnd(text, i) + 1;
        else { while (i < text.length && !/[\s>]/.test(text[i])) i++; }
        continue;
      }
      let start = i + 1;
      let end = quotedEnd(text, start, quote);
      i = Math.min(end + 1, text.length);
      const binding = /^(?::|v-bind:)/.test(name[0]);
      const attrName = name[0].replace(/^(?::|v-bind:)/, '');
      const attr = attrName.startsWith(prefix) ? attrName.slice(prefix.length) : '';
      if (binding) {
        const content = text.slice(start, end);
        const leading = /^\s*/.exec(content)[0].length;
        const innerQuote = content[leading];
        if (!innerQuote || !'"\'`'.includes(innerQuote)) continue;
        const innerEnd = quotedEnd(content, leading + 1, innerQuote);
        if (content.slice(innerEnd + 1).trim()) continue;
        start += leading + 1;
        end = start + innerEnd - leading - 1;
      }
      if (expression) {
        const rest = text.slice(i);
        if (!/^\s*(?:}|$)/.test(rest)) { i = expressionEnd(text, i) + 1; continue; }
        const closing = /^\s*}/.exec(rest);
        if (closing) i += closing[0].length;
      }
      if (ATTRS.includes(attr)) out.push({ attr, start, end, value: text.slice(start, end) });
    }
    const selfClosing = text[i] === '/' && text[i + 1] === '>';
    tag.lastIndex = Math.max(tag.lastIndex, i + (selfClosing ? 2 : 1));
    if (!selfClosing && /^(script|style)$/i.test(match[1])) {
      const close = new RegExp(`</${match[1]}\\s*>`, 'ig');
      close.lastIndex = tag.lastIndex;
      tag.lastIndex = close.exec(text) ? close.lastIndex : text.length;
    }
  }
  return out;
}

/** Half-open ranges occupied by template expressions, relative to the attribute value. */
export function dynamicRanges(value) {
  const dynamic = [];
  const re = /\$\{|\{\{|<\?|<%|@[A-Za-z]+\(|\{/g;
  let match;
  while ((match = re.exec(value))) {
    let end;
    if (match[0] === '${' || match[0] === '{') end = Math.min(value.length, expressionEnd(value, re.lastIndex) + 1);
    else {
      const closer = match[0] === '{{' ? '}}' : match[0] === '<?' ? '?>' : match[0] === '<%' ? '%>' : ')';
      const index = value.indexOf(closer, re.lastIndex);
      end = index < 0 ? value.length : index + closer.length;
    }
    dynamic.push([match.index, end]);
    re.lastIndex = end;
  }
  return dynamic;
}

/** Skip dynamic expressions and tokens that touch them, retaining surrounding static tokens. */
export function staticTokens(attribute) {
  const dynamic = dynamicRanges(attribute.value);
  return [...attribute.value.matchAll(/\S+/g)].filter((m) => !dynamic.some(([s, e]) => m.index < e && m.index + m[0].length > s))
    .map((m) => ({ raw: m[0], start: attribute.start + m.index, end: attribute.start + m.index + m[0].length }));
}
