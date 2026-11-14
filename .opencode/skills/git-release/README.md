# git-release skill

This skill automates release preparation: changelog generation, version bumping,
and GitHub Release notes.

## Files

- `references/release-policy.md` — rules the skill must follow (SemVer, conventional
  commits, release flow, prohibitions).
- `scripts/changelog.ts` — generates/updates `CHANGELOG.md` from conventional commits.

## How to use `changelog.ts`

### Basic usage

```bash
# From the root of your project (where .git lives and CHANGELOG.md will be created)
bun run .opencode/skills/git-release/scripts/changelog.ts
```

This:
1. Reads commits from the last `v*` tag up to `HEAD`.
2. Calculates the next version automatically (`feat` → MINOR, `fix`/`perf` → PATCH,
   breaking → MAJOR).
3. Inserts the new section into `CHANGELOG.md`.

### Options

```bash
# Preview the result without writing anything (recommended before a real run)
bun run .opencode/skills/git-release/scripts/changelog.ts --dry-run

# Force a specific version instead of calculating it
bun run .opencode/skills/git-release/scripts/changelog.ts --release v2.1.0

# Combined
bun run .opencode/skills/git-release/scripts/changelog.ts --release v2.1.0 --dry-run

# Help
bun run .opencode/skills/git-release/scripts/changelog.ts --help
```

### Full release flow example

```bash
# 1. Make sure you are on main, in sync, and with conventional commits
git checkout main
git pull --ff-only

# 2. Preview the changelog
bun run .opencode/skills/git-release/scripts/changelog.ts --dry-run

# 3. Generate the final changelog
bun run .opencode/skills/git-release/scripts/changelog.ts

# 4. Bump the version in package.json (manually or with your preferred tool)
npm version minor   # or edit package.json by hand

# 5. Commit and tag
git add CHANGELOG.md package.json
git commit -m "chore(release): v1.3.0"
git tag -a v1.3.0 -m "v1.3.0"

# 6. Publish
git push origin main --follow-tags
```

### Which commits generate entries

The script only takes conventional commits into account:

```bash
feat(auth): add login with OAuth        # → Features section (MINOR bump)
fix(api): handle null token error       # → Bug Fixes section (PATCH bump)
perf(db): cache query results (#42)     # → Performance section (PATCH bump)
feat!: remove deprecated endpoints      # → Breaking Changes (MAJOR bump)
docs: update README                     # → Documentation section (no bump)
chore: cleanup                          # → ignored
```

If there is no `feat`/`fix`/`perf`/breaking commit since the last tag, the script
aborts with an error.
