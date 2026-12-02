<script setup>
import { ref, shallowRef, computed, onMounted, onBeforeUnmount } from 'vue'
import { withBase } from 'vitepress'
import { rewriteClassAttributes } from '../../../../src/converter/index.js'

const props = defineProps({
  lang: { type: String, default: 'en' }
})

// ---- External assets (pinned) ----
// SenangWebs One editor: https://github.com/a-hakim/senangwebs-one
const SWO_VERSION = '2.1.0'
const SWO_CSS = `https://unpkg.com/senangwebs-one@${SWO_VERSION}/dist/swo.min.css`
const SWO_JS = `https://unpkg.com/senangwebs-one@${SWO_VERSION}/dist/swo.min.js`
// Split so the SFC parser does not read it as the end of this block.
const SCRIPT_CLOSE = '<' + '/script>'
const script = (attrs) => `<script ${attrs}>${SCRIPT_CLOSE}`
// Relative to the docs site root (see assetBaseURL below), so the preview
// always runs the engine built with these docs.
const SS_SCRIPT = script('src="assets/senangstart-css.min.js"')
const TW_SCRIPT = script('src="https://cdn.jsdelivr.net/npm/@tailwindcss/browser@4.3.5"')
const ALPINE_SCRIPT = script('defer src="https://cdn.jsdelivr.net/npm/alpinejs@3.17.5/dist/cdn.min.js"')
const JQUERY_SCRIPT = script('src="https://cdn.jsdelivr.net/npm/jquery@3.7.1/dist/jquery.min.js"')
const FONT_AWESOME = '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@fortawesome/fontawesome-free@6.7.2/css/all.min.css">'
const TW_SCRIPT_RE = /<script\b[^>]*\bsrc="[^"]*tailwindcss[^"]*"[^>]*>\s*<\/script>[ \t]*\n?/gi

// SenangStart section library (https://senangstart.com/sections/all).
// Each item: { name, slug, category, code (Tailwind), ss_code (SenangStart) }.
const SECTIONS_API = 'https://senangstart.com/api/sections'
const CATEGORY_ORDER = [
  'hero', 'navigation', 'feature', 'showcase', 'cta', 'pricing', 'testimonial',
  'statistic', 'faq', 'team', 'story', 'general', 'problem', 'product', 'video', 'footer'
]

// ---- Labels ----
const LABELS = {
  en: {
    example: 'Example',
    scratch: 'Start from scratch',
    blankSs: 'Blank (SenangStart)',
    blankTw: 'Blank (Tailwind, paste & convert)',
    version: 'Version',
    reset: 'Reset',
    copy: 'Copy',
    copied: 'Copied!',
    exact: 'Exact mode',
    exactHint: "Keep Tailwind's numeric scale (p-4 → p:tw-4) instead of SenangStart words (p-4 → p:medium)",
    convert: 'Convert to SenangStart',
    loading: 'Loading playground…',
    error: 'Could not load the playground. Check your connection and reload the page.',
    view: 'View on senangstart.com',
    converted: (n) => `Converted ${n} class attribute${n === 1 ? '' : 's'} from Tailwind.`,
    compare: 'Switch Version to compare with the original Tailwind or the hand-written SenangStart code.',
    unknown: 'Kept in class (no equivalent):',
    blankSsBody: '<!-- Write SenangStart CSS here -->\n<div layout="flex col center" space="p:big g:small" visual="bg:slate-100 rounded:big">\n  <h1 visual="text-size:giant font:bold">Hello!</h1>\n  <p visual="text:slate-600">Edit me.</p>\n</div>\n',
    blankTwBody: '<!-- Paste Tailwind HTML here, then press "Convert to SenangStart" -->\n<div class="flex flex-col items-center gap-2 rounded-xl bg-slate-100 p-8">\n  <h1 class="text-3xl font-bold">Hello from Tailwind</h1>\n  <p class="text-slate-600">Press Convert to turn me into SenangStart.</p>\n</div>\n'
  },
  ms: {
    example: 'Contoh',
    scratch: 'Mula dari kosong',
    blankSs: 'Kosong (SenangStart)',
    blankTw: 'Kosong (Tailwind, tampal & tukar)',
    version: 'Versi',
    reset: 'Set semula',
    copy: 'Salin',
    copied: 'Disalin!',
    exact: 'Mod tepat',
    exactHint: 'Kekalkan skala nombor Tailwind (p-4 → p:tw-4) dan bukan kata SenangStart (p-4 → p:medium)',
    convert: 'Tukar ke SenangStart',
    loading: 'Memuatkan playground…',
    error: 'Playground tidak dapat dimuatkan. Semak sambungan anda dan muat semula halaman.',
    view: 'Lihat di senangstart.com',
    converted: (n) => `${n} atribut class ditukar daripada Tailwind.`,
    compare: 'Tukar Versi untuk membandingkan dengan kod Tailwind asal atau kod SenangStart yang ditulis tangan.',
    unknown: 'Dikekalkan dalam class (tiada padanan):',
    blankSsBody: '<!-- Tulis SenangStart CSS di sini -->\n<div layout="flex col center" space="p:big g:small" visual="bg:slate-100 rounded:big">\n  <h1 visual="text-size:giant font:bold">Helo!</h1>\n  <p visual="text:slate-600">Sunting saya.</p>\n</div>\n',
    blankTwBody: '<!-- Tampal HTML Tailwind di sini, kemudian tekan "Tukar ke SenangStart" -->\n<div class="flex flex-col items-center gap-2 rounded-xl bg-slate-100 p-8">\n  <h1 class="text-3xl font-bold">Helo dari Tailwind</h1>\n  <p class="text-slate-600">Tekan Tukar untuk jadikan saya SenangStart.</p>\n</div>\n'
  }
}
const t = LABELS[props.lang] || LABELS.en

const STARTERS = [
  { id: 'blank', label: t.blankSs, variant: 'senangstart', body: t.blankSsBody },
  { id: 'blank-tailwind', label: t.blankTw, variant: 'tailwind', body: t.blankTwBody }
]
const DEFAULT_SECTION = 'hero-1'

// ---- State ----
const editorEl = ref(null)
const status = ref('loading') // loading | ready | error
const sections = shallowRef([]) // [{ slug, title, category, tailwind, senangstart }]
const selected = ref('') // 'starter:<id>' | 'section:<slug>'
const variant = ref('senangstart') // senangstart | tailwind
const conversion = ref(null) // { count, unknown[] } after Convert
const exact = ref(false)
const copied = ref(false)
let editor = null

const groups = computed(() => {
  const out = []
  for (const s of sections.value) {
    let g = out.find((x) => x.category === s.category)
    if (!g) out.push((g = { category: s.category, label: s.category[0].toUpperCase() + s.category.slice(1), items: [] }))
    g.items.push(s)
  }
  return out
})
const current = computed(() => {
  const [kind, id] = selected.value.split(':')
  if (kind === 'starter') return { kind, starter: STARTERS.find((s) => s.id === id) }
  if (kind === 'section') return { kind, section: sections.value.find((s) => s.slug === id) }
  return { kind: null }
})
// Starters have one version; sections have both (when the API provides them).
const canUse = (v) => (current.value.section ? !!current.value.section[v] : current.value.starter?.variant === v)

// ---- Loading ----
let swoPromise = null
function loadSwo() {
  if (window.SWO) return Promise.resolve(window.SWO)
  if (swoPromise) return swoPromise
  swoPromise = new Promise((resolve, reject) => {
    if (!document.querySelector(`link[href="${SWO_CSS}"]`)) {
      const link = document.createElement('link')
      link.rel = 'stylesheet'
      link.href = SWO_CSS
      document.head.appendChild(link)
    }
    const el = document.createElement('script')
    el.src = SWO_JS
    el.onload = () => (window.SWO ? resolve(window.SWO) : reject(new Error('SWO global missing')))
    el.onerror = () => reject(new Error('Failed to load SWO'))
    document.head.appendChild(el)
  }).catch((err) => {
    swoPromise = null
    throw err
  })
  return swoPromise
}

// Fetched once per page session (survives SPA navigation).
let sectionsPromise = null
function loadSections() {
  if (sectionsPromise) return sectionsPromise
  const lf = (str) => String(str || '').replace(/\r\n?/g, '\n')
  const rank = (c) => (CATEGORY_ORDER.includes(c) ? CATEGORY_ORDER.indexOf(c) : CATEGORY_ORDER.length)
  sectionsPromise = fetch(SECTIONS_API)
    .then((res) => {
      if (!res.ok) throw new Error(`${res.status} for ${SECTIONS_API}`)
      return res.json()
    })
    .then((items) => items
      .filter((x) => x && x.slug && (x.code || x.ss_code))
      .map((x) => ({
        slug: x.slug,
        title: x.name || x.slug,
        category: x.category || 'other',
        tailwind: lf(x.code),
        senangstart: lf(x.ss_code)
      }))
      .sort((a, b) => rank(a.category) - rank(b.category)
        || a.category.localeCompare(b.category)
        || a.title.localeCompare(b.title)))
    .catch((err) => {
      sectionsPromise = null
      throw err
    })
  return sectionsPromise
}

/** Prepend what a snippet needs: the CSS engine, plus Font Awesome / jQuery / Alpine when used. */
function withScripts(body, v) {
  const scripts = [v === 'tailwind' ? TW_SCRIPT : SS_SCRIPT]
  if (/\bfa[srb]?\s+fa-|\bfa-(solid|regular|brands)\b/.test(body)) scripts.push(FONT_AWESOME)
  if (/\$\(|jQuery/.test(body)) scripts.push(JQUERY_SCRIPT)
  if (/\bx-data\b/.test(body)) scripts.push(ALPINE_SCRIPT)
  return `${scripts.join('\n')}\n\n${body.trim()}\n`
}

async function codeFor(sel, v) {
  const [kind, id] = sel.split(':')
  if (kind === 'starter') {
    const s = STARTERS.find((x) => x.id === id)
    return withScripts(s.body, s.variant)
  }
  const section = sections.value.find((s) => s.slug === id)
  return withScripts(v === 'tailwind' ? section.tailwind : section.senangstart, v)
}

function syncUrl() {
  const url = new URL(window.location.href)
  const [kind, id] = selected.value.split(':')
  url.searchParams.delete('example')
  url.searchParams.delete('section')
  url.searchParams.delete('variant')
  url.searchParams.set(kind === 'starter' ? 'example' : 'section', id)
  if (kind === 'section' && variant.value === 'tailwind') url.searchParams.set('variant', 'tailwind')
  window.history.replaceState(window.history.state, '', url)
}

async function load() {
  if (!editor) return
  try {
    editor.setCode(await codeFor(selected.value, variant.value))
    conversion.value = null
    syncUrl()
  } catch (err) {
    console.error(err)
  }
}

function onSelect() {
  const starter = current.value.starter
  if (starter) variant.value = starter.variant
  load()
}

function setVariant(v) {
  if (!canUse(v)) return
  variant.value = v
  load()
}

// ---- Tailwind → SenangStart ----
function convert() {
  if (!editor) return
  const source = editor.getCode().replace(TW_SCRIPT_RE, '')
  const r = rewriteClassAttributes(source, { exact: exact.value })
  let html = r.html
  if (!/senangstart-css(\.min)?\.js/.test(html)) html = `${SS_SCRIPT}\n${html.replace(/^\s*\n/, '')}`
  editor.setCode(html)
  conversion.value = { count: r.converted, unknown: [...r.unknown.keys()] }
}

async function copyCode() {
  if (!editor) return
  try {
    await navigator.clipboard.writeText(editor.getCode())
    copied.value = true
    setTimeout(() => (copied.value = false), 1500)
  } catch (err) {
    console.error(err)
  }
}

onMounted(async () => {
  const params = new URL(window.location.href).searchParams
  try {
    const [SWO, list] = await Promise.all([loadSwo(), loadSections()])
    sections.value = list

    const starter = STARTERS.find((s) => s.id === params.get('example'))
    const slug = params.get('section')
    if (starter) {
      selected.value = `starter:${starter.id}`
      variant.value = starter.variant
    } else {
      selected.value = `section:${sections.value.some((s) => s.slug === slug) ? slug : DEFAULT_SECTION}`
      variant.value = params.get('variant') === 'tailwind' ? 'tailwind' : 'senangstart'
    }

    const code = await codeFor(selected.value, variant.value)
    if (!editorEl.value) return // navigated away while loading
    editor = new SWO(editorEl.value, {
      code,
      // Relative URLs in the preview (assets/senangstart-css.min.js) resolve
      // against the docs site root.
      assetBaseURL: new URL(withBase('/'), window.location.origin).href,
      primaryColor: '#3b82f6',
      // Stack editor and preview on narrow screens.
      layout: window.matchMedia('(max-width: 768px)').matches ? 'vertical' : 'horizontal'
    })
    status.value = 'ready'
  } catch (err) {
    console.error(err)
    status.value = 'error'
  }
})

onBeforeUnmount(() => {
  editor?.destroy()
  editor = null
})
</script>

<template>
  <div class="ss-playground">
    <div class="ss-playground__bar">
      <label class="ss-playground__field ss-playground__field--grow">
        <span>{{ t.example }}</span>
        <select v-model="selected" :disabled="status !== 'ready'" @change="onSelect">
          <optgroup v-for="g in groups" :key="g.category" :label="g.label">
            <option v-for="s in g.items" :key="s.slug" :value="`section:${s.slug}`">{{ s.title }}</option>
          </optgroup>
          <optgroup :label="t.scratch">
            <option v-for="s in STARTERS" :key="s.id" :value="`starter:${s.id}`">{{ s.label }}</option>
          </optgroup>
        </select>
      </label>

      <div class="ss-playground__field">
        <span>{{ t.version }}</span>
        <div class="ss-playground__seg" role="group" :aria-label="t.version">
          <button
            v-for="v in ['senangstart', 'tailwind']"
            :key="v"
            type="button"
            :aria-pressed="!conversion && variant === v"
            :disabled="status !== 'ready' || !canUse(v)"
            @click="setVariant(v)"
          >
            {{ v === 'senangstart' ? 'SenangStart' : 'Tailwind' }}
          </button>
        </div>
      </div>

      <button type="button" class="ss-playground__btn" :disabled="status !== 'ready'" @click="load">{{ t.reset }}</button>
      <button type="button" class="ss-playground__btn" :disabled="status !== 'ready'" @click="copyCode">
        {{ copied ? t.copied : t.copy }}
      </button>

      <div class="ss-playground__convert">
        <label class="ss-playground__check" :title="t.exactHint">
          <input v-model="exact" type="checkbox" />
          <span>{{ t.exact }}</span>
        </label>
        <button type="button" class="ss-playground__btn ss-playground__btn--primary" :disabled="status !== 'ready'" @click="convert">
          {{ t.convert }}
        </button>
      </div>
    </div>

    <div v-if="status === 'ready'" class="ss-playground__info">
      <template v-if="conversion">
        <span class="ss-playground__ok">{{ t.converted(conversion.count) }}</span>
        <template v-if="conversion.unknown.length">
          <span class="ss-playground__warn">{{ t.unknown }}</span>
          <code v-for="u in conversion.unknown" :key="u" class="ss-playground__chip">{{ u }}</code>
        </template>
        <span v-if="current.kind === 'section'">{{ t.compare }}</span>
      </template>
      <template v-else-if="current.section">
        <a :href="`https://senangstart.com/sections/${current.section.slug}`" target="_blank" rel="noopener">{{ t.view }} ↗</a>
      </template>
    </div>

    <div class="ss-playground__editor">
      <div ref="editorEl" class="ss-playground__mount"></div>
      <p v-if="status === 'loading'" class="ss-playground__msg">{{ t.loading }}</p>
      <p v-else-if="status === 'error'" class="ss-playground__msg">{{ t.error }}</p>
    </div>
  </div>
</template>

<style scoped>
.ss-playground {
  display: flex;
  flex-direction: column;
  gap: 12px;
}
.ss-playground__bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
}
.ss-playground__field,
.ss-playground__check {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 500;
  color: var(--vp-c-text-2);
}
.ss-playground__check {
  cursor: pointer;
}
.ss-playground__field--grow select {
  min-width: 220px;
  max-width: 100%;
}
.ss-playground__field select,
.ss-playground__btn,
.ss-playground__seg button {
  height: 34px;
  padding: 0 12px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 8px;
  background: var(--vp-c-bg-soft);
  color: var(--vp-c-text-1);
  font-size: 14px;
  white-space: nowrap;
  cursor: pointer;
}
.ss-playground__field select {
  appearance: auto;
}
.ss-playground__seg {
  display: flex;
}
.ss-playground__seg button {
  border-radius: 0;
}
.ss-playground__seg button:first-child {
  border-radius: 8px 0 0 8px;
}
.ss-playground__seg button:last-child {
  border-radius: 0 8px 8px 0;
  border-left: 0;
}
.ss-playground__seg button[aria-pressed='true'] {
  background: var(--vp-c-brand-soft);
  border-color: var(--vp-c-brand-1);
  color: var(--vp-c-brand-1);
  font-weight: 600;
}
.ss-playground__seg button[aria-pressed='true'] + button {
  border-left: 1px solid var(--vp-c-brand-1);
}
.ss-playground__convert {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 12px;
  margin-left: auto;
}
.ss-playground__btn--primary {
  border-color: var(--vp-c-brand-1);
  background: var(--vp-c-brand-1);
  color: var(--vp-c-white);
  font-weight: 600;
}
.ss-playground__btn:hover:not(:disabled),
.ss-playground__seg button:hover:not(:disabled),
.ss-playground__field select:hover:not(:disabled) {
  border-color: var(--vp-c-brand-1);
}
.ss-playground__btn--primary:hover:not(:disabled) {
  background: var(--vp-c-brand-2);
}
.ss-playground__btn:disabled,
.ss-playground__seg button:disabled,
.ss-playground__field select:disabled {
  opacity: 0.45;
  cursor: not-allowed;
}
.ss-playground__info {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 10px;
  min-height: 22px;
  font-size: 13px;
  color: var(--vp-c-text-2);
}
.ss-playground__info a {
  color: var(--vp-c-brand-1);
  text-decoration: underline;
}
.ss-playground__ok {
  color: var(--vp-c-green-1, #16a34a);
  font-weight: 600;
}
.ss-playground__warn {
  color: var(--vp-c-warning-1);
}
.ss-playground__chip {
  padding: 1px 6px;
  border-radius: 4px;
  background: var(--vp-c-warning-soft);
  color: var(--vp-c-text-1);
  font-size: 12px;
}
.ss-playground__editor {
  position: relative;
  height: calc(100vh - var(--vp-nav-height) - 200px);
  min-height: 520px;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  overflow: hidden;
  background: #09090b;
}
.ss-playground__mount {
  height: 100%;
}
.ss-playground__msg {
  position: absolute;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: 0;
  padding: 24px;
  text-align: center;
  color: #a3a3a3;
  font-size: 14px;
}
@media (max-width: 768px) {
  .ss-playground__convert {
    margin-left: 0;
  }
  .ss-playground__field--grow,
  .ss-playground__field--grow select {
    flex: 1;
    min-width: 0;
  }
}
</style>
