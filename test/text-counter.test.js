import { it } from "node:test";
import assert from "node:assert/strict";
import { countText } from "../src/utils/text-and-characters/textCounter.ts";
it("counts Unicode characters, whitespace, words and lines", () => {
  assert.deepEqual(countText("Hola 😀\r\nmundo"), {
    characters: 13,
    charactersWithoutSpaces: 10,
    words: 3,
    lines: 2,
  });
});
it("handles empty text and whitespace", () => {
  assert.deepEqual(countText(""), {
    characters: 0,
    charactersWithoutSpaces: 0,
    words: 0,
    lines: 0,
  });
  assert.equal(countText("  \n ").words, 0);
});
