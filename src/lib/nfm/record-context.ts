import type { RollLine } from "./wire.ts";

/** A current court roster is never evidence of who signed an archived disposition. */
export function recordContext(row: RollLine) {
  const judge = row.presidingJudge;
  const verifiedJudge =
    judge &&
    judge.name.trim() &&
    judge.court.trim() &&
    /^https:\/\//.test(judge.source) &&
    Number.isFinite(Date.parse(judge.documentDate))
      ? judge
      : null;
  return {
    county: row.county || "County not verified",
    judge: verifiedJudge,
    judgeLabel: verifiedJudge ? verifiedJudge.name : "Judge not verified from case record",
  };
}
