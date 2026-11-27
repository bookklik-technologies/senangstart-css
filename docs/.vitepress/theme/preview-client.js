/**
 * Browser half of docs/.vitepress/preview.js: sizes each preview frame to its
 * content, mirrors the site's dark mode into it and drives the width toolbar.
 * Delegated listeners survive VitePress client-side navigation.
 */
const FRAME = 'iframe.ss-preview__frame';
const MIN_HEIGHT = 64;
const MAX_HEIGHT = 800; // taller snippets (100vh heroes) scroll inside the frame

function root(frame) {
  try {
    return frame.contentDocument?.getElementById('ss-preview-root') || null;
  } catch {
    return null;
  }
}

function syncTheme(frame) {
  const doc = frame.contentDocument;
  if (doc) doc.documentElement.classList.toggle('dark', document.documentElement.classList.contains('dark'));
}

function fit(frame) {
  const el = root(frame);
  if (!el) return;
  const height = Math.ceil(el.getBoundingClientRect().height);
  frame.style.height = `${Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, height))}px`;
  frame.dataset.ssReady = 'true';
}

function attach(frame) {
  const el = root(frame);
  if (!el || frame.__ssPreview === el) return;
  frame.__ssPreview = el;
  syncTheme(frame);
  const Observer = frame.contentWindow.ResizeObserver;
  if (Observer) new Observer(() => fit(frame)).observe(el);
  fit(frame);
}

function scan() {
  for (const frame of document.querySelectorAll(FRAME)) attach(frame);
}

export function setupPreviews() {
  if (typeof window === 'undefined' || window.__ssPreviewSetup) return;
  window.__ssPreviewSetup = true;

  // `load` does not bubble, but it can be captured on the way down.
  document.addEventListener('load', (event) => {
    if (event.target instanceof HTMLIFrameElement && event.target.matches(FRAME)) attach(event.target);
  }, true);

  // Frames rendered (or loaded) before hydration and on client-side navigation.
  new MutationObserver(scan).observe(document.body, { childList: true, subtree: true });
  scan();

  new MutationObserver(() => document.querySelectorAll(FRAME).forEach(syncTheme))
    .observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });

  document.addEventListener('click', (event) => {
    const button = event.target.closest?.('.ss-preview [data-ss-width]');
    if (!button) return;
    const box = button.closest('.ss-preview');
    const frame = box.querySelector(FRAME);
    const width = button.dataset.ssWidth;
    frame.style.width = width === 'fit' ? '' : `${width}px`;
    for (const other of box.querySelectorAll('[data-ss-width]')) other.setAttribute('aria-pressed', String(other === button));
  });
}
