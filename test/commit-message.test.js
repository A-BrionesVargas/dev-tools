import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";

const cli = "node_modules/@commitlint/cli/cli.js";

for (const [message, valid] of [
  ["feat: add a tool", true],
  ["fix(ui): correct the layout", true],
  ["Merge branch 'feature/example'", true],
  ["Merge pull request #12 from example/feature", true],
  ["add a tool", false],
]) {
  test(`commit message: ${message}`, () => {
    const result = spawnSync(process.execPath, [cli], {
      input: message,
      encoding: "utf8",
    });
    assert.equal(result.status, valid ? 0 : 1, result.stderr || result.stdout);
  });
}
