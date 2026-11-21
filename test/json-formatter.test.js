import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { formatJson } from "../src/utils/json-and-data/jsonFormatter.ts";

describe("formatJson", () => {
  it("formats valid JSON", () => {
    assert.deepEqual(formatJson('{"a":[1,true]}', 2), {
      ok: true,
      value: '{\n  "a": [\n    1,\n    true\n  ]\n}',
    });
  });

  it("minifies valid JSON", () => {
    assert.deepEqual(formatJson(' { "a": 1 } ', 0), {
      ok: true,
      value: '{"a":1}',
    });
  });

  it("accepts JSON primitives", () => {
    assert.deepEqual(formatJson("null", 2), { ok: true, value: "null" });
  });

  it("rejects empty and invalid input", () => {
    assert.equal(formatJson("", 2).ok, false);
    assert.equal(formatJson('{"a":}', 2).ok, false);
  });
});
