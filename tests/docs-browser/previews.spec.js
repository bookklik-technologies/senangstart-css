/**
 * Built-docs preview audit: opens every page of docs/.vitepress/dist that has
 * live previews and checks each one actually renders with SenangStart.
 *
 *   npm run docs:build && npm run test:docs-previews
 *
 * Per preview: the CDN runtime initialised and produced CSS, the frame resized
 * to its content, the snippet paints something visible, nothing spills out
 * sideways at the default width, and no console errors were raised.
 * PREVIEW_SHOTS=dir also saves a screenshot of every preview for review.
 */
import { test, expect } from '@playwright/test';
import { mkdirSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const dist = join(process.cwd(), 'docs/.vitepress/dist');
const BASE = '/senangstart-css/';
const shots = process.env.PREVIEW_SHOTS;
if (shots) mkdirSync(shots, { recursive: true });

function pages(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) { if (name !== 'assets') out.push(...pages(path)); continue; }
    if (name.endsWith('.html') && readFileSync(path, 'utf8').includes('ss-preview__frame')) out.push(relative(dist, path).replace(/\\/g, '/'));
  }
  return out.sort();
}

const list = pages(dist);
test('the built docs contain previews', () => expect(list.length).toBeGreaterThan(300));

for (const page of list) {
  test(page, async ({ page: tab }) => {
    const errors = [];
    // Resource failures are reported with their URL below instead.
    tab.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
    tab.on('response', (r) => { if (r.status() >= 400) errors.push(`HTTP ${r.status()} ${r.url()}`); });
    tab.on('pageerror', (e) => errors.push(String(e)));
    // Third-party scripts (analytics widget, web fonts) are not under test.
    await tab.route((url) => url.hostname !== 'localhost', (route) => route.fulfill({ status: 204, body: '' }));
    await tab.goto(BASE + page.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, ''));
    const frames = tab.locator('iframe.ss-preview__frame');
    const count = await frames.count();
    const problems = [];
    for (let i = 0; i < count; i++) {
      const frame = frames.nth(i);
      await frame.scrollIntoViewIfNeeded();
      await expect(frame, `preview ${i + 1} sized`).toHaveAttribute('data-ss-ready', 'true', { timeout: 10000 });
      const measure = () => frame.evaluate((el) => {
        const win = el.contentWindow;
        const doc = el.contentDocument;
        const root = doc.getElementById('ss-preview-root');
        const box = root.getBoundingClientRect();
        let painted = 0;
        for (const node of root.querySelectorAll('*')) {
          const r = node.getBoundingClientRect();
          const cs = win.getComputedStyle(node);
          if (r.width > 0 && r.height > 0 && cs.visibility !== 'hidden' && cs.opacity !== '0') painted++;
        }
        const text = root.textContent.trim().slice(0, 60);
        // Text spilling out of its own (visible-overflow) box usually means a label is
        // too long for the demo. Reported, not failed: some demos overflow on purpose.
        const spills = [];
        for (const node of root.querySelectorAll('*')) {
          const cs = win.getComputedStyle(node);
          if (cs.overflowX !== 'visible' || !node.textContent.trim() || node.children.length) continue;
          if (node.scrollWidth > node.clientWidth + 2 && node.clientWidth > 0) spills.push(node.textContent.trim().slice(0, 40));
        }
        return {
          runtime: !!win.SenangStart,
          css: win.SenangStart ? win.SenangStart.css().length : 0,
          painted,
          height: box.height,
          frameHeight: el.getBoundingClientRect().height,
          overflow: Math.ceil(root.scrollWidth - doc.documentElement.clientWidth),
          text,
          spills
        };
      });
      let info = await measure();
      // Responsive snippets may legitimately hide content at the default width:
      // check what they paint at the widest preset before calling them empty.
      const box = tab.locator('.ss-preview').nth(i); // exactly one frame per preview box
      const widest = box.locator('[data-ss-width="1280"]');
      if (info.painted === 0 && await widest.count()) {
        await widest.click();
        await tab.waitForTimeout(300);
        info = { ...(await measure()), overflow: 0 };
        await box.locator('[data-ss-width="fit"]').click();
      }
      const label = `preview ${i + 1} (${info.text || 'no text'})`;
      if (!info.runtime || info.css === 0) problems.push(`${label}: SenangStart runtime did not style it`);
      if (info.painted === 0) problems.push(`${label}: renders nothing visible`);
      if (info.height > 64 && info.height <= 800 && Math.abs(info.frameHeight - Math.ceil(info.height)) > 2) {
        problems.push(`${label}: frame ${info.frameHeight}px tall for ${info.height}px of content`);
      }
      if (info.overflow > 2) problems.push(`${label}: content overflows the preview by ${info.overflow}px`);
      // Width presets must give the frame exactly that viewport, or breakpoints lie.
      const tablet = box.locator('[data-ss-width="768"]');
      if (await tablet.count()) {
        await tablet.click();
        const viewport = await frame.evaluate((el) => el.contentWindow.innerWidth);
        if (viewport !== 768) problems.push(`${label}: "tab" preset gives a ${viewport}px viewport`);
        await box.locator('[data-ss-width="fit"]').click();
      }
      for (const spill of info.spills) test.info().annotations.push({ type: 'spill', description: `${page} ${label}: "${spill}"` });
      if (shots) await frame.screenshot({ path: join(shots, `${page.replace(/[/.]/g, '_')}-${i + 1}.png`) });
    }
    problems.push(...errors.map((e) => `console: ${e}`));
    expect(problems, problems.join('\n')).toEqual([]);
  });
}
