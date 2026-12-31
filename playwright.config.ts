import { defineConfig } from '@playwright/test';

/**
 * Browser tests against the production build: `npm run build && npm run test:e2e`.
 * They use an installed browser, because Playwright's own Chromium cannot play the recordings (H.264).
 */
// E2E_PORT lets the three screen sizes run side by side, each with its own server (README, "Run it locally").
const port = Number(process.env.E2E_PORT ?? 3107);
const site = `http://localhost:${port}`;
const mail = `http://127.0.0.1:${port + 1}`;

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  workers: process.env.CI ? 2 : 3,
  forbidOnly: Boolean(process.env.CI),
  reporter: process.env.CI ? [['github'], ['html', { open: 'never' }]] : 'line',
  use: { baseURL: site, channel: process.env.E2E_BROWSER ?? (process.platform === 'win32' ? 'msedge' : 'chrome'), trace: 'retain-on-failure' },
  projects: [
    { name: 'desktop', use: { viewport: { width: 1280, height: 800 } } },
    { name: 'tablet', use: { viewport: { width: 820, height: 1180 } } },
    { name: 'phone', use: { viewport: { width: 375, height: 812 }, hasTouch: true, isMobile: true } },
  ],
  webServer: [
    { command: `node tests/mail-stub.mjs ${port + 1}`, url: mail, reuseExistingServer: false },
    // The key only switches the API route on. Mail goes to the stub above, never to Resend.
    { command: `npx next start -p ${port}`, url: site, reuseExistingServer: false, env: { RESEND_API_KEY: 'test-only', RESEND_API_URL: mail } },
  ],
});
