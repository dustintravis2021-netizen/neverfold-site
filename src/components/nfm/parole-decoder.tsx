import { useMemo, useState } from "react";

const CODES: { code: string; kind: "approval" | "denial"; plain: string; not: string }[] = [
  { code: "FI-1", kind: "approval", plain: "Release when eligible.", not: "Not ‘as soon as processing is done.’ Eligibility date still controls." },
  { code: "FI-2", kind: "approval", plain: "Release on the month and year the panel named.", not: "Not an immediate walk." },
  { code: "FI-3R", kind: "approval", plain: "Finish CHANGES, Life Skills, CIP, STRIVE, or THRIVE, then parole.", not: "There is no current FI-3. A certificate already in the file is not an automatic credit." },
  { code: "FI-4R", kind: "approval", plain: "Sex Offender Education Program. Not before four months from the named date.", not: "Not a regular cognitive class." },
  { code: "FI-5", kind: "approval", plain: "In-Prison Therapeutic Community, then aftercare.", not: "Not a DWI program." },
  { code: "FI-6", kind: "approval", plain: "DWI program, then a continuum of care.", not: "Not PRTC. That is FI-6R." },
  { code: "FI-6R", kind: "approval", plain: "PRTC, PRSAP, IPTC, Female Cognitive Pre-Release, SUEP, or another approved tier. Not before six months from the named date.", not: "Not the DWI vote." },
  { code: "FI-7R", kind: "approval", plain: "SVORI. Not before seven months from the named date.", not: "Not a general education class." },
  { code: "FI-9R", kind: "approval", plain: "Nine-month Sex Offender Treatment Program.", not: "Not FI-18R and not SOEP." },
  { code: "FI-18R", kind: "approval", plain: "Eighteen-month Sex Offender Treatment Program.", not: "Not the nine-month program." },
  { code: "CU/FI", kind: "approval", plain: "Consecutive-sentence eligibility date, inside a three-year window.", not: "Not a release this month." },
  { code: "RMS", kind: "approval", plain: "Release to mandatory supervision.", not: "This is an approval. It is not a denial and it is not DMS." },
  { code: "NR", kind: "denial", plain: "No release. Next parole review is the month and year on the letter.", not: "Not automatically one year. Listed offenses can be set off up to five years." },
  { code: "CU/NR", kind: "denial", plain: "Consecutive-sentence denial. Next review is the date on the letter.", not: "Same one-year floor and five-year ceiling as NR." },
  { code: "SA", kind: "denial", plain: "No regular later parole review. Serve the balance unless mandatory supervision is still available.", not: "Not automatic flat time if a mandatory-supervision date still exists." },
  { code: "CU/SA", kind: "denial", plain: "Consecutive-sentence serve-all.", not: "Cannot be used if the maximum expiration date is too far out." },
  { code: "DMS", kind: "denial", plain: "Mandatory supervision denied. That review resets in one year.", not: "Not the parole vote. A parole NR and a DMS are separate." },
];

function addMonths(base: Date, months: number) {
  const d = new Date(base);
  d.setMonth(d.getMonth() + months);
  return d;
}
function fmt(d: Date) {
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}

