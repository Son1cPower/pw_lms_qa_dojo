# pw_lms_qa_dojo

Playwright tests for Dojo LMS Lite (`dojo.lms.lite-main/`, gitignored). Domain rules and API:
`dojo.lms.lite-main/docs/documentation/lms.md`, `exercises.md`.

## App under test

- `TEST_ENV` = `local` (default) | `stage` | `integration` picks `.env.<TEST_ENV>` (template: `.env.example`;
  CI sets the same vars as secrets). Run: `npm test`, `npm run test:stage`, `npm run test:integration`.
- `local` without `BASE_URL`: Playwright starts the LMS production build on `127.0.0.1:3106` with a throwaway
  seeded DB (after LMS code changes run `npm run lms:build`); with `BASE_URL`: an already running LMS.
  `stage` / `integration` require `BASE_URL`. Credentials have no defaults. Sessions are cached in `.auth/<TEST_ENV>/`.
- Seed: `admin@dojo.test` / `Admin-demo-2026!`, `student@dojo.test` / `Student-demo-2026!`.
- API mutations need the `Origin: <baseURL>` header; session cookie is `dojo_session`.
- 20 auth attempts per email per 15 min (successes count) and max 2 parallel sign-ins → 429.
  UI login only in auth tests; elsewhere log in via API + storage state.

## Conventions

- Page objects: one folder per page, `app/pages/<Name>Page/<Name>Page.ts` (shared base in `app/pages/BasePage.ts`); private locators, public actions and `expectXxx()` assertions, public methods
  decorated with `@step()`. Import and add it to `Application` (`app/index.ts`).
- API controllers in `app/api/` extend `ApiController` (adds `Origin`); add to `Api` (`app/api/index.ts`).
- Specs use fixtures `app` (UI + `app.api`) or `api` (API only), `test.use({ userToLogin: users.student })` to start
  signed in. Import from `@fixtures`, use `test.step`, tags in details (`{ tag: ['@e2e', '@auth'] }`).
  ESLint enforces the rest (`npm run check`).
- Test titles start with a unique ID: `[E2E-0001] student signs in …` (UI) or `[API-0001] …` (API only); next
  free number via `grep -rnoE "(E2E|API)-[0-9]{4}" tests specs`. Run one test: `npx playwright test -g "E2E-0001"`.
- Browser errors from all tabs are attached to the report (`FAIL_ON_CONSOLE_ERRORS` = `off` | `all-domains` (default) | `own-domain` picks which ones fail a test). Expected ones
  (e.g. 401 in a wrong-password test): `test.use({ ignoredConsoleErrors: [{ message: /status of 401/, reason }] })`;
  global ones in `data/consoleErrors.ts`. A rule can be limited to a source with `url`. `own-domain` fails only on
  errors whose source is on the `baseURL` origin; per test: `test.use({ failOnConsoleErrors: 'own-domain' })`.
- Each test creates its own data. A test that changes a student's state (enrollments, homework, progress) uses its
  own student: fixture `newStudent` (registered via API, unique email), and `test.use({ userToLogin: 'newStudent' })`
  to start signed in as it. Seeded `users.student` only for read-only checks.
