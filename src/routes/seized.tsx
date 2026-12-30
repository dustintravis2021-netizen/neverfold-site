import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CopyButton, Guardrail, daysBetween, useNow } from "@/components/nfm/dropin-ui";
import { addDays, fmtDate, mondayAfter20, todayIso } from "@/lib/nfm/dates";

export const Route = createFileRoute("/seized")({
  head: () => ({
    meta: [
      { title: "Seized Asset Clock — UNREPRESENTED" },
      {
        name: "description",
        content:
          "Texas seized cash, car, or property? Compute the forfeiture clocks and print a claim checklist.",
      },
    ],
  }),
  component: SeizedPage,
});

const ASSETS = ["Cash", "Vehicle", "Phone / electronics", "Firearm", "Real property", "Other property"];

function SeizedPage() {
  const now = useNow();
  const [seizure, setSeizure] = useState(todayIso());
  const [served, setServed] = useState("");
  const [asset, setAsset] = useState(ASSETS[0]);
  const [agency, setAgency] = useState("");
  const [amount, setAmount] = useState("");
  const [owner, setOwner] = useState("");

  const calc = useMemo(() => {
    const stateFileBy = addDays(seizure, 30); // Tex. Code Crim. Proc. art. 59.04(a) target
    const answer30 = served ? addDays(served, 30) : null;
    const answerCitation = served ? mondayAfter20(served) : null;
    const answerBy =
      answer30 && answerCitation
        ? answer30.getTime() < answerCitation.getTime()
          ? answer30
          : answerCitation
        : (answer30 ?? answerCitation);
    return { stateFileBy, answer30, answerCitation, answerBy };
  }, [seizure, served]);

  const outline = [
    "SEIZED ASSET CLAIM — ANSWER OUTLINE (fill from your citation; not legal advice)",
    `Asset: ${asset}${amount ? ` — ${amount}` : ""}`,
    `Seizing agency: ${agency || "[agency]"}`,
    `Date seized: ${seizure || "[date]"}`,
    `Notice/citation served: ${served || "[date served]"}`,
    `Owner/claimant: ${owner || "[your full legal name]"}`,
    "",
    "1. Caption: copy cause number, court, and style exactly from the citation.",
    "2. General denial: deny the property is contraband / subject to forfeiture (Tex. Code Crim. Proc. ch. 59).",
    "3. Ownership: state how and when you acquired it; attach title, receipts, bank records, photos.",
    "4. Innocent owner (art. 59.02(c)): if applicable, state you did not know / did not consent to any illegal use.",
    "5. No nexus: state the property was not used in, or derived from, the alleged offense.",
    "6. Request a hearing and return of the property; ask for costs/fees if the law allows.",
    "7. Sign, date, print name/address/phone/email; serve the State's attorney; file with the clerk before the answer date; keep a file-stamped copy.",
  ].join("\n");

  const clock = (label: string, d: Date | null, note: string) => (
    <article className="panel">
      <div className="eyebrow">{label}</div>
      <div className="display" style={{ fontSize: 30 }}>
        {fmtDate(d)}
      </div>
      <p className="muted" style={{ margin: "4px 0" }}>
        {d
          ? daysBetween(now, d.getTime()) >= 0
            ? `${daysBetween(now, d.getTime())} day(s) from today`
            : `${Math.abs(daysBetween(now, d.getTime()))} day(s) PAST — act today, ask the clerk/court what can still be filed`
          : "Enter the date to start this clock."}
      </p>
      <p style={{ margin: 0 }}>{note}</p>
    </article>
  );

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Seized asset clock · Texas forfeiture ch. 59</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          They took it. Clock is running.
        </h1>
        <p>
          Cash on a traffic stop, a truck, a phone, a house — Texas civil forfeiture moves on paper
          deadlines, and missing one can lose the property without a hearing. Enter the seizure and
          service dates. Estimates only: your citation controls.
        </p>
        <Guardrail />
      </div>

      <section className="panel">
        <div className="form-grid">
          <label className="field-label">
            Date seized
            <input type="date" value={seizure} onChange={(e) => setSeizure(e.target.value)} />
          </label>
          <label className="field-label">
            Date notice / citation served on you
            <input type="date" value={served} onChange={(e) => setServed(e.target.value)} />
          </label>
          <label className="field-label">
            Asset
            <select value={asset} onChange={(e) => setAsset(e.target.value)}>
              {ASSETS.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </label>
          <label className="field-label">
            Amount / description
            <input value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="$4,200 / 2019 Silverado" />
          </label>
          <label className="field-label">
            Seizing agency
            <input value={agency} onChange={(e) => setAgency(e.target.value)} placeholder="Odessa PD / Ector County SO / DPS" />
          </label>
          <label className="field-label">
            Owner name (for outline)
            <input value={owner} onChange={(e) => setOwner(e.target.value)} placeholder="Full legal name" />
          </label>
        </div>
      </section>

      <div className="sku-grid">
        {clock(
          "State should file by (seizure + 30)",
          calc.stateFileBy,
          "Estimate under Tex. Code Crim. Proc. art. 59.04(a): the State generally must commence the forfeiture proceeding not later than the 30th day after seizure. If nothing was filed, ask the clerk and a lawyer about release.",
        )}
        {clock(
          "File your answer by (earlier estimate)",
          calc.answerBy,
          `Two estimates from service: 30 days after service = ${fmtDate(calc.answer30)}; citation-style Monday after 20 days = ${fmtDate(calc.answerCitation)}. Use the EARLIER date. Default judgment can follow a missed answer.`,
        )}
      </div>

      <section className="panel">
        <h2 className="display" style={{ fontSize: 32, marginTop: 0 }}>Claim checklist</h2>
        <ul className="ticks">
          <li>Get the seizure receipt / inventory and the cause number. Photograph everything.</li>
          <li>Pull proof of ownership and source of funds: title, bill of sale, pay stubs, bank records.</li>
          <li>Calendar the answer date above; file a written answer with the clerk — a phone call is not an answer.</li>
          <li>Serve a copy on the attorney representing the State; keep file-stamped copies of everything.</li>
          <li>Ask for a hearing. If you are an innocent owner, plead art. 59.02(c) facts specifically.</li>
          <li>Vehicles/phones needed for work or medical care: ask about release/bond pending hearing.</li>
          <li>Do not sign a waiver, agreed forfeiture, or “release” at the roadside or station without reading it.</li>
        </ul>
        <div className="row">
          <CopyButton text={outline} label="Copy answer outline" />
          <button type="button" className="btn btn-sm" onClick={() => window.print()}>
            Print this page
          </button>
        </div>
        <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>{outline}</pre>
      </section>
    </div>
  );
}
