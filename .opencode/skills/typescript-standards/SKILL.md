---
name: TypeScript Standards
description: TypeScript style rules for this project (strictness, typing patterns, forbidden practices)
---

## Workflow

1. Read `references/ts-rules.md` before writing or reviewing TypeScript.
2. Apply `strict` conventions: no `any`, no non-null assertions unless justified in a comment.

## Key rules (summary)

- `strict: true` in `tsconfig.json` is mandatory.
- No `any`, no `as any`, no `@ts-ignore`. Use `unknown` and narrow instead.
- Prefer `type` aliases over `interface` for unions and utilities; either is fine for object shapes but stay consistent per file.
- All exported functions declare explicit return types.
- Prefer `const`, arrow functions, and named exports.
- DOM queries use generic `querySelector<T>()` and must handle `null`.
