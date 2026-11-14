---
description: Run type checking and fix TypeScript errors
---

Run TypeScript checking for the project and fix the errors you can fix safely.

## Steps

1. Run `bunx astro check` and `bunx tsc --noEmit` (if configured).
2. For each error:
   - Fix it following the `typescript-standards` skill. No `any`, no non-null assertions, no `@ts-ignore`.
   - If a fix would change public behavior or requires deleting code, stop and ask the user instead.
3. Re-run the checks until they pass or only user-decision errors remain.
4. Summarize: errors fixed, files touched, anything left for the user to decide.
