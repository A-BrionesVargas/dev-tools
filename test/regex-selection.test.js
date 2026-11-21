import { it } from "node:test";
import assert from "node:assert/strict";
import { regexFromSelection } from "../src/utils/text-and-characters/regexTester.ts";

it("escapes exact selections including metacharacters and line breaks", () => {
  for (const input of [
    "192.168.1.10",
    "a[b] (c)+ / \\",
    "a\nb",
    "😀",
    "x\u2028y",
  ]) {
    const expression = new RegExp(regexFromSelection(input, "exact"), "u");
    assert.equal(expression.exec(input)?.[0], input);
  }
  assert.equal(
    new RegExp(regexFromSelection("a.b", "exact")).test("axb"),
    false,
  );
});
it("generates similar dates, IP addresses and digit runs", () => {
  assert.equal(
    regexFromSelection("2026-11-21", "similar"),
    "\\d{4}-\\d{2}-\\d{2}",
  );
  assert.match(
    "10.0.0.55",
    new RegExp(regexFromSelection("192.168.1.10", "similar")),
  );
  assert.match("item-42", new RegExp(regexFromSelection("item-12", "similar")));
  assert.equal(regexFromSelection("hello", "similar"), "hello");
});
