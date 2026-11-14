#!/usr/bin/env bun
/**
 * changelog.ts — Generates/updates CHANGELOG.md from conventional commits.
 *
 * Usage:
 *   bun run .opencode/skills/git-release/scripts/changelog.ts [--release vX.Y.Z] [--dry-run]
 *
 * Behavior:
 *  - Reads commits from the last annotated tag up to HEAD.
 *  - Groups them into sections according to the release-policy.md policy.
 *  - Inserts the new section at the top of CHANGELOG.md (below the header).
 *  - If CHANGELOG.md does not exist, it creates it with the standard header.
 *
 * This file is an example template for testing the git-release skill.
 */

import { execSync } from "node:child_process";
import { readFileSync, writeFileSync, existsSync } from "node:fs";
import path from "node:path";

// ---------------------------------------------------------------------------
// Configuration
// ---------------------------------------------------------------------------

const CHANGELOG_FILE = "CHANGELOG.md";
const CHANGELOG_HEADER = `# Changelog

All notable versions of this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and versioning follows [SemVer](https://semver.org/).

`;

/** Supported sections, in the order required by release-policy.md. */
const SECTIONS: Array<{ title: string; match: RegExp }> = [
  { title: "Features", match: /^feat/ },
  { title: "Bug Fixes", match: /^fix/ },
  { title: "Performance", match: /^perf/ },
  { title: "Refactor", match: /^refactor/ },
  { title: "Documentation", match: /^docs/ },
];

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface ConventionalCommit {
  hash: string;
  type: string;
  scope?: string;
  subject: string;
  breaking: boolean;
  issue?: string;
}

interface CliArgs {
  release?: string;
  dryRun: boolean;
}

// ---------------------------------------------------------------------------
// Utilities
// ---------------------------------------------------------------------------

function parseArgs(argv: string[]): CliArgs {
  const args: CliArgs = { dryRun: false };
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--dry-run") args.dryRun = true;
    else if (arg === "--release") args.release = argv[++i];
    else if (arg === "--help" || arg === "-h") {
      console.log("Usage: bun changelog.ts [--release vX.Y.Z] [--dry-run]");
      process.exit(0);
    } else {
      console.error(`Unknown argument: ${arg}`);
      process.exit(1);
    }
  }
  return args;
}

function git(command: string): string {
  return execSync(`git ${command}`, { encoding: "utf8" }).trim();
}

/** Returns the last annotated tag or null if there is none. */
function lastTag(): string | null {
  try {
    return git("describe --tags --abbrev=0 --match 'v*'") || null;
  } catch {
    return null;
  }
}

/** Gets the commits between two references in one-line format. */
function commitsSince(since: string | null): ConventionalCommit[] {
  const range = since ? `${since}..HEAD` : "HEAD";
  let raw: string;
  try {
    raw = git(`log ${range} --pretty=format:%H%x1f%s%x1e`);
  } catch (e) {
    console.error("Could not read git history:", (e as Error).message);
    process.exit(1);
  }

  return raw
    .split("\x1e")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const [hash, subject] = line.split("\x1f");
      return { hash, subject: subject ?? "", ...parseSubject(subject ?? "") };
    })
    .filter((c) => c.type !== "");
}

/**
 * Parses a subject like "feat(auth): login with OAuth".
 * Extracts type, scope, subject, breaking (via `!`) and issue (#123).
 */
