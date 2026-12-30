import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useState } from "react";
import { Guardrail, money } from "@/components/nfm/dropin-ui";

export const Route = createFileRoute("/plea")({
  head: () => ({
    meta: [
      { title: "Plea Offer Board — UNREPRESENTED" },
      {
        name: "description",
        content: "Anonymous plea offers by charge and court. Local-only board; compare before you sign.",
      },
    ],
  }),
  component: PleaPage,
});

type Entry = {
  id: string;
  example?: boolean;
  charge: string;
  court: string;
  county: string;
  offer: string;
  probationMonths: number | null;
  fine: number | null;
  jailDays: number | null;
  outcome: string;
  when: string;
};

// EXAMPLES ONLY — illustrative, not real offers. Replace via a moderated backend.
const EXAMPLES: Entry[] = [
  { id: "ex1", example: true, charge: "DWI 1st (Class B)", court: "County Court at Law", county: "Ector", offer: "12 mo probation, DWI class, interlock 6 mo", probationMonths: 12, fine: 800, jailDays: 0, outcome: "Accepted", when: "EXAMPLE" },
  { id: "ex2", example: true, charge: "POC <1g (State jail felony)", court: "District Court", county: "Ector", offer: "3 yr deferred, drug class, 120 hrs CS", probationMonths: 36, fine: 1000, jailDays: 0, outcome: "Accepted", when: "EXAMPLE" },
  { id: "ex3", example: true, charge: "Assault family violence (Class A)", court: "County Court at Law", county: "Midland", offer: "18 mo probation, BIP class, no-contact", probationMonths: 18, fine: 1500, jailDays: 0, outcome: "Rejected — went to trial", when: "EXAMPLE" },
  { id: "ex4", example: true, charge: "Agg assault DW (2nd-degree)", court: "District Court", county: "Ector", offer: "5 yr TDCJ, fine waived", probationMonths: null, fine: 0, jailDays: 1825, outcome: "Countered", when: "EXAMPLE" },
];

const KEY = "nfm-plea-board-v1";

function median(nums: number[]): number | null {
  if (nums.length === 0) return null;
  const s = [...nums].sort((a, b) => a - b);
  const mid = Math.floor(s.length / 2);
  return s.length % 2 ? s[mid] : (s[mid - 1] + s[mid]) / 2;
}

