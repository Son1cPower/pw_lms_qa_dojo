# pw_lms_qa_dojo

Two test suites. LMS: `app/lms/`, `tests/lms/` (everything below is about it unless it says Petstore).
Petstore: see the last section.

Playwright tests for Dojo LMS Lite (`dojo.lms.lite-main/`, a copy kept in this repo). Domain rules and API:
`dojo.lms.lite-main/docs/documentation/lms.md`, `exercises.md`.

## App under test

- `TEST_ENV` = `local` (default) | `stage` | `integration` picks `.env.<TEST_ENV>` (template: `.env.example`;
  CI sets the same vars as secrets). Run: `npm test`, `npm run test:stage`, `npm run test:integration`.
- `local` without `BASE_URL`: Playwright starts the LMS production build on `127.0.0.1:3106` with a throwaway
  seeded DB (first run and after LMS updates: `npm run lms:setup`); with `BASE_URL`: an already running LMS.
  `stage` / `integration` require `BASE_URL`. Credentials have no defaults. Sessions are cached in `.auth/<TEST_ENV>/`.
- Seed: `admin@dojo.test` / `Admin-demo-2026!`, `student@dojo.test` / `Student-demo-2026!`.
- API mutations need the `Origin: <baseURL>` header; session cookie is `dojo_session`.
- 20 auth attempts per email per 15 min (successes count) and max 2 parallel sign-ins → 429.
  UI login only in auth tests; elsewhere log in via API + storage state.

## Conventions

- Page objects: one folder per page, `app/lms/pages/<Name>Page/<Name>Page.ts` + `<Name>PageLocators.ts` (shared bases
  `app/lms/pages/BasePage.ts`, `app/lms/pages/BaseLocator.ts`); no assertions in page objects. All locators live in
  `<Name>PageLocators` (extends `BaseLocator`, built from `this.baseLocator`); the page has
  `readonly locators = new <Name>PageLocators(this.page.getByRole('main'))`, tests use `app.xxxPage.locators.yyy`.
  Public action methods decorated with `@step()`.
  `expect` lives in specs (import from `@fixtures`); page URL: `readonly url = '/xxx'`; URL check: `await expect(app.xxxPage.currentPage).toHaveURL(app.xxxPage.url)`. Import and add it to `Application` (`app/lms/index.ts`).
- Components (parts shared by pages: header, modals) in `app/lms/components/<Name>Component/` with the same
  `<Name>Component.ts` + `<Name>ComponentLocators.ts` split; they extend `BaseComponent` and get their root `Locator`
  (modal: `getByRole('dialog')`). The header is on every page: `app.xxxPage.header` (created in `BasePage`).
- In a class, a field can't use a constructor parameter (`this.page`, `this.root`): TS2729. Fields work in subclasses
  of `BasePage` / `BaseLocator` / `BaseComponent`; in the base class itself assign in the constructor.
- API controllers in `app/lms/controllers/` are thin: one method per endpoint, returns `APIResponse`, no `expect`, no `@step()` (Playwright already logs each request). They extend
  `BaseController` and call `this.get/post/put/patch/delete` (same signatures as Playwright's, `Origin` added
  automatically). Add to `Api` (`app/lms/controllers/index.ts`).
- Services in `app/lms/services/` (`<Name>Service`, added to `Services` in `app/lms/services/index.ts`) are setup actions that
  must succeed: call controllers, `expect(...).toBeOK()`, retry 429 (`retryOn429` from `@utils/retryOn429`), return data. Use them in fixtures, hooks and as
  test preconditions; never for the behaviour under test.
- Specs use fixtures `app` (UI + `app.api` + `app.services`, cookies shared with the browser) or `api` + `services`
  (API only), `test.use({ userToLogin: users.student })` to start signed in. API specs live in `tests/lms/api/`, tagged
  `@api` (project `api`, no browser), and assert on the response in the test. Import from `@fixtures`, use `test.step`, tags in details (`{ tag: ['@e2e', '@auth'] }`).
  No loops or `if` inside a test body; data-driven tests keep the cases in `tests/lms/data/`, each with its own ID, and loop
  outside: ``for (const c of cases) test(`[${c.id}] … ${c.name}`, …)``. ESLint enforces the rest (`npm run check`).
- Test titles start with a unique ID: `[E2E-0001] student signs in …` (UI) or `[API-0001] …` (API only); next
  free number via `grep -rnoE "(E2E|API|PET)-[0-9]{4}" tests specs`. Run one test: `npx playwright test -g "E2E-0001"`.
- Browser errors from all tabs are attached to the report (`FAIL_ON_CONSOLE_ERRORS` = `off` | `all-domains` (default) | `own-domain` picks which ones fail a test). Expected ones
  (e.g. 401 in a wrong-password test): `test.use({ ignoredConsoleErrors: [{ message: /status of 401/, reason }] })`;
  global ones in `tests/lms/data/consoleErrors.ts`. A rule can be limited to a source with `url`. `own-domain` fails only on
  errors whose source is on the `baseURL` origin; per test: `test.use({ failOnConsoleErrors: 'own-domain' })`.
- Each test creates its own data. A test that changes a student's state (enrollments, homework, progress) uses its
  own student: fixture `newStudent` (registered via API, unique email), and `test.use({ userToLogin: 'newStudent' })`
  to start signed in as it; it is deleted after the test via `adminServices` (worker-scoped admin API, cached
  session). Seeded `users.student` only for read-only checks.

## Petstore (public API, https://petstore3.swagger.io/api/v3)

- Code in `app/petstore/` (`controllers/` → `PetstoreApi`, `services/` → `PetstoreServices`, `schemas/`), tests in
  `tests/petstore/` (`fixtures/`, `data/`, `api/`); imports via `@petstore/*`. Own config: `npm run test:petstore`
  (`playwright.petstore.config.ts`, no LMS needed). Same layering rules as LMS.
- Contract: `app/petstore/schemas/openapi.json` (OpenAPI 3.0 snapshot, refresh with `npm run petstore:spec`).
  Check bodies with `expect(body).toMatchSchema(responseSchema('get', '/pet/{petId}', 200))`;
  `componentSchema('Pet')` for a model without an operation. Types (`Pet`, `paths`) are generated into
  `openapi.d.ts` by `openapi-typescript` (part of `petstore:spec`); never write them by hand.
- Test IDs `[PET-0001] …`, tags `@api` + area (`@pet`, `@store`, `@user`).
- Data is shared with the whole internet: use `newPetData` (unique id, deleted after the test), assert only on own
  records, never on whole lists.
