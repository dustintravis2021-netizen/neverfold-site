import assert from "node:assert/strict";
import test from "node:test";
import { addDays, mondayAfter20 } from "./dates.ts";

test("day 20 on Wednesday rolls to the next Monday at 10:00", () => {
  const d = mondayAfter20("2026-01-01");
  assert.ok(d);
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 0);
  assert.equal(d.getDate(), 26);
  assert.equal(d.getHours(), 10);
  assert.equal(d.getMinutes(), 0);
});

test("day 20 on Monday uses the following Monday", () => {
  const d = mondayAfter20("2025-12-16");
  assert.ok(d);
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 0);
  assert.equal(d.getDate(), 12);
  assert.equal(d.getHours(), 10);
});

test("eviction sketch is five calendar days after the judgment", () => {
  const d = addDays("2026-03-02", 5);
  assert.ok(d);
  assert.equal(d.getFullYear(), 2026);
  assert.equal(d.getMonth(), 2);
  assert.equal(d.getDate(), 7);
});
