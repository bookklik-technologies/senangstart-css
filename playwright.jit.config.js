import { defineConfig } from '@playwright/test';

/**
 * Playwright config for browser-level JIT engine tests (Phase 3, item 3.1).
 * The npm shortcut runs Chromium; CI exercises three engines. Visual snapshots live in
 * playwright.config.js. Serves the repo root so fixtures can reference
 * /dist/senangstart-css.min.js directly.
 */
export default defineConfig({
  testDir: './tests/jit-browser',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: process.env.CI ? 'github' : 'list',
  use: {
    baseURL: 'http://localhost:5174',
    trace: 'on-first-retry',
  },
  projects: ['chromium', 'firefox', 'webkit'].map(browserName => ({ name: browserName, use: { browserName } })),
  webServer: {
    command: 'npx http-server . -p 5174 -c-1 --silent',
    port: 5174,
    reuseExistingServer: !process.env.CI,
  },
});
