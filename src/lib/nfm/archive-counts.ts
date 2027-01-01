type ArchiveEntry = { kind: "INDICTMENT" | "DISPOSITION"; edition: string };

/** Counts publication rows, never unique people, offenses, convictions or population rates. */
export function archiveCounts(rows: readonly ArchiveEntry[], edition = "ALL") {
  const selected = edition === "ALL" ? rows : rows.filter((row) => row.edition === edition);
  return {
    total: selected.length,
    indictments: selected.filter((row) => row.kind === "INDICTMENT").length,
    dispositions: selected.filter((row) => row.kind === "DISPOSITION").length,
  };
}

export function archiveEditions(rows: readonly ArchiveEntry[]) {
  return [...new Set(rows.map((row) => row.edition))].sort((a, b) => Date.parse(b) - Date.parse(a));
}
