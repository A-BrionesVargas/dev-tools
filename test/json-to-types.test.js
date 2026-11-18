import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { jsonToTypes } from "../src/utils/json-and-data/jsonToTypes.ts";

describe("jsonToTypes", () => {
  it("infers nested arrays, optional fields and unions in TypeScript", () => {
    const result = jsonToTypes(
      '[{"id":1,"nested":{"ok":true}},{"id":null}]',
      "typescript",
    );
    assert.equal(result.ok, true);
    assert.match(result.value, /"id": number \| null/);
    assert.match(result.value, /"nested"\?:/);
    assert.match(result.value, /"ok": boolean/);
  });
  it("generates Python TypedDicts with arbitrary keys and optional fields", () => {
    const result = jsonToTypes('[{"a-b":{"x":1}},{"other":true}]', "python");
    assert.equal(result.ok, true);
    assert.match(result.value, /"a-b": NotRequired\[Object2\]/);
    assert.match(result.value, /"other": NotRequired\[bool\]/);
    assert.ok(
      result.value.indexOf("Object2 = TypedDict") <
        result.value.indexOf("Object1 = TypedDict"),
    );
  });
  it("handles primitives, empty arrays and invalid JSON", () => {
    assert.deepEqual(jsonToTypes("null", "typescript"), {
      ok: true,
      value: "export type Root = null;",
    });
    assert.match(jsonToTypes("[]", "python").value, /list\[Any\]/);
    assert.equal(jsonToTypes('{"a":}', "typescript").ok, false);
  });
});
