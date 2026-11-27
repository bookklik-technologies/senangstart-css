// Live-preview audit for the built documentation (run after `npm run docs:build`).
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/docs-browser',
  testMatch: /.*\.spec\.js/,
  timeout: 60000,
  fullyParallel: true,
  retries: 0,
  reporter: process.env.CI ? 'github' : [['list']],
  use: { baseURL: 'http://localhost:5176', headless: true, viewport: { width: 1280, height: 900 } },
  projects: [{ name: 'chromium', use: { browserName: 'chromium' } }],
  webServer: {
    command: 'npx vitepress preview docs --port 5176',
    url: 'http://localhost:5176/senangstart-css/',
    reuseExistingServer: !process.env.CI,
    timeout: 30000
  }
});
