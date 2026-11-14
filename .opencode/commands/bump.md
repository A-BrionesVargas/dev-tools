---
description: Run the release flow (changelog, version bump, tag) using the git-release skill
---

Run the release flow for this project.

## Steps

1. Load the `git-release` skill and follow its workflow and `references/release-policy.md` exactly.
2. Verify preconditions: on the release base branch, clean tree, in sync with remote, tests/CI green. Abort otherwise.
3. Summarize commits since the last annotated tag and propose the SemVer bump; wait for user approval.
4. After approval: regenerate the changelog with `scripts/changelog.ts`, bump the version in `package.json`, commit `chore(release): vX.Y.Z`, create the annotated tag, and push with `--follow-tags`.
5. If a GitHub CLI is available, create the GitHub Release with the notes from the changelog section.
