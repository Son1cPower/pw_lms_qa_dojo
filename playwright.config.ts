import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

const isCI = !!process.env.CI;

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : 1,
  timeout: 60_000,
  expect: { timeout: 5_000 },
  reporter: [[isCI ? 'github' : 'list'], ['html', { open: 'never' }]],
  use: {
    baseURL: env.APP_URL,
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'api',
      grep: /@api/,
    },
    {
      name: 'e2e-chromium',
      grep: /@e2e/,
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: env.BASE_URL
    ? undefined
    : {
        command: 'node scripts/e2e-server.mjs',
        cwd: env.LMS_DIR,
        url: `${env.AUTOSTART_URL}/api/health`,
        reuseExistingServer: !isCI,
        timeout: 60_000,
      },
});
