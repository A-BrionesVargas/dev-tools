import { it } from "node:test";
import assert from "node:assert/strict";
import {
  randomLessons,
  randomTargets,
} from "../src/utils/text-and-characters/random-practice.ts";
import { capFor, layouts } from "../src/utils/text-and-characters/typing.ts";

it("generates targets for every random lesson without Factory", () => {
  randomLessons.forEach((lesson, index) => {
    const targets = randomTargets(index);
    assert.equal(targets.length, 32);
    for (const { layer, key } of targets) {
      assert.ok(lesson.layers.includes(layer));
      assert.ok(layouts[layer].includes(capFor(key, layer)), key);
    }
  });
  assert.deepEqual(
    new Set(randomTargets(randomLessons.length - 1).map((t) => t.layer)),
    new Set([0, 1, 2, 3]),
  );
});
