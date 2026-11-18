import { it } from "node:test";
import assert from "node:assert/strict";
import { hash } from "bcryptjs";
import { checkBcrypt } from "../src/utils/crypto-and-security/bcryptChecker.ts";
it("verifies matching and nonmatching passwords", async () => {
  const digest = await hash("contraseña", 4);
  assert.equal(await checkBcrypt("contraseña", digest), true);
  assert.equal(await checkBcrypt("incorrecta", digest), false);
});
it("rejects malformed, excessive cost and truncated passwords", async () => {
  await assert.rejects(checkBcrypt("x", "invalid"));
  await assert.rejects(checkBcrypt("x", "$2b$31$" + ".".repeat(53)));
  await assert.rejects(checkBcrypt("ñ".repeat(37), await hash("a", 4)));
});
