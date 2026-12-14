---
paths:
  - "app/petstore/**"
  - "tests/petstore/**"
  - "playwright.petstore.config.ts"
---

# Petstore suite (public API, https://petstore3.swagger.io/api/v3)

- Code in `app/petstore/` (`controllers/` → `PetstoreApi`, `services/` → `PetstoreServices`, `schemas/`), tests in
  `tests/petstore/` (`fixtures/`, `data/`, `api/`); imports via `@petstore/*`. Own config:
  `playwright.petstore.config.ts`, run with `npm run test:petstore` (no LMS needed).
- Controllers wrap the `request` fixture directly (no `BaseController`, no `Origin`). `baseURL` ends with
  `/api/v3/`, so endpoint paths are relative without a leading slash: `pet/${petId}`, not `/pet/${petId}` (that would
  drop `/api/v3`). Path names for `responseSchema` come from `paths` in `openapi.json`.
- Contract: `app/petstore/schemas/openapi.json` (OpenAPI 3.0 snapshot, refresh with `npm run petstore:spec`).
  Check bodies with `expect` from `@petstore/fixtures` (it adds the matcher):
  `expect(body).toMatchSchema(responseSchema('get', '/pet/{petId}', 200))`;
  `componentSchema('Pet')` for a model without an operation. Types (`Pet`, `paths`) are generated into
  `openapi.d.ts` by `openapi-typescript` (part of `petstore:spec`); never write them by hand.
- Test IDs `[PET-0001] …`, tags `@api` + area (`@pet`, `@store`, `@user`).
- New endpoint: method in the area's controller (`PetController`, or a new `<Area>Controller` added to `PetstoreApi`),
  check its body with `responseSchema(...)` in the spec. New resource type: `build<Name>Data()` in `tests/petstore/data/`
  and a fixture like `newPetData` that deletes it after `use`.
- Data is shared with the whole internet: use `newPetData` (unique id, deleted after the test), assert only on own
  records, never on whole lists.
