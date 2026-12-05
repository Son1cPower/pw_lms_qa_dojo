# pw_lms_qa_dojo

Playwright E2E and API tests for Dojo LMS Lite.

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

## Commands

| Command                             | What it does                                  |
| ----------------------------------- | --------------------------------------------- |
| `npm test`                          | all tests on the local LMS                    |
| `npx playwright test -g "E2E-0001"` | one test by ID                                |
| `npm run test:ui`                   | Playwright UI mode                            |
| `npm run report`                    | open the last HTML report                     |
| `npm run test:stage`                | tests against stage (needs `.env.stage`)      |
| `npm run check`                     | types, lint and formatting                    |
| `npm run lms`                       | run the LMS in dev mode to explore it by hand |

Project conventions are in [AGENTS.md](AGENTS.md).
