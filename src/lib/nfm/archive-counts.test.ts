import assert from "node:assert/strict";
import test from "node:test";
import { archiveCounts, archiveEditions } from "./archive-counts.ts";

const rows = [
  { kind: "INDICTMENT" as const, edition: "December 11, 2026" },
  { kind: "INDICTMENT" as const, edition: "December 11, 2026" },
  { kind: "DISPOSITION" as const, edition: "October 30, 2026" },
];

test("counts publication rows without inferring unique people or convictions", () => {
  assert.deepEqual(archiveCounts(rows), { total: 3, indictments: 2, dispositions: 1 });
});
test("edition filtering preserves the row-count denominator", () => {
  assert.deepEqual(archiveCounts(rows, "December 11, 2026"), {
    total: 2,
    indictments: 2,
    dispositions: 0,
  });
  assert.deepEqual(archiveCounts(rows, "October 30, 2026"), {
    total: 1,
    indictments: 0,
    dispositions: 1,
  });
});
test("missing editions and empty archives return zero counts", () => {
  assert.deepEqual(archiveCounts(rows, "missing"), archiveCounts([]));
  assert.equal(archiveCounts([]).total, 0);
  assert.deepEqual(archiveEditions([]), []);
});
test("edition choices are distinct and newest first without mutating input", () => {
  const original = [...rows];
  assert.deepEqual(archiveEditions(rows), ["December 11, 2026", "October 30, 2026"]);
  assert.deepEqual(rows, original);
});
