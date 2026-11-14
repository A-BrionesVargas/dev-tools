# Testing guide

## Stack

| Layer  | Tool      | Location                  | Command          |
|--------|-----------|---------------------------|------------------|
| Unit   | Vitest    | `src/**/*.test.ts`        | `bun run test`   |
| E2E    | Playwright| `e2e/*.spec.ts`           | `bun run test:e2e` |

## Unit tests (Vitest)

- Colocated with the source: `src/utils/json.ts` → `src/utils/json.test.ts`.
- Test pure functions from `src/utils` only. Do not unit test `.astro` files or DOM wiring.
- Cover: happy path, empty input, invalid input, boundary values.
- Style: `describe` + `it`, `it.each` for table cases, no `describe` nesting deeper than 2.

```ts
import { describe, it, expect } from "vitest";
import { formatJson } from "./json";

describe("formatJson", () => {
  it.each([
    ['{"a":1}', '{\n  "a": 1\n}'],
    ["[]", "[]"],
    ["", "''"], // invalid input error case
  ])("formats %j", (input, expected) => {
    expect(formatJson(input)).toBe(expected);
  });
});
```

## E2E tests (Playwright)

- One spec per tool page, named after the URL slug: `e2e/json-formatter.spec.ts`.
- Use `data-testid` attributes for selectors — never rely on CSS classes or text that changes.
- Assert on user-visible outcomes (output value, error message shown).

```ts
import { test, expect } from "@playwright/test";

test("formats valid JSON", async ({ page }) => {
  await page.goto("/tools/json-formatter");
  await page.getByTestId("json-input").fill('{"a":1}');
  await page.getByRole("button", { name: "Format" }).click();
  await expect(page.getByTestId("json-output")).toContainText('"a": 1');
});
```

## Rules

- A PR that adds/changes tool logic without tests is incomplete.
- Run both suites before requesting review; all must pass.
- Keep tests fast: no arbitrary waits (`waitForTimeout`), use Playwright auto-waiting.
- E2E suite runs against the production build (`astro build && astro preview`).
