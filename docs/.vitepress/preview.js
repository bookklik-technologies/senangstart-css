/**
 * Live previews for documentation code blocks.
 *
 * Every ```html fence renders as an isolated preview followed by its code, so
 * the demo and the snippet can never drift apart. Mark a fence
 * ```html no-preview when it is a fragment that cannot run on its own (a full
 * document, a <script> tag, Tailwind "before" markup, a custom-theme token …).
 * tests/sync/doc-previews.test.js enforces that every other fence compiles.
 *
 * Previews run in a same-origin srcdoc <iframe> with the CDN runtime:
 *  - the page's VitePress styles cannot leak in (what you see is what ships);
 *  - fixed/sticky elements stay inside the frame;
 *  - breakpoints respond to the frame width, so responsive snippets get a
 *    width toolbar that switches between the real SenangStart breakpoints.
 * Height, dark-mode sync and the toolbar are wired up by theme/preview-client.js.
 */

const OPT_OUT = 'no-preview';
// Breakpoint and range prefixes (tab:, max-tab:, tab-lap:, tw-md:) inside an attribute value.
const RESPONSIVE_TOKEN = /(?:^|[\s"'])(?:max-)?(?:mob|tab|lap|desk)(?:-(?:mob|tab|lap|desk))?:|(?:^|[\s"'])tw-(?:sm|md|lg|xl|2xl):/m;

/** Width presets (px). Names match theme.screens in src/config/defaults.js. */
export const PREVIEW_WIDTHS = [
  { label: 'base', width: 375 },
  { label: 'mob', width: 480 },
  { label: 'tab', width: 768 },
  { label: 'lap', width: 1024 },
  { label: 'desk', width: 1280 }
];

const LABELS = {
  en: { preview: 'Preview', frame: 'Live preview', fit: 'Fit', width: 'Preview width' },
  ms: { preview: 'Pratonton', frame: 'Pratonton langsung', fit: 'Muat', width: 'Lebar pratonton' }
};

/** Split a fence info string into its language, our flag and the rest (passed on to VitePress). */
export function parseFenceInfo(info = '') {
  const words = info.trim().split(/\s+/).filter(Boolean);
  const lang = (words[0] || '').toLowerCase();
  const optOut = words.includes(OPT_OUT);
  return {
    lang,
    preview: lang === 'html' && !optOut,
    optOut,
    info: words.filter((w) => w !== OPT_OUT).join(' ')
  };
}

export const isResponsiveSnippet = (code) => RESPONSIVE_TOKEN.test(code);

const escapeAttr = (s) => String(s)
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Standalone document for one snippet. `base` is the VitePress base ("/senangstart-css/").
 */
export function previewDocument(code, { base = '/', lang = 'en' } = {}) {
  return `<!doctype html><html lang="${lang}"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<script>try{if(parent.document.documentElement.classList.contains('dark'))document.documentElement.classList.add('dark')}catch(e){}</script>
<script type="senangstart/config">{"darkMode":"selector"}</script>
<script src="${base}assets/senangstart-css.min.js"></script>
<style>html{color-scheme:light}html.dark{color-scheme:dark}body{margin:0;background:#fff;color:#1f2937}html.dark body{background:#1b1b1f;color:#e5e7eb}#ss-preview-root{display:flow-root;padding:24px}</style>
<script>addEventListener('submit',function(e){e.preventDefault()});addEventListener('click',function(e){var a=e.target.closest&&e.target.closest('a[href]');if(a&&a.getAttribute('href').charAt(0)!=='#')e.preventDefault()})</script>
</head><body><div id="ss-preview-root">
${code}
</div></body></html>`;
}

/** Markup that precedes the highlighted code block. */
export function renderPreview(code, { base = '/', lang = 'en' } = {}) {
  const t = LABELS[lang] || LABELS.en;
  const responsive = isResponsiveSnippet(code);
  const toolbar = responsive
    ? `<div class="ss-preview__widths" role="group" aria-label="${t.width}">${PREVIEW_WIDTHS
      .map(({ label, width }) => `<button type="button" data-ss-width="${width}" aria-pressed="false" title="${width}px">${label}</button>`)
      .join('')}<button type="button" data-ss-width="fit" aria-pressed="true">${t.fit}</button></div>`
    : '';
  return `<div class="ss-preview${responsive ? ' ss-preview--responsive' : ''}" v-pre>`
    + `<div class="ss-preview__bar"><span class="ss-preview__label">${t.preview}</span>${toolbar}</div>`
    + `<div class="ss-preview__viewport"><iframe class="ss-preview__frame" title="${t.frame}" loading="lazy" `
    + `srcdoc="${escapeAttr(previewDocument(code, { base, lang }))}"></iframe></div></div>\n`;
}

/** markdown-it plugin (VitePress `markdown.config`). */
export function previewPlugin(md, { base = '/' } = {}) {
  const fence = md.renderer.rules.fence;
  md.renderer.rules.fence = (tokens, idx, options, env, self) => {
    const token = tokens[idx];
    const parsed = parseFenceInfo(token.info);
    if (parsed.optOut || parsed.preview) token.info = parsed.info;
    const code = fence(tokens, idx, options, env, self);
    if (!parsed.preview) return code;
    const lang = String(env?.relativePath || '').startsWith('ms/') ? 'ms' : 'en';
    return renderPreview(token.content, { base, lang }) + code;
  };
}

export default previewPlugin;
