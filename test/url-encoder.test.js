import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { encodeUrl, decodeUrl } from "../src/utils/url-and-web/urlEncoder.ts";

describe("URL encoding", () => {
  it("encodes reserved characters and Unicode and decodes them", () => {
    const value = "hola mundo/�qu�? & caf�";
    assert.equal(
      encodeUrl(value),
      "hola%20mundo%2F%C2%BFqu%C3%A9%3F%20%26%20caf%C3%A9",
    );
    assert.equal(decodeUrl(encodeUrl(value)), value);
  });
  it("rejects malformed percent escapes", () => {
    assert.throws(() => decodeUrl("%E0%A4%A"), URIError);
  });
});
