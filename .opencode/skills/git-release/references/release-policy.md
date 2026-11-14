# Release Policy

This document defines the rules that the `git-release` skill must follow when preparing
versions, release notes, and changelogs. Any agent or human running the release
process must consult this reference before taking action.

## 1. Semantic versioning (SemVer)

Format: `MAJOR.MINOR.PATCH` (with optional suffix `-pre.{N}` for pre-releases).

| Segment  | When to increment                                        | Example |
|----------|----------------------------------------------------------|---------|
| `MAJOR`  | Breaking changes (incompatible API changes)              | `2.0.0` |
| `MINOR`  | New backwards-compatible functionality                   | `1.3.0` |
| `PATCH`  | Backwards-compatible bug fixes                           | `1.3.1` |

Additional rules:

- Pre-releases use the format `X.Y.Z-alpha.{N}`, `X.Y.Z-beta.{N}` or `X.Y.Z-rc.{N}`.
- If changes are mixed (feat + fix), the highest segment wins.
- `0.x.y` is considered an unstable version: breaking changes may bump `MINOR`.

## 2. Conventional commits

Versions are derived exclusively from the commit history, following the
Conventional Commits specification:

```
<type>(<optional scope>): <description>

[optional body]

[optional footer, e.g.: BREAKING CHANGE: ...]
```

Type → bump mapping:

| Type       | Bump  | Appears in changelog?            |
|------------|-------|----------------------------------|
| `feat`     | MINOR | Yes, *Features* section          |
| `fix`      | PATCH | Yes, *Bug Fixes* section         |
| `perf`     | PATCH | Yes, *Performance* section       |
| `refactor` | —     | Yes, *Refactor* section          |
| `docs`     | —     | Yes, *Documentation* section     |
| `test`     | —     | No                               |
| `build`    | —     | No                               |
| `ci`       | —     | No                               |
| `chore`    | —     | No                               |

A commit with footer `BREAKING CHANGE: <reason>` or with `!` after the type
(`feat!:`) implies MAJOR.

## 3. Release flow

1. **Pre-checks**
   - Be on the release base branch (`main` by default).
   - Clean working tree (`git status` with no pending changes).
   - Be in sync with the remote (`git pull --ff-only`).
   - Run tests / local CI before proceeding.
2. **Version calculation**
   - Analyze commits from the last (annotated) tag up to `HEAD`.
   - Determine the bump according to section 2.
3. **Artifact updates**
   - Regenerate `CHANGELOG.md` with `scripts/changelog.ts`.
   - Bump the version in `package.json` (or the corresponding manifest).
4. **Commit and tag**
   - A single commit: `chore(release): vX.Y.Z`.
   - Annotated tag: `git tag -a vX.Y.Z -m "vX.Y.Z"`.
5. **Publishing**
   - `git push origin main --follow-tags`.
   - Create the GitHub Release with the notes generated for that version.

## 4. CHANGELOG format

The changelog follows *Keep a Changelog* and the header must contain only these
sections, in this order:

```markdown
## [X.Y.Z] - YYYY-MM-DD
### Features
### Bug Fixes
### Performance
### Refactor
### Documentation
```

Rules:

- Never edit generated entries by hand; fix the commit and regenerate.
- Entries are written in present/imperative tense, with no trailing period.
- Each entry links the PR or issue when one exists: `(#123)`.
- Sections with no entries for that version are omitted.
- The `### Unreleased` section only exists while there is no tag.

## 5. GitHub Release notes

- Title: `vX.Y.Z`.
- Body: the changelog section corresponding to the version, plus a comparison
  link `Full Changelog: <prev>...<vX.Y.Z>`.
- If it is a pre-release, mark it as such on GitHub.

## 6. Special cases

- **No relevant commits since the last tag**: abort the release.
- **Tag already exists**: abort; published tags are never rewritten.
- **Hotfix**: may be released from a `hotfix/*` branch to `main` and, if
  applicable, cherry-picked to the active maintenance branch.

## 7. Prohibitions

- Do not force pushes to protected branches or rewrite existing tags.
- Do not edit the changelog of already published versions.
- Do not publish releases if tests fail.
- Do not mix release changes with feature changes in the same commit.
