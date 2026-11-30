import path from 'node:path';
import dotenv from 'dotenv';
import { cleanEnv, email, str, url } from 'envalid';

const { TEST_ENV } = cleanEnv(process.env, {
  TEST_ENV: str({ choices: ['local', 'stage', 'integration'], default: 'local' }),
});

dotenv.config({ path: path.resolve(__dirname, `../.env.${TEST_ENV}`), quiet: true });

/** Where Playwright starts the LMS when BASE_URL is empty; `scripts/e2e-server.mjs` always uses this port. */
const AUTOSTART_URL = 'http://127.0.0.1:3106';

const vars = cleanEnv(process.env, {
  BASE_URL: url({
    default: undefined,
    desc: 'Must be set for stage/integration. Empty on local = Playwright starts the LMS',
  }),
  LMS_DIR: str({ default: 'dojo.lms.lite-main', desc: 'LMS checkout, relative to this project' }),
  ADMIN_EMAIL: email(),
  ADMIN_PASSWORD: str(),
  STUDENT_EMAIL: email(),
  STUDENT_PASSWORD: str(),
  FAIL_ON_CONSOLE_ERRORS: str({
    choices: ['off', 'all-domains', 'own-domain'],
    default: 'all-domains',
    desc: 'Which browser errors fail a test: none, any, or only those from the BASE_URL origin',
  }),
});

if (TEST_ENV !== 'local' && !vars.BASE_URL) {
  throw new Error(
    `BASE_URL is required for TEST_ENV=${TEST_ENV} (set it in .env.${TEST_ENV} or CI)`,
  );
}

export const env = {
  ...vars,
  TEST_ENV,
  AUTOSTART_URL,
  APP_URL: vars.BASE_URL ?? AUTOSTART_URL,
  LMS_DIR: path.resolve(__dirname, '..', vars.LMS_DIR),
};
