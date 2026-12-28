# pw_lms_qa_dojo

Playwright E2E and API tests for Dojo LMS Lite, plus API tests for the public [Petstore](https://petstore3.swagger.io).

## First run

Requires Node.js 26+ and Git.

```sh
git clone https://github.com/Son1cPower/pw_lms_qa_dojo.git
cd pw_lms_qa_dojo
npm ci              # also downloads Chromium for Playwright
npm run lms:setup   # installs and builds the LMS
npm test
```

Playwright starts the LMS on `http://127.0.0.1:3106` with a fresh seeded database for each run. The settings come
from `.env.local`, which is already in the repo.

## Run the LMS by hand

```sh
npm run lms
```

Open http://127.0.0.1:3100 and sign in as `student@dojo.test` / `Student-demo-2026!` or `admin@dojo.test` /
`Admin-demo-2026!`. Data is kept between restarts. Stop it with Ctrl+C.

Tests still start their own LMS on port 3106. To run them against this one instead, set
`BASE_URL=http://127.0.0.1:3100` in `.env.local`.

## Commands

| Command                     | What it does                                 |
| --------------------------- | -------------------------------------------- |
| `npm test`                  | all tests on the local LMS                   |
| `npm test -- -g "E2E-0001"` | one LMS test by ID                           |
| `npm test -- -g "@smoke"`   | LMS tests by tag                             |
| `npm run test:ui`           | Playwright UI mode                           |
| `npm run report`            | open the last HTML report                    |
| `npm run test:stage`        | tests against stage (needs `.env.stage`)     |
| `npm run check`             | types, lint and formatting                   |
| `npm run lms`               | run the LMS by hand on http://127.0.0.1:3100 |
| `npm run test:petstore`     | Petstore API tests (no LMS needed)           |
| `npm run petstore:spec`     | refresh the Petstore openapi.json and types  |
| `npm run report:petstore`   | open the last Petstore HTML report           |

## CI

GitHub Actions runs the checks and the LMS tests on every push. The HTML report is the `playwright-report-lms`
artifact of the run. A manual run (Actions → Playwright tests → Run workflow) can pick `api` / `e2e-chromium` and a
`grep` filter such as `@smoke` or `API-0002`.

Project conventions are in [AGENTS.md](AGENTS.md); suite rules in `.claude/rules/`.
