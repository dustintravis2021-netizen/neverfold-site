import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CopyButton, Guardrail, money } from "@/components/nfm/dropin-ui";

export const Route = createFileRoute("/cost")({
  head: () => ({
    meta: [
      { title: "What Will This Cost Me? — UNREPRESENTED" },
      {
        name: "description",
        content: "Bond, fines, court costs, lawyer flat-fee ranges, and license impact by Texas charge class. Estimates.",
      },
    ],
  }),
  component: CostPage,
});

type Row = {
  id: string;
  label: string;
  examples: string;
  bond: [number, number];
  fineMax: number;
  costs: [number, number];
  lawyer: [number, number];
  jail: string;
  license: string;
};

// Planning ranges only. Bond/lawyer figures are market estimates, not quotes;
// fine maximums are the statutory caps for the class.
const ROWS: Row[] = [
  { id: "C", label: "Class C misdemeanor", examples: "Traffic, public intoxication, minor theft", bond: [0, 500], fineMax: 500, costs: [50, 200], lawyer: [250, 1000], jail: "No jail", license: "Tickets can hit CDL/insurance; DSC/deferred may protect the record." },
  { id: "B", label: "Class B misdemeanor", examples: "DWI 1st, POM <2oz, criminal trespass", bond: [500, 5000], fineMax: 2000, costs: [200, 600], lawyer: [1500, 5000], jail: "Up to 180 days county", license: "DWI: ALR suspension clock is 15 days from arrest; surcharges/insurance jump." },
  { id: "A", label: "Class A misdemeanor", examples: "Assault, DWI 2nd, burglary of vehicle", bond: [1000, 10000], fineMax: 4000, costs: [200, 700], lawyer: [2500, 7500], jail: "Up to 1 year county", license: "DWI 2nd / family-violence findings carry license and firearm consequences." },
  { id: "SJF", label: "State jail felony", examples: "POC <1g, forgery, evading w/ prior", bond: [2500, 25000], fineMax: 10000, costs: [300, 900], lawyer: [4000, 12000], jail: "180 days – 2 years state jail", license: "Felony record affects jobs, housing, firearms; deferred may avoid conviction." },
  { id: "F3", label: "3rd-degree felony", examples: "DWI 3rd, POC 1–4g, assault family violence w/ prior", bond: [5000, 50000], fineMax: 10000, costs: [300, 1000], lawyer: [6000, 20000], jail: "2 – 10 years TDCJ", license: "DWI 3rd: long suspension + interlock; CDL likely gone." },
  { id: "F2", label: "2nd-degree felony", examples: "Agg assault, burglary of habitation, POC 4–200g", bond: [10000, 100000], fineMax: 10000, costs: [300, 1000], lawyer: [10000, 35000], jail: "2 – 20 years TDCJ", license: "Prison exposure drives everything; probation terms often include fees/classes." },
  { id: "F1", label: "1st-degree felony", examples: "Agg robbery, POC 200g+, murder (non-capital)", bond: [25000, 250000], fineMax: 10000, costs: [300, 1200], lawyer: [20000, 75000], jail: "5 – 99 years / life TDCJ", license: "Capital/life exposure: get counsel immediately; ranges here are floor-level planning only." },
];

function CostPage() {
  const [id, setId] = useState("B");
  const [bondsman, setBondsman] = useState(true);
  const [probation, setProbation] = useState(true);
  const row = ROWS.find((r) => r.id === id) ?? ROWS[1];

  const totals = useMemo(() => {
    const bondCost: [number, number] = bondsman
      ? [row.bond[0] * 0.1, row.bond[1] * 0.1]
      : row.bond;
    const probationFees: [number, number] = probation ? [600, 3600] : [0, 0];
    const low = bondCost[0] + 0 + row.costs[0] + row.lawyer[0] + probationFees[0];
    const high = bondCost[1] + row.fineMax + row.costs[1] + row.lawyer[1] + probationFees[1];
    return { bondCost, probationFees, low, high };
  }, [row, bondsman, probation]);

  const summary = [
    `WHAT WILL THIS COST ME? — ${row.label} (${row.examples})`,
    `Bond set (estimate): ${money(row.bond[0])}–${money(row.bond[1])}; ${bondsman ? "bondsman ~10%" : "cash bond"} = ${money(totals.bondCost[0])}–${money(totals.bondCost[1])}`,
    `Fine: $0–${money(row.fineMax)} (statutory max)`,
    `Court costs (estimate): ${money(row.costs[0])}–${money(row.costs[1])}`,
    `Lawyer flat fee (estimate): ${money(row.lawyer[0])}–${money(row.lawyer[1])}`,
    probation ? `Probation fees/classes (estimate): ${money(totals.probationFees[0])}–${money(totals.probationFees[1])}` : "Probation: not counted",
    `TOTAL PLANNING RANGE: ${money(totals.low)}–${money(totals.high)}`,
    `Jail exposure: ${row.jail}. License: ${row.license}`,
    "Estimates only, not legal advice. UNREPRESENTED — neverfold-site.vercel.app/cost",
  ].join("\n");

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Cost calculator · Texas charge classes</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          What will this cost me?
        </h1>
        <p>
          Bond, fine, court costs, a lawyer, probation fees — the whole bill, not just the ticket.
          Pick the charge class. Every range is a planning estimate; judges, counties, priors, and
          facts move the real number.
        </p>
        <Guardrail extra="Court-appointed counsel and fee waivers exist if you cannot afford a lawyer — ask at first appearance." />
      </div>

      <div className="chips" role="tablist" aria-label="Charge class">
        {ROWS.map((r) => (
          <button
            key={r.id}
            type="button"
            className={r.id === id ? "btn btn-amber btn-sm" : "btn btn-sm"}
            onClick={() => setId(r.id)}
          >
            {r.label}
          </button>
        ))}
      </div>

      <div className="row">
        <label className="checkline">
          <input type="checkbox" checked={bondsman} onChange={(e) => setBondsman(e.target.checked)} />
          Bondsman (~10% fee, non-refundable)
        </label>
        <label className="checkline">
          <input type="checkbox" checked={probation} onChange={(e) => setProbation(e.target.checked)} />
          Count probation fees/classes
        </label>
      </div>

      <section className="panel panel-accent">
        <div className="eyebrow">{row.label} · {row.examples}</div>
        <div className="display" style={{ fontSize: "clamp(34px, 8vw, 56px)" }}>
          {money(totals.low)} – {money(totals.high)}
        </div>
        <p className="muted">Total planning range, low end to worst case.</p>
        <ul className="ticks">
          <li>Bond set (estimate): {money(row.bond[0])}–{money(row.bond[1])} → you pay {money(totals.bondCost[0])}–{money(totals.bondCost[1])} {bondsman ? "to a bondsman" : "cash (refundable if you appear)"}</li>
          <li>Fine: $0–{money(row.fineMax)} (statutory maximum for the class)</li>
          <li>Court costs (estimate): {money(row.costs[0])}–{money(row.costs[1])}</li>
          <li>Lawyer flat fee (estimate): {money(row.lawyer[0])}–{money(row.lawyer[1])}</li>
          {probation ? <li>Probation supervision/classes/testing (estimate): {money(totals.probationFees[0])}–{money(totals.probationFees[1])}</li> : null}
          <li>Jail exposure: {row.jail}</li>
          <li>License / record: {row.license}</li>
        </ul>
        <div className="row">
          <CopyButton text={summary} label="Copy shareable summary" />
        </div>
        <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>{summary}</pre>
      </section>
    </div>
  );
}
