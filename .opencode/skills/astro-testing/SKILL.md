---
name: Astro Testing
description: How to test this project (Vitest for utils, Playwright for E2E) and where tests live
---

## Workflow

1. Read `references/testing.md` before writing or running tests.
2. Tool logic must be in `src/utils` so it is unit-testable without a DOM.
3. Run tests with `bun run test` (unit) and `bun run test:e2e` (E2E).

## Key rules (summary)

- Unit tests: Vitest + `*.test.ts` colocated next to the source (`src/utils/json.test.ts`).
- E2E tests: Playwright in `e2e/`, one file per tool page (`e2e/json-formatter.spec.ts`).
- Test behavior, not implementation. Pure functions get table-style tests with edge cases.
- Every new tool page ships with at least one E2E test covering the happy path.
