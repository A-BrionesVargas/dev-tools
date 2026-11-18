import { it } from "node:test";
import assert from "node:assert/strict";
import { generateGradient } from "../src/utils/color-and-css/gradientGenerator.ts";
it("generates a CSS linear gradient", () => {
  assert.equal(
    generateGradient("#AABBCC", "#001122", 90),
    "linear-gradient(90deg, #aabbcc, #001122)",
  );
});
it("rejects invalid colors and angles", () => {
  for (const args of [
    ["red", "#ffffff", 0],
    ["#ffffff", "#000000", -1],
    ["#ffffff", "#000000", NaN],
    ["#ffffff", "#000000", 361],
  ])
    assert.throws(() => generateGradient(...args));
});
