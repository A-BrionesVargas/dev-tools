import { it } from "node:test";
import assert from "node:assert/strict";
import { generateSlug } from "../src/utils/url-and-web/slugGenerator.ts";
it("normalizes accents, case, punctuation and repeated separators", () => {
  assert.equal(
    generateSlug("  ¡Hola, Señor! Café & té 2026 "),
    "hola-senor-cafe-te-2026",
  );
});
it("handles empty or unsupported characters", () => {
  assert.equal(generateSlug("   !!! "), "");
  assert.equal(generateSlug(""), "");
});
