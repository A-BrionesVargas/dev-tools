import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  compareJson,
  formatComparison,
} from "../src/utils/json-and-data/jsonComparator.ts";

describe("compareJson", () => {
  it("ignores object key order at every level", () => {
    assert.deepEqual(
      compareJson('{"a":1,"b":{"x":2,"y":3}}', '{"b":{"y":3,"x":2},"a":1}'),
      { ok: true, differences: [] },
    );
    assert.match(formatComparison([]), /equivalentes/);
  });
  it("reports additions, removals, type changes and array order", () => {
    const result = compareJson(
      '{"removed":null,"v":1,"list":[1,2]}',
      '{"added":false,"v":"1","list":[2,1,3]}',
    );
    assert.equal(result.ok, true);
    assert.deepEqual(
      result.differences.map(({ path, kind }) => [path, kind]),
      [
        ['$["added"]', "Añadido"],
        ['$["list"][0]', "Modificado"],
        ['$["list"][1]', "Modificado"],
        ['$["list"][2]', "Añadido"],
        ['$["removed"]', "Eliminado"],
        ['$["v"]', "Modificado"],
      ],
    );
    assert.match(
      formatComparison(result.differences),
      /Anterior: 1 → Nuevo: "1"/,
    );
  });
  it("validates both inputs independently", () => {
    const result = compareJson("", "{");
    assert.equal(result.ok, false);
    assert.ok(result.errors.first);
    assert.ok(result.errors.second);
    assert.equal(compareJson("null", "false").ok, true);
  });
  it("handles escaped keys and missing array elements", () => {
    const result = compareJson(
      '{"a.b":[1,2],"__proto__":1}',
      '{"a.b":[1],"__proto__":2}',
    );
    assert.equal(result.ok, true);
    assert.ok(
      result.differences.some(
        (d) => d.path === '$["a.b"][1]' && d.kind === "Eliminado",
      ),
    );
    assert.ok(
      result.differences.some(
        (d) => d.path === '$["__proto__"]' && d.kind === "Modificado",
      ),
    );
  });
});
