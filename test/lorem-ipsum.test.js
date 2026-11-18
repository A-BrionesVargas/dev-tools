import { it } from "node:test";
import assert from "node:assert/strict";
import { generateLoremIpsum } from "../src/utils/text-and-characters/loremIpsum.ts";
it("generates the requested number of paragraphs", () => {
  assert.equal(generateLoremIpsum(3).split("\n\n").length, 3);
  assert.match(generateLoremIpsum(1), /^Lorem ipsum/);
});
it("rejects invalid paragraph counts", () => {
  for (const count of [0, 101, 1.5, NaN])
    assert.throws(() => generateLoremIpsum(count), RangeError);
});
