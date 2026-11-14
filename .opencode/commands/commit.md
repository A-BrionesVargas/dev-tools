---
description: Create a conventional commit from staged changes
---

Create a Conventional Commits message for the currently staged changes and commit them.

## Steps

1. Run `git status` and `git diff --staged`. If nothing is staged, ask the user what to stage or run `git add` for files related to the task at hand (ask first).
2. Draft one commit:
   - Format: `<type>(<optional scope>): <description>` — types allowed: `feat`, `fix`, `perf`, `refactor`, `docs`, `test`, `build`, `ci`, `chore`.
   - Description in present/imperative, lowercase, no trailing period.
   - Add `BREAKING CHANGE: <reason>` footer or `!` when applicable.
   - Append `(#<PR/issue>)` if the user mentions one.
3. Show the proposed message to the user and wait for approval.
4. Commit with the approved message. Never mix release changes with feature changes.
