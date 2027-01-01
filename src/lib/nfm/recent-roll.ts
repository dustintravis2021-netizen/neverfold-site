import type { RollKind, RollLine } from "./wire.ts";

/** Publication dates, not hearing dates. Take the newest entries of each kind. */
export function recentRoll(rows: readonly RollLine[], perKind = 4): RollLine[] {
  const seen = new Set<string>();
  const sorted = rows
    .filter((row) => {
      const key = JSON.stringify([row.kind, row.name, row.detail, row.edition, row.source]);
      if (!Number.isFinite(Date.parse(row.edition)) || seen.has(key)) return false;
      seen.add(key);
      return true;
    })
    .sort((a, b) => Date.parse(b.edition) - Date.parse(a.edition));
  const pick = (kind: RollKind) => sorted.filter((r) => r.kind === kind).slice(0, perKind);
  const indictments = pick("INDICTMENT");
  const dispositions = pick("DISPOSITION");
  return indictments
    .flatMap((row, i) => (dispositions[i] ? [row, dispositions[i]] : [row]))
    .concat(dispositions.slice(indictments.length));
}
