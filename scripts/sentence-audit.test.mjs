import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const rows = JSON.parse(readFileSync(new URL("../src/lib/nfm/sentence-audit.json", import.meta.url), "utf8"));
test("dated sentence ledger reproduces the reported custody sums", () => {
  assert.equal(rows.length, 184);
  const sum = (key) => rows.reduce((total, row) => total + row[key], 0);
  assert.equal(sum("prisonYears"), 733);
  assert.equal(sum("stateJailMonths"), 20);
  assert.equal(sum("jailDays"), 324);
  assert.equal(new Set(rows.map((row) => row.index)).size, rows.length);
  assert.ok(rows.every((row) => row.source.startsWith("https://www.oaoa.com/") && row.detail && row.publication));
});
test("credits, suspended custody and flagged ambiguous entries are not added", () => {
  assert.equal(rows.find((row) => row.name === "Alondro Watters").jailDays, 0);
  for (const name of ["Anthony Cortez", "Paige Griffis", "Aaron Dominguez", "Gerard Zepeda", "Jayden Valeriano", "Israel Cervantes"]) {
    const row = rows.find((row) => row.name === name);
    assert.equal(row.prisonYears + row.stateJailMonths + row.jailDays, 0, name);
  }
  assert.equal(rows.find((row) => row.name === "Dionne Ward").prisonYears, 50);
});