export function ParoleDecoder() {
  const [q, setQ] = useState("FI-6R");
  const [denied, setDenied] = useState("");
  const [listed, setListed] = useState("annual");
  const hit = useMemo(() => {
    const needle = q.trim().toUpperCase().replace(/\s+/g, "");
    return CODES.find((c) => c.code.replace("/", "") === needle.replace("/", "") || c.code === needle) ?? CODES.filter((c) => c.code.includes(needle));
  }, [q]);
  const matches = Array.isArray(hit) ? hit : hit ? [hit] : [];
  const clock = useMemo(() => {
    if (!denied) return null;
    const start = new Date(denied + "T12:00:00");
    if (Number.isNaN(start.getTime())) return null;
    if (listed === "dms") {
      const next = addMonths(start, 12);
      return { title: "DMS reset", line: "A mandatory-supervision denial resets that review in one year. It does not set the parole review.", next, floor: next, ceiling: next };
    }
    if (listed === "sa") {
      return { title: "No ordinary parole review", line: "SA is not a one-year set-off. There is no regular later parole review unless mandatory supervision is still available before the projected release date.", next: null as Date | null, floor: null as Date | null, ceiling: null as Date | null };
    }
    const floor = addMonths(start, 12);
    const ceiling = listed === "five" ? addMonths(start, 60) : floor;
    return {
      title: listed === "five" ? "One to five years" : "Annual review",
      line: listed === "five"
        ? "Government Code 508.149(a) offenses, and second- or third-degree injury to a child, elderly, or disabled person under Penal Code 22.04, can be set off up to five years and cannot be set for less than one."
        : "If the offense is outside that list, the next review is one year, not a five-year set-off.",
      next: floor,
      floor,
      ceiling,
    };
  }, [denied, listed]);

  return (
    <section className="stack">
      <article className="panel">
        <div className="eyebrow">FI code decoder</div>
        <p className="muted">Type the code on the letter. FI means Further Investigation. Two different FI codes are not two yes votes. An approval can be withdrawn if new information hits the file.</p>
        <label className="field-label">Code on the letter</label>
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="FI-6R, NR, SA, DMS" />
        <div className="chips" style={{ marginTop: 10 }}>
          {["FI-1", "FI-3R", "FI-6", "FI-6R", "NR", "SA", "DMS", "RMS"].map((code) => (
            <button key={code} type="button" className={q.toUpperCase() === code ? "btn btn-amber btn-sm" : "btn btn-sm"} onClick={() => setQ(code)}>{code}</button>
          ))}
        </div>
        <div className="stack" style={{ marginTop: 12 }}>
          {matches.length === 0 && <p className="mono">No current Board code matches that. Check the hyphen. FI-3 is not a current code. FI-3R is.</p>}
          {matches.map((c) => (
            <div key={c.code} className="readout edge-amber">
              <span className="t-lbl">{c.kind === "approval" ? "Approval" : "Denial"}</span>
              <strong>{c.code}</strong>
              <p style={{ margin: "8px 0 0" }}>{c.plain}</p>
              <p className="mono">{c.not}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="panel">
        <div className="eyebrow">Set-off clock</div>
        <p className="muted">Use the date on the denial letter, not the date the family opened the mail. This sketches the legal window. The month and year printed on the letter control if they differ.</p>
        <label className="field-label">Date on the denial</label>
        <input type="date" value={denied} onChange={(e) => setDenied(e.target.value)} />
        <label className="field-label">What the letter is</label>
        <select value={listed} onChange={(e) => setListed(e.target.value)}>
          <option value="annual">NR · ordinary offense · one year</option>
          <option value="five">NR · 508.149(a) or 22.04 second/third · one to five years</option>
          <option value="sa">SA · no ordinary later parole review</option>
          <option value="dms">DMS · mandatory supervision denied</option>
        </select>
        {clock && (
          <div className="readout edge-amber" style={{ marginTop: 12 }}>
            <span className="t-lbl">{clock.title}</span>
            <strong>{clock.next ? fmt(clock.next) : "No next parole review"}</strong>
            <p style={{ margin: "8px 0 0" }}>{clock.line}</p>
            {clock.floor && clock.ceiling && clock.floor.getTime() !== clock.ceiling.getTime() && (
              <p className="mono">Earliest next review {fmt(clock.floor)}. Latest the statute allows {fmt(clock.ceiling)}. The file for a later review is pulled about four months before that date.</p>
            )}
            {clock.floor && clock.ceiling && clock.floor.getTime() === clock.ceiling.getTime() && listed !== "sa" && (
              <p className="mono">Next review about {fmt(clock.floor)}. Pull the file about four months before that date.</p>
            )}
          </div>
        )}
      </article>
    </section>
  );
}
