---
description: Run formatters and linters, fixing trivial issues automatically
---

Run formatters and linters on the project and fix trivial issues.

## Steps

1. Detect the tooling in the project (Prettier/ESLint, or Biome) from `package.json`.
2. Run the formatter (`prettier --write .` or equivalent) and the linter with `--fix`.
3. For remaining warnings/errors:
   - Fix trivial ones directly (unused imports, wrong order, missing types).
   - List non-trivial ones for the user instead of guessing.
4. Run `bunx astro check` afterwards to confirm nothing broke.
5. Report what was auto-fixed, what you fixed manually, and what needs the user's decision.
