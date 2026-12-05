# pw_lms_qa_dojo

Playwright E2E and API tests for [Dojo LMS Lite](https://github.com/qa-senpai/dojo.lms.lite).

## First run

Requires Node.js 26+ and Git.

```sh
git clone https://github.com/Son1cPower/pw_lms_qa_dojo.git
cd pw_lms_qa_dojo
npm ci              # also downloads Chromium for Playwright
npm run lms:setup   # installs and builds the LMS in dojo.lms.lite-main/
npm test
```

The LMS under test is kept in this repo in `dojo.lms.lite-main/`. Playwright starts its build on
`http://127.0.0.1:3106` with a fresh seeded database for each run. The settings for this come from `.env.local`,
which is already in the repo.

## Updating the LMS

Replace the contents of `dojo.lms.lite-main/` with the new version from
[qa-senpai/dojo.lms.lite](https://github.com/qa-senpai/dojo.lms.lite), then run `npm run lms:setup`, check that the
tests pass and commit the folder.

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
