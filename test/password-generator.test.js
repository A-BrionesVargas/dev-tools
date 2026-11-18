import { it } from "node:test";
import assert from "node:assert/strict";
import { generatePassword } from "../src/utils/crypto-and-security/passwordGenerator.ts";
it("includes every selected group and the requested length", () => {
  const result = generatePassword({
    length: 32,
    lowercase: true,
    uppercase: true,
    numbers: true,
    symbols: true,
  });
  assert.equal(result.length, 32);
  for (const pattern of [/[a-z]/, /[A-Z]/, /[0-9]/, /[!@#$%^&*()_+=[\]{}?-]/])
    assert.match(result, pattern);
});
it("rejects invalid lengths and empty selections", () => {
  const options = {
    length: 1,
    lowercase: false,
    uppercase: false,
    numbers: false,
    symbols: false,
  };
  assert.throws(() => generatePassword(options), RangeError);
  assert.throws(
    () => generatePassword({ ...options, length: 257, lowercase: true }),
    RangeError,
  );
  assert.throws(
    () => generatePassword({ ...options, lowercase: true, numbers: true }),
    RangeError,
  );
});
