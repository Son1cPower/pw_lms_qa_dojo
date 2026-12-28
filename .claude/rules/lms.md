---
paths:
  - "app/lms/**"
  - "tests/lms/**"
  - "dojo.lms.lite-main/**"
  - "playwright.lms.config.ts"
  - "config/**"
---

# LMS suite (Dojo LMS Lite)

Code in `app/lms/`, tests in `tests/lms/` (`api/`, `e2e/`, `fixtures/`, `data/`). App under test: `dojo.lms.lite-main/`
(a copy kept in this repo). Domain rules and API: `dojo.lms.lite-main/docs/documentation/lms.md`, `exercises.md`.

## App under test

- `TEST_ENV` = `local` (default) | `stage` | `integration` picks `.env.<TEST_ENV>` (template: `.env.example`).
  Run: `npm test`, `npm run test:stage`, `npm run test:integration`. CI (`.github/workflows/playwright.yml`, every
  push + manual run with `project` / `grep` inputs) runs `npm run check`, builds the LMS and runs `local` with the
  committed `.env.local`; the HTML report is the `playwright-report-lms` artifact.
- `local` without `BASE_URL`: Playwright starts the LMS production build on `127.0.0.1:3106` with a throwaway
  seeded DB (first run and after LMS updates: `npm run lms:setup`); with `BASE_URL`: an already running LMS.
  `stage` / `integration` require `BASE_URL`. Credentials have no defaults. Sessions are cached in `.auth/<TEST_ENV>/`.
- Seed: `admin@dojo.test` / `Admin-demo-2026!`, `student@dojo.test` / `Student-demo-2026!`.
- API mutations need the `Origin: <baseURL>` header; session cookie is `dojo_session`.
- 20 auth attempts per email per 15 min (successes count) and max 2 parallel sign-ins → 429.
  UI login only in auth tests; elsewhere log in via API + storage state.

## Page objects and components

- One folder per page: `app/lms/pages/<Name>Page/<Name>Page.ts` + `<Name>PageLocators.ts` (shared bases
  `app/lms/pages/BasePage.ts`, `app/lms/pages/BaseLocator.ts`). All locators live in `<Name>PageLocators` (extends
  `BaseLocator`, built from `this.baseLocator`); the page has
  `readonly locators = new <Name>PageLocators(this.page.getByRole('main'))`, tests use `app.xxxPage.locators.yyy`.
  Public action methods decorated with `@step()`. Page URL: `readonly url = '/xxx'`; URL check:
  `await expect(app.xxxPage.currentPage).toHaveURL(app.xxxPage.url)`. Add the page to `Application` (`app/lms/index.ts`).
- Components (parts shared by pages: header, modals) in `app/lms/components/<Name>Component/` with the same
  `<Name>Component.ts` + `<Name>ComponentLocators.ts` split; they extend `BaseComponent` and get their root `Locator`
  (modal: `getByRole('dialog')`). The header is on every page: `app.xxxPage.header` (created in `BasePage`).
- The LMS has no HTML modals: delete/revoke buttons ask with the native `window.confirm`. Handle it with
  `ConfirmDialogComponent.answer('accept' | 'dismiss', () => button.click())` (returns the dialog text), composed into
  the page that owns the button (see `AdminCourseEditPage.deleteCourse`). It takes the `Page`, not a root `Locator`:
  a native dialog has no DOM.
- In a class, a field can't use a constructor parameter (`this.page`, `this.root`): TS2729. Fields work in subclasses
  of `BasePage` / `BaseLocator` / `BaseComponent`; in the base class itself assign in the constructor.

## API and services

- Controllers in `app/lms/controllers/` extend `BaseController` and call `this.get/post/put/patch/delete` (same
  signatures as Playwright's, `Origin` added automatically). Add to `Api` (`app/lms/controllers/index.ts`).
- Services in `app/lms/services/` (`<Name>Service`, added to `Services` in `app/lms/services/index.ts`); auth calls
  (sign-in, sign-up) retry 429 with `retryOn429` from `@utils/retryOn429`.
- Sessions: `getStorageState(user)` (`@utils/storageState`) signs in through a throwaway `request.newContext()`, saves
  the cookies to `.auth/<TEST_ENV>/<email>.json` and reuses the file while `GET /dashboard` still answers 200. The
  `storageState` fixture hands that file to both the browser `context` and the `request` fixture. Only cookies are
  saved (the LMS session is the httpOnly `dojo_session`; no localStorage).

## Specs and fixtures

- Import from `@fixtures` / `@data/*`. Fixtures: `app` (UI + `app.api` + `app.services` built on `page.request`, so
  cookies are shared with the browser both ways) or `api` + `services` (API only, own `request` context with its own
  cookies, no browser started). Don't mix `app` and `api` in one test: they are two separate sessions.
  `test.use({ userToLogin: users.student })` starts both signed in.
- API specs live in `tests/lms/api/`, tagged `@api` (project `api`, no browser), and assert on the response in the test.
  UI specs live in `tests/lms/e2e/`, tagged `@e2e`. Area tags in use: `@auth`, `@courses`, `@roles`, `@admin`; key
  happy paths also get `@smoke`. Reuse them so `--grep` (and the CI `grep` input) keeps working.
- A test that changes a student's state (enrollments, homework, progress) uses its own student: fixture `newStudent`
  (registered via API, unique email) and `test.use({ userToLogin: 'newStudent' })` to start signed in as it; it is
  deleted after the test via `adminServices` (worker-scoped admin API, cached session). Seeded `users.student` only for
  read-only checks. A user the test creates itself (e.g. through the sign-up form): push its id to `userIdsToDelete`.
- Courses: fixture `newCourse` (`tests/lms/fixtures/courses.ts`) — published course with a unique title, created and
  deleted by `adminServices` (`deleteIfExists`: a test may delete it itself; deleting a course cascades its chapters
  and enrollments). Data: `buildCourseData()` in `tests/lms/data/courses.ts`.
- Browser errors from all tabs are attached to the report (`FAIL_ON_CONSOLE_ERRORS` = `off` | `all-domains` (default) |
  `own-domain` picks which ones fail a test). Expected ones (e.g. 401 in a wrong-password test):
  `test.use({ ignoredConsoleErrors: [{ message: /status of 401/, reason }] })`; global ones in
  `tests/lms/data/consoleErrors.ts`. A rule can be limited to a source with `url`. Per test:
  `test.use({ failOnConsoleErrors: 'own-domain' })`.

## Writing a new test

1. Behaviour, status codes and request fields: `dojo.lms.lite-main/docs/documentation/lms.md`. UI text is Ukrainian:
   take it verbatim from the running app (`playwright-cli` skill) or `dojo.lms.lite-main/src/`, never translate.
2. Take the next free ID (see `AGENTS.md`); pick `tests/lms/api/<area>/` or `tests/lms/e2e/<area>/`.
3. Data the test needs (course, chapter, exercise, enrollment) is created via API in a fixture and removed after
   `use`. Admin-only data: controller method (`app/lms/controllers/`) → service method with `toBeOK`
   (`app/lms/services/`) → fixture in `tests/lms/fixtures/<area>.ts` that creates it with `adminServices` and deletes
   it in teardown (pattern: `userIdsToDelete` in `auth.ts`); add the file to `mergeTests` in `fixtures/index.ts`.
   Seed courses are read-only: never enrol, edit or submit on them.
4. Missing page or component: add it as described above and register it in `Application`.
5. Run `npm test -- -g "<ID>"` until green, then `npm run check`.
