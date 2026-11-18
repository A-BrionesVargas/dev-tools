import { it } from "node:test";
import assert from "node:assert/strict";
import { encodeBase64, decodeBase64 } from "../src/utils/url-and-web/base64.ts";
it("encodes and decodes UTF-8 text", () => {
  const text = "Hola, \u00f1and\u00fa \ud83c\udf0d";
  assert.equal(encodeBase64(text), "SG9sYSwgw7FhbmTDuiDwn4yN");
  assert.equal(decodeBase64(encodeBase64(text)), text);
  assert.equal(encodeBase64(""), "");
});
it("rejects malformed Base64 and invalid UTF-8", () => {
  for (const input of ["%%", "abc", "a===", "/w=="])
    assert.throws(() => decodeBase64(input));
});
