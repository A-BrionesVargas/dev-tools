import { it } from "node:test";
import assert from "node:assert/strict";
import {
  layouts,
  lessons,
  sequence,
  position,
  capFor,
  readKey,
  readMagicKey,
} from "../src/utils/text-and-characters/typing.ts";

it("maps every exercise to the selected Go60 layer", () => {
  assert.equal(layouts.length, 5);
  layouts.forEach((keys, layer) => {
    assert.equal(keys.length, 60);
    for (const [, pool] of lessons[layer]) {
      for (const key of pool) assert.ok(keys.includes(capFor(key, layer)), key);
    }
  });
});

it("mirrors the two halves and angles the thumb clusters", () => {
  for (let i = 0; i < 60; i++) {
    const a = position(i),
      b = position(i + 11 - 2 * (i % 12));
    assert.equal(a.x + b.x, 16.5);
    assert.equal(a.y, b.y);
    assert.ok(a.angle === -b.angle);
  }
  assert.ok(position(52).angle > 0);
});

it("covers each target before repeating and keeps a fixed length", () => {
  const pool = layouts[4];
  const round = sequence(pool, 85);
  assert.equal(round.length, 85);
  assert.deepEqual(new Set(round.slice(0, 60)), new Set(pool));
  assert.ok(round.every((k, i) => k !== round[i - 1]));
});

it("distinguishes keypad signals and resolves shifted legends", () => {
  assert.equal(readKey("1", "Numpad1", 1), "Num1");
  assert.equal(readKey("1", "Digit1", 1), "1");
  assert.equal(readKey(",", "NumpadDecimal", 1), "Num.");
  assert.equal(readKey("Enter", "NumpadEnter", 1), "NumEnter");
  assert.equal(readKey("ArrowLeft", "ArrowLeft", 2), "←");
  assert.equal(readKey(" ", "Space", 0), " ");
  assert.equal(readKey("'", "Quote", 0), "'");
  assert.equal(readKey("|", "Backslash", 0), "|");
  assert.equal(capFor("|", 0), "\\");
  assert.equal(readKey("<", "Comma", 0), "<");
  assert.equal(readKey(">", "Period", 0), ">");
  assert.equal(readKey(":", "Semicolon", 0), ":");
  assert.equal(readKey('"', "Quote", 0), '"');
  assert.equal(readKey("{", "BracketLeft", 0), "{");
  assert.equal(readKey("}", "BracketRight", 0), "}");
  assert.equal(readKey("~", "Backquote", 0), "~");
  assert.equal(readKey("_", "Minus", 0, true), "_");
  assert.equal(readKey("+", "Equal", 0, true), "+");
  assert.equal(readKey("?", "Slash", 0, true), "?");
  assert.equal(readMagicKey("AudioVolumeUp", "AudioVolumeUp"), "Vol+");
  assert.equal(readMagicKey("MediaTrackNext", "MediaTrackNext"), "⏭");
  assert.equal(readMagicKey("a", "KeyA"), null);
  assert.equal(capFor("<", 0), ",");
  assert.equal(capFor(">", 0), ".");
  assert.equal(capFor(":", 0), ";");
  assert.equal(capFor('"', 0), "'");
  assert.equal(capFor("{", 0), "[");
  assert.equal(capFor("}", 0), "]");
  assert.equal(capFor("~", 0), "`");
  assert.equal(capFor("_", 0), "-");
  assert.equal(capFor("+", 0), "=");
  assert.equal(capFor("?", 0), "/");
  assert.ok(layouts[2].includes("_"));
  assert.equal(readKey("_", "Minus", 2), "_");
  assert.equal(readKey("*", "Quote", 0), "'");
  assert.equal(readKey(";", "Semicolon", 0), ";");
  assert.equal(capFor(" ", 0), "Space");
  assert.equal(capFor("@", 0), "2");
  assert.equal(capFor("@", 2), "@");
  assert.equal(capFor("?", 0), "/");
});
