import { defineConfig } from '@playwright/test';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests/petstore',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: 2,
  timeout: 30_000,
  reporter: [
    [isCI ? 'github' : 'list'],
    ['html', { open: 'never', outputFolder: 'playwright-report/petstore' }],
  ],
  outputDir: 'test-results/petstore',
  use: {
    baseURL: 'https://petstore3.swagger.io/api/v3/',
    extraHTTPHeaders: { Accept: 'application/json' },
  },
  projects: [{ name: 'petstore', grep: /@api/ }],
});
