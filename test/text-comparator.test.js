import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  compareText,
  formatTextDiff,
} from "../src/utils/text-and-characters/textComparator.ts";

describe("compareText", () => {
  it("identifies unchanged, removed and added lines", () => {
    assert.deepEqual(compareText("uno\ndos\nfin", "uno\ntres\nfin"), [
      { kind: "unchanged", text: "uno\n" },
      { kind: "removed", text: "dos\n" },
      { kind: "added", text: "tres\n" },
      { kind: "unchanged", text: "fin" },
    ]);
  });
  it("handles empty inputs, whitespace and final line endings", () => {
    assert.deepEqual(compareText("", ""), []);
    assert.deepEqual(compareText("", " \n"), [{ kind: "added", text: " \n" }]);
    assert.deepEqual(
      compareText("x\n", "x").map((line) => line.kind),
      ["removed", "added"],
    );
    assert.equal(formatTextDiff(compareText("x\r\n", "x\n")), "− x\n+ x");
    assert.equal(formatTextDiff(compareText("uno\n", "uno\n")), "  uno");
  });
  it("preserves repeated lines and rejects comparisons over the work limit", () => {
    const before = "a\na\nb\n";
    const after = "a\nb\na\n";
    const diff = compareText(before, after);
    assert.equal(
      diff
        .filter((line) => line.kind !== "added")
        .map((line) => line.text)
        .join(""),
      before,
    );
    assert.equal(
      diff
        .filter((line) => line.kind !== "removed")
        .map((line) => line.text)
        .join(""),
      after,
    );
    assert.throws(
      () => compareText("a\n".repeat(1000), "b\n".repeat(1000)),
      /demasiadas líneas/,
    );
    assert.equal(
      compareText(before.repeat(1000), before.repeat(1000)).length,
      3000,
    );
  });
});
