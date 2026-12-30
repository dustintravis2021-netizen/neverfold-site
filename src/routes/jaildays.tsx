import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { CopyButton, Guardrail, useNow } from "@/components/nfm/dropin-ui";
import { fmtDate } from "@/lib/nfm/dates";

export const Route = createFileRoute("/jaildays")({
  head: () => ({
    meta: [
      { title: "Jail Days Counter — UNREPRESENTED" },
      {
        name: "description",
        content: "Days held, Texas Art. 17.151 release clocks (90/30/15 days), and a shareable family card.",
      },
    ],
  }),
  component: JailDaysPage,
});

const CLASSES = [
  { id: "felony", label: "Felony", days: 90, note: "Art. 17.151(b)(1): 90 days" },
  { id: "misd30", label: "Misdemeanor punishable by >180 days jail", days: 30, note: "Art. 17.151(b)(2): 30 days" },
  { id: "misd15", label: "Misdemeanor punishable by ≤180 days jail", days: 15, note: "Art. 17.151(b)(3): 15 days" },
] as const;

function JailDaysPage() {
  const now = useNow();
  const [booked, setBooked] = useState("");
  const [clsId, setClsId] = useState<(typeof CLASSES)[number]["id"]>("felony");
  const [name, setName] = useState("");
  const [county, setCounty] = useState("Ector County");
  const cls = CLASSES.find((c) => c.id === clsId) ?? CLASSES[0];

  const calc = useMemo(() => {
    if (!booked) return null;
    const start = new Date(booked);
    if (Number.isNaN(start.getTime())) return null;
    const heldMs = Math.max(0, now - start.getTime());
    const heldDays = Math.floor(heldMs / 86400000);
    const heldHours = Math.floor((heldMs % 86400000) / 3600000);
    const deadline = new Date(start.getTime() + cls.days * 86400000);
    const leftMs = deadline.getTime() - now;
    const leftDays = Math.ceil(leftMs / 86400000);
    return { start, heldDays, heldHours, deadline, leftDays, past: leftMs < 0 };
  }, [booked, cls.days, now]);

  const share = calc
    ? [
        `JAIL DAYS — ${name || "[Name]"}, ${county}`,
        `Booked: ${calc.start.toLocaleString("en-US")}`,
        `Held: ${calc.heldDays} day(s), ${calc.heldHours} hour(s) and counting.`,
        `Charge class: ${cls.label}. Texas Art. 17.151 clock: ${cls.days} days → ${fmtDate(calc.deadline)}.`,
        calc.past
          ? "That clock has PASSED. If the State is not ready for trial, Art. 17.151 says release on personal bond or reduced bail (exceptions apply). Ask counsel / file a motion."
          : `${calc.leftDays} day(s) left on the 17.151 clock.`,
        "Presumed innocent. Educational only, not legal advice. UNREPRESENTED — neverfold-site.vercel.app/jaildays",
      ].join("\n")
    : "";

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Jail days counter · Tex. Code Crim. Proc. art. 17.151</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Count the days.
        </h1>
        <p>
          Texas law puts a clock on sitting in jail before trial: if the State is not ready for
          trial within 90 days on a felony (30 or 15 days on misdemeanors), the judge must release
          the person on personal bond or reduce bail, with exceptions. Count it, share it, and put
          it in front of counsel before the clock runs out.
        </p>
        <Guardrail extra="Indictment, continuances, competency, and other holds can change the analysis. This counter starts the conversation; it does not decide it." />
      </div>

      <section className="panel">
        <div className="form-grid">
          <label className="field-label">
            Booked date &amp; time
            <input type="datetime-local" value={booked} onChange={(e) => setBooked(e.target.value)} />
          </label>
          <label className="field-label">
            Charge class
            <select value={clsId} onChange={(e) => setClsId(e.target.value as typeof clsId)}>
              {CLASSES.map((c) => (
                <option key={c.id} value={c.id}>{c.label} — {c.days} days</option>
              ))}
            </select>
          </label>
          <label className="field-label">
            Name (for share card)
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" />
          </label>
          <label className="field-label">
            County / jail
            <input value={county} onChange={(e) => setCounty(e.target.value)} />
          </label>
        </div>
      </section>

      {calc ? (
        <>
          <section className={`panel ${calc.past ? "edge-crimson" : calc.leftDays <= 14 ? "edge-amber" : "edge-olive"}`}>
            <div className="eyebrow">{cls.note}</div>
            <div className="display" style={{ fontSize: "clamp(38px, 9vw, 64px)" }}>
              {calc.heldDays} days held
            </div>
            <p style={{ margin: "4px 0" }}>
              Booked {calc.start.toLocaleString("en-US")} · {calc.heldDays}d {calc.heldHours}h so far.
            </p>
            <p style={{ margin: 0 }}>
              {calc.past
                ? `17.151 date was ${fmtDate(calc.deadline)} — PASSED ${Math.abs(calc.leftDays)} day(s) ago. If the State was not ready for trial, ask counsel about a motion for personal bond / bail reduction today.`
                : `17.151 date: ${fmtDate(calc.deadline)} — ${calc.leftDays} day(s) left. Calendar it, tell counsel, and be ready to file if the State is not ready.`}
            </p>
            <div className="bar-track" style={{ marginTop: 12 }} aria-hidden>
              <div
                className={calc.past ? "bar-crimson" : "bar-amber"}
                style={{ width: `${Math.min(100, Math.max(0, (calc.heldDays / cls.days) * 100))}%`, height: "100%" }}
              />
            </div>
          </section>
          <section className="panel">
            <h2 className="display" style={{ fontSize: 32, marginTop: 0 }}>Family share card</h2>
            <div className="row">
              <CopyButton text={share} label="Copy share card" />
            </div>
            <pre style={{ whiteSpace: "pre-wrap", marginTop: 12 }}>{share}</pre>
          </section>
        </>
      ) : (
        <section className="panel">
          <p style={{ margin: 0 }}>Enter the booking date/time to start the counter.</p>
        </section>
      )}

      <section className="panel">
        <h2 className="display" style={{ fontSize: 32, marginTop: 0 }}>Also check</h2>
        <ul className="ticks">
          <li>Magistration / probable-cause hearing timing and bail amount — ask for a bail-reduction hearing if bail is unaffordable.</li>
          <li>Other holds: warrants, parole/probation holds, immigration detainers, and other counties can keep someone in even after 17.151.</li>
          <li>Credit for time served: keep booking/release paper for every stay.</li>
          <li>Speedy-trial demand and indictment deadlines are separate clocks — counsel should calendar all of them.</li>
        </ul>
      </section>
    </div>
  );
}
