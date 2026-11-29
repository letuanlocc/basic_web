import { defineConfig, devices } from '@playwright/test';

const API_PORT = process.env.E2E_API_PORT || '3199';
const WEB_URL = process.env.E2E_BASE_URL || 'http://localhost:3001';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: false,
  workers: 1,
  retries: process.env.CI ? 1 : 0,
  timeout: 45_000,
  expect: {
    timeout: 10_000,
  },
  reporter: [
    ['list'],
    ['html', { open: 'never', outputFolder: 'playwright-report' }],
  ],
  use: {
    baseURL: WEB_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    locale: 'vi-VN',
  },
  projects: [
    {
      name: 'chromium',
      use: {
        ...devices['Desktop Chrome'],
        viewport: { width: 1280, height: 800 },
      },
    },
  ],
  webServer: [
    {
      command: 'node e2e/mock-api.mjs',
      url: `http://127.0.0.1:${API_PORT}/api/health`,
      reuseExistingServer: process.env.E2E_REUSE_SERVER === '1',
      timeout: 30_000,
      env: {
        E2E_API_PORT: API_PORT,
      },
    },
    {
      command: 'npm run build && npm run start',
      url: WEB_URL,
      reuseExistingServer: process.env.E2E_REUSE_SERVER === '1',
      timeout: 180_000,
      env: {
        API_URL: `http://127.0.0.1:${API_PORT}`,
        SUPABASE_URL: '',
        SUPABASE_PUBLISHABLE_KEY: '',
      },
    },
  ],
});
