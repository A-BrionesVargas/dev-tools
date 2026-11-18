import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { csvToJson } from "../src/utils/json-and-data/csvToJson.ts";

describe("csvToJson", () => {
  it("converts rows preserving text, empty values and leading zeros", () => {
    const result = csvToJson(
      "\uFEFFnombre,codigo,nota\r\nAna,001,\r\nLuis,02,hola\r\n",
      ",",
    );
    assert.equal(result.ok, true);
    assert.deepEqual(JSON.parse(result.value), [
      { nombre: "Ana", codigo: "001", nota: "" },
      { nombre: "Luis", codigo: "02", nota: "hola" },
    ]);
  });
  it("handles quoted delimiters, escaped quotes and embedded newlines", () => {
    const result = csvToJson('nombre;comentario\nAna;"hola;\n""mundo"""', ";");
    assert.equal(result.ok, true);
    assert.deepEqual(JSON.parse(result.value), [
      { nombre: "Ana", comentario: 'hola;\n"mundo"' },
    ]);
  });
  it("supports tabs and a quoted empty value", () => {
    assert.deepEqual(JSON.parse(csvToJson("a\tb\n1\t2", "\t").value), [
      { a: "1", b: "2" },
    ]);
    assert.deepEqual(JSON.parse(csvToJson('a\n""', ",").value), [{ a: "" }]);
  });
  it("rejects malformed CSV and ambiguous headers", () => {
    for (const input of [
      "",
      "a,a\n1,2",
      "a,\n1,2",
      "a,b\n1",
      'a\n"unfinished',
      'a\n"x"y',
      'a\nx"y',
    ])
      assert.equal(csvToJson(input, ",").ok, false, input);
  });
  it("preserves special property names", () => {
    assert.deepEqual(
      JSON.parse(csvToJson("__proto__,constructor\na,b", ",").value),
      [JSON.parse('{"__proto__":"a","constructor":"b"}')],
    );
  });
});
