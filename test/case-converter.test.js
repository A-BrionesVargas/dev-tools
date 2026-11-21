import { it } from "node:test";
import assert from "node:assert/strict";
import { convertCase } from "../src/utils/text-and-characters/caseConverter.ts";
it("converts Spanish text to upper and lower case", () => {
  assert.equal(convertCase("¡Hola, señor!", "upper"), "¡HOLA, SEÑOR!");
  assert.equal(convertCase("ÁRBOL", "lower"), "árbol");
});
it("converts titles and sentences while preserving punctuation", () => {
  assert.equal(convertCase("HOLA, MUNDO", "title"), "Hola, Mundo");
  assert.equal(
    convertCase("hola. MUNDO! adiós", "sentence"),
    "Hola. Mundo! Adiós",
  );
  assert.equal(
    convertCase("¡HOLA! ¿CÓMO ESTÁS?", "sentence"),
    "¡Hola! ¿Cómo estás?",
  );
  assert.equal(convertCase("", "title"), "");
});
