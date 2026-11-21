import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  dateToTimestamp,
  timestampToDate,
} from "../src/utils/date-and-time/dateConverter.ts";

describe("date and timestamp conversion", () => {
  it("converts both units, including fractional and negative seconds", () => {
    assert.equal(
      dateToTimestamp("1970-01-01 00:00:01.001", "UTC", "seconds"),
      "1.001",
    );
    assert.equal(
      timestampToDate("1.001", "UTC", "seconds"),
      "1970-01-01 00:00:01.001",
    );
    assert.equal(
      timestampToDate("-1", "UTC", "milliseconds"),
      "1969-12-31 23:59:59.999",
    );
    assert.equal(
      dateToTimestamp("1969-12-31 23:59:59.999", "UTC", "milliseconds"),
      "-1",
    );
  });
  it("uses the selected time zone", () => {
    assert.equal(
      dateToTimestamp("2024-01-01 00:00", "America/New_York", "seconds"),
      "1704085200",
    );
    assert.equal(
      timestampToDate("1704085200", "America/New_York", "seconds"),
      "2024-01-01 00:00:00.000",
    );
  });
  it("rejects ambiguous and nonexistent local times", () => {
    assert.throws(
      () => dateToTimestamp("2024-11-03 01:30", "America/New_York", "seconds"),
      /ambigua/,
    );
    assert.throws(
      () => dateToTimestamp("2024-03-10 02:30", "America/New_York", "seconds"),
      /no existe/,
    );
  });
  it("rejects invalid dates, zones, units and out-of-range values", () => {
    assert.throws(() => dateToTimestamp("2023-02-29 12:00", "UTC", "seconds"));
    assert.throws(() => dateToTimestamp("2024-01-01", "UTC", "seconds"));
    assert.throws(() => timestampToDate("0", "Invalid/Zone", "seconds"));
    assert.throws(() => timestampToDate("1.5", "UTC", "milliseconds"));
    assert.throws(() =>
      timestampToDate("8640000000000001", "UTC", "milliseconds"),
    );
    assert.throws(() =>
      timestampToDate("-62135596800001", "UTC", "milliseconds"),
    );
  });
});
