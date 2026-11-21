import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  compareJson,
  formatComparison,
} from "../src/utils/json-and-data/jsonComparator.ts";
import { formatJson } from "../src/utils/json-and-data/jsonFormatter.ts";
import { decodeJwt } from "../src/utils/crypto-and-security/jwtDebugger.ts";

describe("exact JSON numbers", () => {
  it("compares equivalent decimal and exponent representations", () => {
    assert.deepEqual(
      compareJson("[1.00,1e400,-0,1e-400]", "[1,10e399,0,10e-401]"),
      { ok: true, differences: [] },
    );
    const result = compareJson("1e400", '"1e400"');
    assert.equal(result.differences.length, 1);
  });
  it("keeps escaped text and empty containers while formatting", () => {
    const input = '{"text":"a \\" [ b","empty":[],"n":1e400}';
    const formatted = formatJson(input, 2);
    assert.equal(formatted.ok, true);
    assert.equal(formatJson(formatted.value, 0).value, input);
  });
  it("displays added nested values without losing their numeric text", () => {
    const result = compareJson("{}", '{"a":{"n":9007199254740993}}');
    assert.match(formatComparison(result.differences), /9007199254740993/);
  });
  it("returns unsafe JWT numbers as exact text and ordinary numbers as numbers", () => {
    const header = Buffer.from("{}").toString("base64url");
    const payload = Buffer.from(
      '{"large":9007199254740993,"small":2}',
    ).toString("base64url");
    assert.deepEqual(decodeJwt(`${header}.${payload}.`).payload, {
      large: "9007199254740993",
      small: 2,
    });
  });
});
