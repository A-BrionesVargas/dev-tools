import { it } from "node:test";
import assert from "node:assert/strict";
import {
  generateHash,
  generateUuid,
} from "../src/utils/text-and-characters/uuidHash.ts";
it("generates version 4 UUIDs", () => {
  const first = generateUuid();
  assert.match(
    first,
    /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/,
  );
  assert.notEqual(first, generateUuid());
});
it("hashes UTF-8 text using standard SHA algorithms", async () => {
  assert.equal(
    await generateHash("abc", "SHA-256"),
    "ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad",
  );
  assert.equal((await generateHash("", "SHA-384")).length, 96);
  assert.equal((await generateHash("ñ", "SHA-512")).length, 128);
});
