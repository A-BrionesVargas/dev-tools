import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { convertColor } from "../src/utils/color-and-css/colorConverter.ts";
import { generatePassword } from "../src/utils/crypto-and-security/passwordGenerator.ts";
import { decodeJwt } from "../src/utils/crypto-and-security/jwtDebugger.ts";
import { compareJson } from "../src/utils/json-and-data/jsonComparator.ts";
import { csvToJson } from "../src/utils/json-and-data/csvToJson.ts";
import { jsonToTypes } from "../src/utils/json-and-data/jsonToTypes.ts";
import { decodeBase64 } from "../src/utils/url-and-web/base64.ts";

describe("numeric boundaries", () => {
  it("distinguishes JSON integers beyond JavaScript's safe integer range", () => {
    const result = compareJson(
      '{"id":9007199254740992}',
      '{"id":9007199254740993}',
    );
    assert.equal(result.ok, true);
    assert.equal(result.differences.length, 1);
    assert.equal(result.differences[0].path, '$["id"]');
  });

  it("rejects an HSL hue too large to represent as a finite number", () => {
    assert.throws(() => convertColor(`hsl(${"9".repeat(400)}, 100%, 50%)`));
  });
});

describe("malformed and boundary inputs", () => {
  it("rejects invalid UTF-8 in Base64 and JWT JSON sections", () => {
    for (const value of ["wA==", "7aCA", "8J+M"])
      assert.throws(() => decodeBase64(value));
    assert.throws(() => decodeJwt("e30._w."));
  });

  it("preserves carriage returns, delimiters and empty final fields in CSV", () => {
    const result = csvToJson(
      'name,note,tail\r\nAna,"one\r\ntwo,three",\r\n',
      ",",
    );
    assert.equal(result.ok, true);
    assert.deepEqual(JSON.parse(result.value), [
      { name: "Ana", note: "one\r\ntwo,three", tail: "" },
    ]);
  });

  it("rejects rows with too many fields and unsupported separators", () => {
    assert.equal(csvToJson("a,b\n1,2,3", ",").ok, false);
    assert.equal(csvToJson("a|b\n1|2", "|").ok, false);
  });

  it("handles minimum and maximum password lengths and rejects non-integers", () => {
    const options = {
      length: 1,
      lowercase: true,
      uppercase: false,
      numbers: false,
      symbols: false,
    };
    assert.match(generatePassword(options), /^[a-z]$/);
    assert.match(generatePassword({ ...options, length: 256 }), /^[a-z]{256}$/);
    for (const length of [0, 1.5, NaN, Infinity])
      assert.throws(() => generatePassword({ ...options, length }), RangeError);
  });

  it("merges object shapes across primitive members of a heterogeneous array", () => {
    const result = jsonToTypes('[{"a":1},false,{"b":"x"}]', "typescript");
    assert.equal(result.ok, true);
    assert.match(result.value, /"a"\?: number/);
    assert.match(result.value, /"b"\?: string/);
    assert.match(result.value, /boolean/);
  });
});
