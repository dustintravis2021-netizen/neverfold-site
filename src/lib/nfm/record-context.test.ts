import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { recordContext } from "./record-context.ts";
import type { RollLine } from "./wire.ts";
const row: RollLine = {
  name: "Published name",
  detail: "As published",
  kind: "DISPOSITION",
  edition: "November 13, 2026",
  source: "https://example.org/archive",
  county: "Ector County, Texas",
};
describe("recordContext", () => {
  it("shows county but never guesses a judge from an archive row", () => {
    assert.equal(recordContext(row).county, "Ector County, Texas");
    assert.equal(recordContext(row).judge, null);
    assert.match(recordContext(row).judgeLabel, /not verified/);
  });
  it("requires a court, dated case document and source before displaying a judge", () => {
    const assignment = {
      name: "Documented judge",
      court: "Court 1",
      documentDate: "November 1, 2026",
      source: "https://example.org/signed-order",
    };
    assert.equal(recordContext({ ...row, presidingJudge: assignment }).judgeLabel, assignment.name);
    assert.equal(
      recordContext({ ...row, presidingJudge: { ...assignment, source: "" } }).judge,
      null,
    );
    assert.equal(
      recordContext({ ...row, presidingJudge: { ...assignment, documentDate: "" } }).judge,
      null,
    );
    assert.equal(
      recordContext({ ...row, presidingJudge: { ...assignment, court: "" } }).judge,
      null,
    );
  });
  it("does not assign a county to unrelated input", () => {
    assert.equal(recordContext({ ...row, county: undefined }).county, "County not verified");
  });
});
