import { it } from "node:test";
import assert from "node:assert/strict";
import { convertColor } from "../src/utils/color-and-css/colorConverter.ts";
it("converts HEX, RGB and HSL", () => {
  const red = {
    hex: "#ff0000",
    rgb: "rgb(255, 0, 0)",
    hsl: "hsl(0, 100%, 50%)",
  };
  for (const input of [
    "#f00",
    "#FF0000",
    "rgb(255, 0, 0)",
    "hsl(360, 100%, 50%)",
  ])
    assert.deepEqual(convertColor(input), red);
  assert.deepEqual(convertColor("#808080"), {
    hex: "#808080",
    rgb: "rgb(128, 128, 128)",
    hsl: "hsl(0, 0%, 50.2%)",
  });
  assert.equal(convertColor("hsl(120, 100%, 50%)").hex, "#00ff00");
});
it("rejects malformed and out-of-range input", () => {
  for (const value of [
    "",
    "#1234",
    "rgb(256, 0, 0)",
    "hsl(0, 101%, 50%)",
    "red",
  ])
    assert.throws(() => convertColor(value));
});
