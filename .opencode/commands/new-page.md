---
description: Create a new tool page for the site
---

Create a new tool page named $ARGUMENTS (the tool name, e.g. "json formatter").

## Steps

1. Load the `astro-conventions` skill and follow `references/structure.md`.
2. Convert the name to a kebab-case slug and create:
   - `src/pages/tools/<slug>.astro` using `BaseLayout` with `title` and `description`.
   - `src/scripts/tools/<slug>.ts` for the DOM wiring (strict null checks).
   - `src/utils/<slug>.ts` for the pure tool logic (unit-testable, typed, Result-style errors).
3. Add the tool to the home page (`src/pages/index.astro`) tool list using the existing card component/pattern.
4. Load the `typescript-standards` skill and apply its rules to all new TS files.
5. Ask the user what the tool does (inputs, outputs, options) before implementing, unless it is clear from $ARGUMENTS.
6. Load the `astro-testing` skill and create the unit test file plus a minimal E2E spec covering the happy path.
7. Run `bun run test` and `astro check` to verify everything passes.
