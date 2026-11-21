import { it } from "node:test";
import assert from "node:assert/strict";
import { findMatches } from "../src/utils/text-and-characters/regexTester.ts";
it("finds matches, positions and numbered and named groups", () => {
  const result = findMatches("(?<word>a)(b)?", "g", "ab a");
  assert.deepEqual(
    result.matches.map(({ start, end, groups, namedGroups }) => ({
      start,
      end,
      groups,
      namedGroups,
    })),
    [
      { start: 0, end: 2, groups: ["a", "b"], namedGroups: { word: "a" } },
      {
        start: 3,
        end: 4,
        groups: ["a", undefined],
        namedGroups: { word: "a" },
      },
    ],
  );
});
it("handles invalid patterns, flags and no matches", () => {
  assert.throws(() => findMatches("[", "g", "test"), SyntaxError);
  assert.throws(() => findMatches("a", "gg", "a"), SyntaxError);
  assert.deepEqual(findMatches("z", "g", "abc").matches, []);
});
it("respects global and sticky behavior and advances empty Unicode matches", () => {
  assert.equal(findMatches("a", "", "aa").matches.length, 1);
  assert.equal(findMatches("a", "y", "ba").matches.length, 0);
  assert.deepEqual(
    findMatches("(?:)", "gu", "😀").matches.map((m) => m.start),
    [0, 2],
  );
  assert.equal(findMatches("a", "g", "aaaa", 2).limited, true);
});
