import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { decodeJwt } from "../src/utils/crypto-and-security/jwtDebugger.ts";
import { compareJson } from "../src/utils/json-and-data/jsonComparator.ts";
import { formatJson } from "../src/utils/json-and-data/jsonFormatter.ts";
import { jsonToTypes } from "../src/utils/json-and-data/jsonToTypes.ts";

describe("JSON data integrity", () => {
  it("preserves large integers when minifying", () => {
    const result = formatJson('{ "id": 9007199254740993 }', 0);
    assert.equal(result.ok, true);
    assert.equal(result.value, '{"id":9007199254740993}');
  });

  it("does not replace a valid overflowing number with null when formatting", () => {
    const result = formatJson('{"amount":1e400}', 2);
    assert.equal(result.ok, true);
    assert.match(result.value, /"amount":\s*1e\+?400/i);
  });

  it("distinguishes different numbers that overflow to Infinity", () => {
    const result = compareJson('{"amount":1e400}', '{"amount":2e400}');
    assert.equal(result.ok, true);
    assert.equal(result.differences.length, 1);
    assert.equal(result.differences[0].path, '$["amount"]');
  });

  it("distinguishes a nonzero number from zero when it underflows", () => {
    const result = compareJson('{"amount":1e-400}', '{"amount":0}');
    assert.equal(result.ok, true);
    assert.equal(result.differences.length, 1);
  });

  it("generates types for a valid deeply nested JSON array", () => {
    const depth = 5000;
    const input = "[".repeat(depth) + "0" + "]".repeat(depth);
    const result = jsonToTypes(input, "typescript");
    assert.equal(result.ok, true, result.error);
    assert.ok(result.value.startsWith("export type Root = Array<"));
  });
});

describe("JWT data integrity", () => {
  it("preserves a large integer claim when decoding", () => {
    const header = Buffer.from('{"alg":"none"}').toString("base64url");
    const payload = Buffer.from('{"sub":9007199254740993}').toString(
      "base64url",
    );
    const result = decodeJwt(`${header}.${payload}.`);
    assert.equal(BigInt(result.payload.sub), 9007199254740993n);
  });
});