function PleaPage() {
  const [mine, setMine] = useState<Entry[]>([]);
  const [filter, setFilter] = useState("");
  const [form, setForm] = useState({ charge: "", court: "", county: "Ector", offer: "", probationMonths: "", fine: "", jailDays: "", outcome: "Pending" });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(KEY);
      if (raw) setMine(JSON.parse(raw) as Entry[]);
    } catch {
      /* local-only board; ignore corrupt storage */
    }
  }, []);

  const save = (rows: Entry[]) => {
    setMine(rows);
    try {
      window.localStorage.setItem(KEY, JSON.stringify(rows));
    } catch {
      /* storage full/blocked */
    }
  };

  const all = useMemo(() => [...mine, ...EXAMPLES], [mine]);
  const shown = useMemo(() => {
    const needle = filter.trim().toLowerCase();
    if (!needle) return all;
    return all.filter((e) => `${e.charge} ${e.court} ${e.county} ${e.offer} ${e.outcome}`.toLowerCase().includes(needle));
  }, [all, filter]);

  const stats = useMemo(
    () => ({
      count: shown.length,
      probation: median(shown.map((e) => e.probationMonths).filter((n): n is number => n != null)),
      fine: median(shown.map((e) => e.fine).filter((n): n is number => n != null)),
      jail: median(shown.map((e) => e.jailDays).filter((n): n is number => n != null)),
    }),
    [shown],
  );

  const add = () => {
    if (!form.charge.trim() || !form.offer.trim()) return;
    const num = (v: string) => {
      const n = Number(v);
      return v.trim() !== "" && Number.isFinite(n) && n >= 0 ? n : null;
    };
    save([
      {
        id: `local-${Date.now()}`,
        charge: form.charge.trim(),
        court: form.court.trim() || "Court not stated",
        county: form.county.trim() || "County not stated",
        offer: form.offer.trim(),
        probationMonths: num(form.probationMonths),
        fine: num(form.fine),
        jailDays: num(form.jailDays),
        outcome: form.outcome,
        when: new Date().toLocaleDateString("en-US"),
      },
      ...mine,
    ]);
    setForm({ ...form, charge: "", offer: "", probationMonths: "", fine: "", jailDays: "" });
  };

  const field = (label: string, key: keyof typeof form, placeholder = "") => (
    <label className="field-label">
      {label}
      <input value={form[key]} placeholder={placeholder} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
    </label>
  );

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Plea offer board · anonymous · local-only</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Compare before you sign.
        </h1>
        <p>
          Defendants have nowhere to compare plea offers. This board fixes that — anonymously. Right
          now it is <strong>local-only</strong>: entries you add stay in this browser, and the seed
          rows are clearly labeled EXAMPLES, not real offers. A moderated shared backend is the
          next step (see README-DROPIN.md). Never post your name, cause number, or anything that
          identifies you.
        </p>
        <Guardrail extra="An offer in one case does not guarantee the same offer in another. Priors, facts, and the prosecutor matter." />
      </div>

      <section className="panel panel-accent">
        <div className="eyebrow">Medians for shown entries</div>
        <div className="row" style={{ gap: 18 }}>
          <span><strong>{stats.count}</strong> entries</span>
          <span>Probation median: <strong>{stats.probation == null ? "—" : `${stats.probation} mo`}</strong></span>
          <span>Fine median: <strong>{stats.fine == null ? "—" : money(stats.fine)}</strong></span>
          <span>Jail/prison median: <strong>{stats.jail == null ? "—" : `${stats.jail} days`}</strong></span>
        </div>
      </section>

      <div className="row">
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder="Filter by charge, court, county, outcome" aria-label="Filter offers" style={{ flex: "1 1 260px" }} />
      </div>

      <div className="stack">
        {shown.map((e) => (
          <article key={e.id} className="panel">
            <div className="between">
              <span className={e.example ? "badge badge-crimson" : "badge badge-olive"}>
                {e.example ? "EXAMPLE — not a real offer" : "Your local entry"}
              </span>
              <span className="mono muted" style={{ fontSize: 11 }}>{e.when}</span>
            </div>
            <h2 className="display" style={{ fontSize: 28, margin: "6px 0 4px" }}>{e.charge}</h2>
            <p style={{ margin: 0 }}>{e.offer}</p>
            <p className="muted" style={{ margin: "6px 0 0" }}>
              {e.court} · {e.county} County · Outcome: {e.outcome}
              {e.probationMonths != null ? ` · Probation ${e.probationMonths} mo` : ""}
              {e.fine != null ? ` · Fine ${money(e.fine)}` : ""}
              {e.jailDays != null ? ` · Jail/prison ${e.jailDays} days` : ""}
            </p>
            {!e.example ? (
              <div className="row" style={{ marginTop: 8 }}>
                <button type="button" className="btn btn-sm" onClick={() => save(mine.filter((m) => m.id !== e.id))}>
                  Delete my entry
                </button>
              </div>
            ) : null}
          </article>
        ))}
        {shown.length === 0 ? <p className="muted">No entries match that filter.</p> : null}
      </div>

      <section className="panel">
        <h2 className="display" style={{ fontSize: 32, marginTop: 0 }}>Add your offer (anonymous, local)</h2>
        <div className="form-grid">
          {field("Charge", "charge", "DWI 1st (Class B)")}
          {field("Court", "court", "County Court at Law #1")}
          {field("County", "county", "Ector")}
          {field("Offer", "offer", "12 mo probation, classes, interlock")}
          {field("Probation months", "probationMonths", "12")}
          {field("Fine $", "fine", "800")}
          {field("Jail/prison days", "jailDays", "0")}
          <label className="field-label">
            Outcome
            <select value={form.outcome} onChange={(e) => setForm({ ...form, outcome: e.target.value })}>
              {["Pending", "Accepted", "Rejected — went to trial", "Countered", "Dismissed"].map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <button type="button" className="btn btn-amber" onClick={add}>
            Add anonymous entry
          </button>
        </div>
      </section>
    </div>
  );
}
