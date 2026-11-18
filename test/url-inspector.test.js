import { it } from "node:test";
import assert from "node:assert/strict";
import { inspectUrl } from "../src/utils/url-and-web/urlInspector.ts";
it("extracts URL parts and preserves duplicate and empty query parameters", () => {
  const result = inspectUrl(
    "https://example.com:8080/path?a=hello+world&a=2&empty=#part",
  );
  assert.equal(result.hostname, "example.com");
  assert.equal(result.port, "8080");
  assert.equal(result.pathname, "/path");
  assert.equal(result.hash, "#part");
  assert.deepEqual(result.query, [
    { name: "a", value: "hello world" },
    { name: "a", value: "2" },
    { name: "empty", value: "" },
  ]);
});
it("rejects invalid or relative URLs", () => {
  assert.throws(() => inspectUrl("/relative"));
});