function parseSubject(subject: string): Partial<ConventionalCommit> & { type: string } {
  const re = /^(?<type>[a-z]+)(?<scope>\([^)]*\))?(?<breaking>!)?:\s*(?<subject>.+?)(?<issue>\s*\(#\d+\))?$/;
  const m = re.exec(subject);
  if (!m?.groups) return { type: "" };

  const footerBreaking = /BREAKING\s+CHANGE/i.test(subject);
  return {
    type: m.groups.type,
    scope: m.groups.scope?.slice(1, -1),
    subject: m.groups.subject.trim(),
    breaking: Boolean(m.groups.breaking) || footerBreaking,
    issue: m.groups.issue?.trim().replace(/^\s*\(?\s*|\s*\)\s*$/g, ""),
  };
}

/** Current date in YYYY-MM-DD format. */
function today(): string {
  return new Date().toISOString().slice(0, 10);
}

// ---------------------------------------------------------------------------
// Changelog generation
// ---------------------------------------------------------------------------

/** Converts the list of commits into a Markdown section for the version. */
function buildSection(version: string, date: string, commits: ConventionalCommit[]): string {
  const lines: string[] = [`## [${version}] - ${date}`, ""];

  for (const { title, match } of SECTIONS) {
    const items = commits.filter((c) => match.test(c.type));
    if (items.length === 0) continue;

    lines.push(`### ${title}`);
    for (const item of items) {
      const scope = item.scope ? `**${item.scope}:** ` : "";
      const issue = item.issue ? ` (${item.issue})` : "";
      lines.push(`- ${scope}${item.subject}${issue}`);
    }
    lines.push("");
  }

  // Breaking changes warning if any.
  const breaking = commits.filter((c) => c.breaking);
  if (breaking.length > 0) {
    lines.push("### ⚠️ Breaking Changes");
    for (const c of breaking) {
      lines.push(`- ${c.subject} (${c.hash.slice(0, 7)})`);
    }
    lines.push("");
  }

  return lines.join("\n").trimEnd() + "\n";
}

/** Inserts the new section below the header of the existing CHANGELOG.md. */
function mergeIntoChangelog(newSection: string): string {
  if (!existsSync(CHANGELOG_FILE)) {
    return CHANGELOG_HEADER + "\n" + newSection;
  }

  const current = readFileSync(CHANGELOG_FILE, "utf8");
  // The header ends at the first "## [" (first release) or at the end of the intro block.
  const firstSectionIdx = current.indexOf("## [");
  if (firstSectionIdx === -1) {
    return current.trimEnd() + "\n\n" + newSection;
  }
  return current.slice(0, firstSectionIdx) + newSection + "\n" + current.slice(firstSectionIdx);
}

// ---------------------------------------------------------------------------
// Version determination
// ---------------------------------------------------------------------------

/** Calculates the next version according to the bump required by the commits. */
function nextVersion(current: string | null, commits: ConventionalCommit[]): string {
  const bump = commits.some((c) => c.breaking)
    ? "major"
    : commits.some((c) => c.type === "feat")
      ? "minor"
      : commits.some((c) => c.type === "fix" || c.type === "perf")
        ? "patch"
        : null;

  if (!bump) {
    console.error("No commits require a release (feat/fix/perf/BREAKING CHANGE). Aborting.");
    process.exit(1);
  }

  if (!current) return `v1.0.0`;

  const m = /^v?(\d+)\.(\d+)\.(\d+)/.exec(current);
  if (!m) {
    console.error(`Could not parse the current tag: ${current}`);
    process.exit(1);
  }
  const [, maj, min, patch] = m.map(Number) as unknown as number[];

  const bumped =
    bump === "major"
      ? `${maj + 1}.0.0`
      : bump === "minor"
        ? `${maj}.${min + 1}.0`
        : `${maj}.${min}.${patch + 1}`;

  return `v${bumped}`;
}

// ---------------------------------------------------------------------------
// Main
// ---------------------------------------------------------------------------

function main(): void {
  const args = parseArgs(process.argv.slice(2));
  const cwd = process.cwd();
  const changelogPath = path.join(cwd, CHANGELOG_FILE);

  const tag = lastTag();
  const commits = commitsSince(tag);

  console.log(`Last tag: ${tag ?? "(none)"}`);
  console.log(`Commits considered: ${commits.length}`);

  if (commits.length === 0) {
    console.log("No commits since the last tag. Nothing to do.");
    process.exit(0);
  }

  const version = args.release ?? nextVersion(tag, commits);
  console.log(`Calculated version: ${version}`);

  const section = buildSection(version, today(), commits);
  const output = mergeIntoChangelog(section);

  if (args.dryRun) {
    console.log("\n--- Preview (dry-run) ---\n");
    console.log(section);
    console.log("No changes written (--dry-run).");
    return;
  }

  writeFileSync(changelogPath, output, "utf8");
  console.log(`✅ ${CHANGELOG_FILE} updated with the ${version} section.`);
}

main();
