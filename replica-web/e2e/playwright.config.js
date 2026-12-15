// @ts-check
'use strict';
const path = require('path');
const { defineConfig, devices } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

module.exports = defineConfig({
  testDir: __dirname,
  testMatch: /.*\.spec\.js$/,
  timeout: 90_000,
  // Nivel ≥ 2 añade latencia (hasta UI_DELAY_MAX_MS) y opciones que llegan de una en una
  expect: { timeout: 15_000 },
  fullyParallel: true,
  workers: process.env.CI ? 2 : 4,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html', { outputFolder: path.join(__dirname, '..', 'playwright-report'), open: 'never' }]],
  outputDir: path.join(__dirname, '..', 'test-results'),
  globalSetup: require.resolve('./global-setup.js'),
  use: {
    baseURL: BASE_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'], viewport: { width: 1152, height: 900 } },
    },
  ],
  webServer: {
    command: 'npm run dev',
    cwd: path.join(__dirname, '..'),
    url: `${BASE_URL}/parabank/index.htm`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
    // En nivel 3 los 503 aleatorios harían fallar los tests: se fija la tasa a 0.
    // (global-setup.js también la fija en ui_settings, que tiene prioridad sobre el .env.)
    env: { UI_FAILURE_RATE: '0', UI_SESSION_WARNING_SECONDS: '600' },
  },
});
