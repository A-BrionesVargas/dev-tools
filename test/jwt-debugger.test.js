import { it } from "node:test";
import assert from "node:assert/strict";
import { decodeJwt } from "../src/utils/crypto-and-security/jwtDebugger.ts";
const encode = (value) =>
  Buffer.from(JSON.stringify(value)).toString("base64url");
it("decodes Unicode claims without claiming to verify signatures", () => {
  const token = `${encode({ alg: "HS256" })}.${encode({ nombre: "José" })}.abc`;
  assert.deepEqual(decodeJwt(token), {
    header: { alg: "HS256" },
    payload: { nombre: "José" },
    signature: "abc",
  });
});
it("rejects malformed tokens and invalid JSON", () => {
  for (const token of ["", "a.b", "@@.e30.x", "e30.e30.!!", "e30.YQ."])
    assert.throws(() => decodeJwt(token));
});
