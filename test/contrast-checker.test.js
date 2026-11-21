import { it } from "node:test";
import assert from "node:assert/strict";
import {
  contrastRatio,
  contrastCompliance,
} from "../src/utils/color-and-css/contrastChecker.ts";

it("calculates symmetric WCAG contrast ratios", () => {
  assert.equal(contrastRatio("#000", "#fff"), 21);
  assert.equal(contrastRatio("#fff", "#fff"), 1);
  assert.equal(contrastRatio("#fff", "#000"), 21);
  assert.ok(Math.abs(contrastRatio("#777", "#fff") - 4.478) < 0.001);
  assert.equal(contrastRatio("rgb(0, 0, 0)", "hsl(0, 0%, 100%)"), 21);
});
it("rejects invalid and transparent colors", () => {
  for (const color of [
    "",
    "#1234",
    "#00000080",
    "rgba(0, 0, 0, .5)",
    "rgb(256, 0, 0)",
  ])
    assert.throws(() => contrastRatio(color, "#fff"));
});
it("uses unrounded ratios at each WCAG threshold", () => {
  assert.deepEqual(contrastCompliance(2.999), {
    normalAA: false,
    normalAAA: false,
    largeAA: false,
    largeAAA: false,
  });
  assert.deepEqual(contrastCompliance(3), {
    normalAA: false,
    normalAAA: false,
    largeAA: true,
    largeAAA: false,
  });
  assert.equal(contrastCompliance(4.499).normalAA, false);
  assert.equal(contrastCompliance(4.5).largeAAA, true);
  assert.equal(contrastCompliance(7).normalAAA, true);
});
