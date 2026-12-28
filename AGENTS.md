# pw_lms_qa_dojo

Playwright tests for two applications, each with its own code, tests and rules:

| Suite    | Code            | Tests             | Rules (read before working on the suite) |
| -------- | --------------- | ----------------- | ---------------------------------------- |
| LMS      | `app/lms/`      | `tests/lms/`      | `.claude/rules/lms.md`                   |
| Petstore | `app/petstore/` | `tests/petstore/` | `.claude/rules/petstore.md`              |

Shared code: `utils/` (`@utils/*`: `step`, `retryOn429`, `storageState`), `config/` (`@config/*`, LMS env).
CI: `.github/workflows/playwright.yml` runs `npm run check` and the LMS suite on every push (Petstore is not in CI).

## Common rules

- Layers: thin API controllers (one method per endpoint, return `APIResponse`, no `expect`, no `@step()`) →
  services (setup that must succeed: call controllers, `expect(...).toBeOK()`, return data; never the behaviour under
  test) → fixtures → specs. Page objects and controllers hold no assertions; `expect` lives in specs.
- Specs: import `test` / `expect` from the suite's fixtures, one `test.step` per step, tags in details
  (`{ tag: ['@e2e', '@auth'] }`). No loops or `if` inside a test body; data-driven tests keep the cases in the suite's
  `data/`, each with its own ID, and loop outside: ``for (const testCase of cases) test(`[${testCase.id}] … ${testCase.name}`, …)``.
- Test titles start with a unique ID: `[E2E-0001]` (LMS UI), `[API-0001]` (LMS API), `[PET-0001]` (Petstore); next free
  number via `grep -rnoE "(E2E|API|PET)-[0-9]{4}" tests specs`. Run one test: `npm test -- -g "E2E-0001"`
  (LMS), `npm run test:petstore -- -g "PET-0001"` (Petstore).
- Each test creates its own data and cleans it up through a fixture; assert only on your own records.
- `npm run check` (types, ESLint, Prettier) must pass; ESLint enforces the spec rules. Never edit generated files
  (`app/petstore/schemas/openapi.d.ts`).
