import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { recentRoll } from "./recent-roll.ts";
import type { RollLine } from "./wire.ts";

const row = (kind: RollLine["kind"], edition: string, name = edition): RollLine => ({
  kind,
  edition,
  name,
  detail: "As published.",
  source: "https://example.org/record",
});
describe("recentRoll", () => {
  it("selects newest publication dates independently and interleaves both kinds", () => {
    const rows = [
      row("DISPOSITION", "October 1, 2026"),
      row("INDICTMENT", "December 1, 2026"),
      row("INDICTMENT", "November 1, 2026"),
      row("DISPOSITION", "November 2, 2026"),
    ];
    assert.deepEqual(recentRoll(rows, 1), [rows[1], rows[3]]);
    assert.equal(rows.length, 4);
    assert.equal(rows[0].edition, "October 1, 2026");
  });
  it("preserves source text, removes exact duplicates, and rejects invalid dates", () => {
    const valid = row("INDICTMENT", "December 11, 2026", "Published Name");
    assert.deepEqual(recentRoll([valid, { ...valid }, row("DISPOSITION", "unknown")]), [valid]);
  });
  it("retains dispositions when indictments are absent, and handles empty input", () => {
    const rows = [row("DISPOSITION", "November 2, 2026"), row("DISPOSITION", "November 1, 2026")];
    assert.deepEqual(recentRoll(rows), rows);
    assert.deepEqual(recentRoll([]), []);
  });
});
