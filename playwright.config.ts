import { existsSync } from 'node:fs';
import path from 'node:path';
import { defineConfig, devices } from '@playwright/test';
import { env } from './config/env';

const isCI = !!process.env.CI;

if (!env.BASE_URL && !existsSync(path.join(env.LMS_DIR, '.next/standalone/server.js'))) {
  throw new Error(
    `LMS is not installed or built in ${env.LMS_DIR}. Run \`npm run lms:setup\` (again after updating the LMS).`,
  );
}

export default defineConfig({
  testDir: './tests/lms',
  fullyParallel: true,
  forbidOnly: isCI,
  retries: isCI ? 2 : 0,
  workers: isCI ? 2 : 1,
  timeout: 60_000,
  expect: { timeout: 5_000 },
  reporter: [
    [isCI ? 'github' : 'list'],
    ['html', { open: 'never', outputFolder: 'playwright-report/lms' }],
  ],
  outputDir: 'test-results/lms',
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
