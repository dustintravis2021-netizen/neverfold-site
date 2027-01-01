import { useEffect, useState } from "react";
import { addDays, fmtDate, pad, splitRemain, todayIso } from "@/lib/nfm/dates";
import { useNfm } from "@/lib/nfm/state";

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function ClockCard({ label, when, order }: { label: string; when: Date | null; order: string }) {
  const now = useNow();
  const remain = now != null ? splitRemain(when, now) : null;
  const hot = remain != null && !remain.past && remain.days < 3;
  const tone = remain?.past ? "dead" : hot ? "hot" : "";
  return (
    <div className={`readout ${tone}`}>
      <span className="t-lbl">{label}</span>
      <strong>{fmtDate(when)}</strong>
      {remain && (
        <div className="mono" style={{ fontSize: 13, marginTop: 4 }}>
          {remain.past ? "Past by " : "Left "}
          {remain.days}d {pad(remain.hours)}:{pad(remain.mins)}:{pad(remain.secs)}
        </div>
      )}
      <p style={{ margin: "8px 0 0" }}>{order}</p>
    </div>
  );
}

const KNOCK = [
  ["fk:name", "Write the name, the agency, and the ID number before you answer anything."],
  ["fk:door", "You do not have to invite them inside."],
  ["fk:writing", "If they want something from you, ask for it in writing. A porch talk is not a record."],
  ["fk:sign", "Do not sign a paper on the porch."],
  ["fk:call", "Call the other parent or a lawyer before you agree to a visit plan."],
] as const;

const ESTATE = [
  ["pb:will", "Find the will, or write down that you have not found one."],
  ["pb:cert", "Order death-certificate copies. Do not hand out the only original."],
  ["pb:debt", "A dead person's debts do not automatically move into your name."],
  ["pb:sign", "Do not sign a creditor form that says you personally owe the bill."],
] as const;

function Checks({ rows }: { rows: readonly (readonly [string, string])[] }) {
  const nfm = useNfm();
  const done = rows.filter(([id]) => nfm.marks.includes(id)).length;
  return (
    <div className="stack">
      <p className="mono">
        {done}/{rows.length} marked. Checks stay on this phone.
      </p>
      {rows.map(([id, line]) => (
        <label key={id} className="checkline panel">
          <input type="checkbox" checked={nfm.marks.includes(id)} onChange={() => nfm.toggleMark(id)} />
          <span>{line}</span>
        </label>
      ))}
    </div>
  );
}

export function GapStage({ toolId }: { toolId: string }) {
  const nfm = useNfm();
  const f = nfm.fight;

  useEffect(() => {
    if (!nfm.ready) return;
    const today = todayIso();
    if (toolId === "evict5" && !f.evictDate) nfm.patchFight({ evictDate: today });
    if (toolId === "probate30" && !f.deathDate) nfm.patchFight({ deathDate: today });
  }, [nfm.ready, toolId]);

  if (toolId === "evict5") {
    const due = addDays(f.evictDate, 5);
    return (
      <>
        <p className="muted">
          TRCP 510 sketch. File the appeal bond, the cash deposit, or the statement of inability in the
          justice court within 5 days after the judgment is signed. Not a filing and not legal advice.
        </p>
        <label className="field-label" htmlFor="evictDate">
          Date the justice court signed the judgment
        </label>
        <input
          id="evictDate"
          type="date"
          value={f.evictDate}
          onChange={(e) => nfm.patchFight({ evictDate: e.target.value })}
        />
        <ClockCard
          label="Appeal by the 5th day"
          when={due}
          order="Count calendar days. A weekend does not add time. The paper you were handed is the judgment, not the notice to vacate."
        />
      </>
    );
  }

  if (toolId === "probate30") {
    const due = addDays(f.deathDate, 30);
    return (
      <>
        <p className="muted">
          Book map. Day 30 is the manual's first window, not a court bar date. Will or no will is a
          decision, not a guess.
        </p>
        <label className="field-label" htmlFor="deathDate">
          Date of death
        </label>
        <input
          id="deathDate"
          type="date"
          value={f.deathDate}
          onChange={(e) => nfm.patchFight({ deathDate: e.target.value })}
        />
        <ClockCard
          label="Day 30 · not a filing bar"
          when={due}
          order="Use the window to find the paper. Do not use it to sign what you do not owe."
        />
        <Checks rows={ESTATE} />
      </>
    );
  }

  if (toolId === "family-knock") {
    return (
      <>
        <p className="muted">
          A CPS case and a custody case are not the same filing. This is the porch list. Educational.
          It does not tell you to hide a child or to lie.
        </p>
        <Checks rows={KNOCK} />
      </>
    );
  }

  return null;
}
