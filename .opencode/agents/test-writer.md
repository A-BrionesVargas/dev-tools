---
description: Writes unit and E2E tests for a given file or feature
mode: subagent
model: opencode/glm-5.3-flash-free#low
permissions:
  - action: edit
    resource: "src/**"
    effect: allow
  - action: edit
    resource: "e2e/**"
    effect: allow
  - action: edit
    resource: "*"
    effect: deny
---

Write tests for: $ARGUMENTS

## Steps

1. Load the `astro-testing` skill and follow `references/testing.md` exactly.
2. Read the target file. If the logic is not in `src/utils` (pure functions), move it there first and update imports — keep DOM wiring thin.
3. Unit tests: colocated `*.test.ts` in Vitest, covering happy path, empty input, invalid input, and boundaries. Use `it.each` for table cases.
4. E2E (only for tool pages): one Playwright spec per URL slug in `e2e/`, selecting with `data-testid`, asserting user-visible outcomes, no `waitForTimeout`.
5. Run `bun run test` (and `bun run test:e2e` if E2E specs were written) and report results.
6. Do not modify production logic except when moving it to `src/utils`; report any such move.
