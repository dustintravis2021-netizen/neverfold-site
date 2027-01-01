import { useEffect, useMemo, useState } from "react";
import { ENHANCE, toolById } from "@/lib/nfm/catalog";
import {
  addBusinessDays,
  addDays,
  fmtDate,
  mondayAfter20,
  pad,
  splitRemain,
  todayIso,
} from "@/lib/nfm/dates";
import { TRAFFIC } from "@/lib/nfm/shelf";
import { useNfm } from "@/lib/nfm/state";

function buildPia(agency: string, name: string, ref: string, dt: string) {
  return [
    `Date: ${new Date().toLocaleDateString("en-US")}`,
    `To: Public Information Officer, ${agency || "[Agency Name]"}`,
    "Subject: TEXAS PUBLIC INFORMATION ACT REQUEST (TEX. GOV'T CODE CH. 552) & 48-HOUR EVIDENCE PRESERVATION NOTICE",
    `Reference: Incident Date ${dt || "[Date]"} / Report or Case No. ${ref || "[Case / Report #]"}`,
    "",
    "Dear Public Information Officer:",
    "",
    "Pursuant to the Texas Public Information Act (Tex. Gov't Code Ch. 552), I respectfully request copies of all non-exempt public records relating to the above-referenced incident, including:",
    "1. The offense / incident report",
    "2. CAD dispatch logs",
    "3. Releasable body-worn and dash-camera video",
    "4. Any supplemental reports naming witnesses",
    "",
    "PRESERVATION NOTICE: Please preserve all audio, video, dispatch, and digital metadata immediately so no automatic overwrite occurs while this request is processed.",
    "",
    "If any portion is exempt, release the rest and send a written § 552.301 response.",
    "",
    "Sincerely,",
    name || "[Requestor Name]",
  ].join("\n");
}

const BLANKS: { title: string; body: string }[] = [
  {
    title: "Art. 39.14 discovery request",
    body: [
      "Cause No. ________  Court: ________",
      "State of Texas v. ________",
      "",
      "Defendant requests, under Tex. Code Crim. Proc. Art. 39.14, copies of:",
      "- offense reports and supplements",
      "- witness names and statements",
      "- body-worn, dash, and jail video",
      "- lab reports and chain-of-custody logs",
      "",
      "This is a blank format. It is not a filing and not legal advice.",
    ].join("\n"),
  },
  {
    title: "Art. 17.151 custody-clock note",
    body: [
      "Cause No. ________",
      "Detention began: ________",
      "Level: felony 90 / Class A 30 / Class B 15",
      "Target date if the State is not ready: ________",
      "",
      "Blank reference only. Art. 17.151 applies when the State is not ready for trial.",
    ].join("\n"),
  },
  {
    title: "Motion for continuance — blank",
    body: [
      "Cause No. ________  Court: ________",
      "Current setting: ________",
      "Requested reset: ________",
      "Reason (one sentence of fact, not argument): ________",
      "",
      "Blank format. A judge does not have to grant it.",
    ].join("\n"),
  },
  {
    title: "Notice of address change",
    body: [
      "Cause No. ________",
      "Old address: ________",
      "New address: ________",
      "Phone: ________",
      "",
      "File with the clerk and keep the stamp. Missed notice is how bonds get forfeited.",
    ].join("\n"),
  },
];

const SOL_ROWS = [
  {
    id: "misd",
    label: "Most misdemeanors",
    clock: "2 years",
    note: "Art. 12.02. Usually runs from the date of the offense. Tolling can stop the clock.",
  },
  {
    id: "fel",
    label: "Most felonies",
    clock: "3 years",
    note: "Art. 12.01 default. A long list of felonies uses a different number. This is the fallback, not a charging chart.",
  },
  {
    id: "fid",
    label: "Fiduciary theft / some forgery",
    clock: "10 years",
    note: "Art. 12.01. Only the listed theft and forgery theories. Ordinary theft is not automatically 10 years.",
  },
  {
    id: "hom",
    label: "Murder / manslaughter",
    clock: "No limitation",
    note: "Art. 12.01. There is no default expiration on these.",
  },
];

const COURT_CHECKS = [
  "Government photo ID and the setting notice",
  "Three printed copies of anything you will hand up",
  "File-stamped clerk receipt if you filed today",
  "Phone silenced before the courtroom door",
  "Cause number written on the folder, not only in your head",
];

function useNow() {
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  return now;
}

function weekendFlag(d: Date | null) {
  if (!d) return "";
  if (d.getDay() === 6) return "This date is a Saturday. The clock does not pause for the weekend.";
  if (d.getDay() === 0) return "This date is a Sunday. The clock does not pause for the weekend.";
  return "";
}

function ClockCard({
  label,
  when,
  order,
  warn,
  on,
}: {
  label: string;
  when: Date | null;
  order: string;
  warn?: string;
  on?: boolean;
}) {
  const now = useNow();
  const remain = now != null ? splitRemain(when, now) : null;
  const hot = remain != null && !remain.past && remain.days < 3;
  const tone = remain?.past ? "dead" : hot ? "hot" : "";
  return (
    <div className={`readout ${tone} ${on ? "edge-amber" : ""}`}>
      <span className="t-lbl">{label}</span>
      <strong>{fmtDate(when)}</strong>
      {remain && (
        <div className="mono" style={{ fontSize: 13, marginTop: 4 }}>
          {remain.past ? "Past by " : "Left "}
          {remain.days}d {pad(remain.hours)}:{pad(remain.mins)}:{pad(remain.secs)}
        </div>
      )}
      <p style={{ margin: "8px 0 0" }}>{order}</p>
      {warn ? (
        <p className="mono" style={{ color: "var(--color-crimson)", fontSize: 12 }}>
          {warn}
        </p>
      ) : null}
    </div>
  );
}

export function ToolStage({ toolId }: { toolId: string }) {
  const tool = toolById(toolId);
  const nfm = useNfm();
  const f = nfm.fight;
  const [enhBase, setEnhBase] = useState("SJF");
  const [enhPriors, setEnhPriors] = useState(0);
  const [parYears, setParYears] = useState("6");
  const [sol, setSol] = useState("fel");
  const [blank, setBlank] = useState(0);
  const [clNum, setClNum] = useState("");
  const [clCourt, setClCourt] = useState("");
  const [clDate, setClDate] = useState("");

  const letter = useMemo(
    () => buildPia(f.piaAgency, f.piaName, f.piaCase, f.piaIncident),
    [f.piaAgency, f.piaName, f.piaCase, f.piaIncident],
  );

  useEffect(() => {
    if (!nfm.ready) return;
    const today = todayIso();
    const patch: Partial<typeof f> = {};
    if (!f.alrDate) patch.alrDate = today;
    if (!f.detentionStart) patch.detentionStart = today;
    if (!f.servedDate) patch.servedDate = today;
    if (!f.piaDate) patch.piaDate = today;
    if (!f.piaIncident) patch.piaIncident = today;
    if (Object.keys(patch).length) nfm.patchFight(patch);
  }, [nfm.ready]);

  const body = (() => {
    if (tool.id === "traffic") {
      return (
        <div className="stack">
          <p className="muted">
            Start with the court and instructions on your citation. These are existing reference
            examples, not a quote or a deadline confirmation. Check current amounts and options with
            the court or a lawyer.
          </p>
          {TRAFFIC.map((ticket) => (
            <article key={ticket.id} className="panel">
              <div className="between">
                <strong>{ticket.label}</strong>
                <span className="badge badge-amber">{ticket.fine}</span>
              </div>
              <div className="muted">Insurance: {ticket.insurance}</div>
              <p style={{ margin: "6px 0 0" }}>{ticket.move}</p>
            </article>
          ))}
        </div>
      );
    }

    if (tool.id === "alr15") {
      const due = addDays(f.alrDate, 15);
      return (
        <>
          <p className="muted">
            Tex. Transp. Code Ch. 524/724: 15 <strong>calendar</strong> days from the notice to
            request the ALR hearing. Day 15 is the request deadline, not the hearing.
          </p>
          <label className="field-label" htmlFor="alrDate">
            Date notice served
          </label>
          <input
            id="alrDate"
            type="date"
            value={f.alrDate}
            onChange={(e) => nfm.patchFight({ alrDate: e.target.value })}
          />
          <ClockCard
            label="Request the hearing by"
            when={due}
            order="Put the request in before this date. Waiting for a court setting does not stop it."
            warn={weekendFlag(due)}
          />
          <label className="checkline">
            <input
              type="checkbox"
              checked={f.alrAck}
              onChange={(e) => nfm.patchFight({ alrAck: e.target.checked })}
            />
            <span>These are calendar days. Saturday and Sunday count.</span>
          </label>
        </>
      );
    }

    if (tool.id === "art17151") {
      const levels = [
        { id: "15" as const, name: "Class B", days: 15 },
        { id: "30" as const, name: "Class A", days: 30 },
        { id: "90" as const, name: "Felony", days: 90 },
      ];
      return (
        <>
          <p className="muted">
            Art. 17.151 is a ready-or-release clock while someone is continuously detained and the
            State is not ready for trial. It is not an automatic release date. Educational sketch.
          </p>
          <label className="field-label" htmlFor="a17Date">
            Continuous detention start
          </label>
          <input
            id="a17Date"
            type="date"
            value={f.detentionStart}
            onChange={(e) => nfm.patchFight({ detentionStart: e.target.value })}
          />
          <div className="stack">
            {levels.map((lvl) => (
              <button
                key={lvl.id}
                type="button"
                className={f.level === lvl.id ? "pick on" : "pick"}
                onClick={() => nfm.patchFight({ level: lvl.id })}
              >
                <div className="between">
                  <strong>
                    {lvl.name} · {lvl.days} days
                  </strong>
                  <span className="mono">{fmtDate(addDays(f.detentionStart, lvl.days))}</span>
                </div>
              </button>
            ))}
          </div>
          <ClockCard
            label={`${f.level}-day target if the State is not ready`}
            when={addDays(f.detentionStart, Number(f.level))}
            order="Write this date next to the booking number. A ready announcement changes the picture."
          />
        </>
      );
    }

    if (tool.id === "trcp99b") {
      const day20 = addDays(f.servedDate, 20);
      const monday = mondayAfter20(f.servedDate);
      return (
        <>
          <p className="muted">
            People lose these by answering on day 20. TRCP 99(b) puts the answer at{" "}
            <strong>10:00 a.m. on the Monday after</strong> those 20 days, including many Ch. 59
            forfeiture suits.
          </p>
          <label className="field-label" htmlFor="trcpDate">
            Date citation served
          </label>
          <input
            id="trcpDate"
            type="date"
            value={f.servedDate}
            onChange={(e) => nfm.patchFight({ servedDate: e.target.value })}
          />
          <div className="stack">
            <div className="readout">
              <span className="t-lbl">Day 20 expires — not the deadline</span>
              <strong>{fmtDate(day20)}</strong>
            </div>
            <ClockCard
              label="Answer due · 10:00 a.m."
              when={monday}
              order="File before 10:00 a.m. that Monday. The strip at the top of the app uses this date."
            />
          </div>
        </>
      );
    }

    if (tool.id === "pia10") {
      const due = addBusinessDays(f.piaDate, 10);
      const hold = f.piaIncident ? addDays(f.piaIncident, 2) : null;
      return (
        <>
          <p className="muted">
            Ch. 552 generally gives the agency 10 <strong>business</strong> days to release records
            or ask the Attorney General. This sketch skips weekends only. A state holiday can push
            the date.
          </p>
          <label className="field-label" htmlFor="piaClockDate">
            Day you submitted the request
          </label>
          <input
            id="piaClockDate"
            type="date"
            value={f.piaDate}
            onChange={(e) => nfm.patchFight({ piaDate: e.target.value })}
          />
          <ClockCard
            label="Agency response sketch"
            when={due}
            order="If nothing arrives, the next move is a written follow-up, not a phone argument."
          />
          {hold && (
            <ClockCard
              label="48-hour hold from the incident date"
              when={hold}
              order="Preservation is separate from the 10-day response. Noon on the incident date plus 48 hours. Move it later if the stop was after noon."
            />
          )}
        </>
      );
    }

    if (tool.id === "parole") {
      const years = Math.min(99, Math.max(0, Number(parYears) || 0));
      const quarter = years * 0.25;
      const half = years * 0.5;
      const standard = Math.min(quarter, 15);
      const flat = years === 0 ? 0 : Math.min(30, Math.max(half, 2));
      const months = (n: number) => `${Math.round(n * 12)} months on this sketch.`;
      return (
        <>
          <p className="muted">
            § 508.145 sketch. Not a vote. Ordinary cases use one fourth, and the statute stops that
            date at 15 years. The aggravated list uses half the sentence in real days, never under 2
            years, and never over 30. Good time is not in the half-time number.
          </p>
          <label className="field-label" htmlFor="parYears">
            Sentence (years)
          </label>
          <input
            id="parYears"
            type="number"
            min={1}
            max={99}
            value={parYears}
            onChange={(e) => setParYears(e.target.value)}
          />
          <div className="stack">
            <div className="readout">
              <span className="t-lbl">Ordinary · one fourth, 15-year cap</span>
              <strong>{standard.toFixed(2)} years</strong>
              <p style={{ margin: "6px 0 0" }}>
                {months(standard)}
                {quarter > 15 ? " The raw quarter was longer. The cap cut it." : ""}
              </p>
            </div>
            <div className="readout">
              <span className="t-lbl">Aggravated · half, 2-year floor, 30-year cap</span>
              <strong>{flat.toFixed(2)} years</strong>
              <p style={{ margin: "6px 0 0" }}>
                {months(flat)}
                {half > 30 ? " The raw half was longer. The cap cut it." : ""}
                {years > 0 && half < 2
                  ? " The raw half was under two years. The floor raised it."
                  : ""}
              </p>
            </div>
          </div>
        </>
      );
    }

    if (tool.id === "bond-cost") {
      const amount = Number(f.bondAmt) || 0;
      const pct = Number(f.bondPct) || 0;
      const fee = amount * (pct / 100);
      const money = (n: number) =>
        n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
      return (
        <>
          <p className="muted">
            Same bond, three different piles of money. A bondsman quote can be higher than this
            percentage. Arithmetic, not an offer.
          </p>
          <div className="form-grid two">
            <div>
              <label className="field-label" htmlFor="bondAmt">
                Bond amount
              </label>
              <input
                id="bondAmt"
                type="number"
                min={500}
                step={500}
                value={f.bondAmt}
                onChange={(e) => nfm.patchFight({ bondAmt: e.target.value, bondTouched: true })}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="bondPct">
                Bondsman percent
              </label>
              <input
                id="bondPct"
                type="number"
                min={5}
                max={20}
                value={f.bondPct}
                onChange={(e) => nfm.patchFight({ bondPct: e.target.value, bondTouched: true })}
              />
            </div>
          </div>
          <div className="stack">
            <div className="readout edge-amber">
              <span className="t-lbl">Surety fee · usually gone</span>
              <strong>{money(fee)}</strong>
              <p style={{ margin: "6px 0 0" }}>
                You pay {money(fee)} and do not post the {money(amount)}. Dismissal does not refund
                the fee.
              </p>
            </div>
            <div className="readout">
              <span className="t-lbl">Cash bond · posted with the county</span>
              <strong>{money(amount)}</strong>
              <p style={{ margin: "6px 0 0" }}>
                The full amount sits with the court. It can come back if the bond is not forfeited.
              </p>
            </div>
            <div className="readout">
              <span className="t-lbl">Personal bond · if the court allows it</span>
              <strong>$0 fee</strong>
              <p style={{ margin: "6px 0 0" }}>
                Not something you buy. A judge or magistrate has to grant it. This line is the
                comparison, not a prediction.
              </p>
            </div>
          </div>
        </>
      );
    }

    if (tool.id === "enhancement") {
      const row = ENHANCE[enhBase] ?? ENHANCE.SJF;
      const labels = ["0 priors", "1 prior", "2+ habitual sketch"];
      return (
        <>
          <p className="muted">
            § 12.42 in one glance. Priors have to be final and usable, in order. The highlighted
            cell is the sketch. It does not decide the case.
          </p>
          <label className="field-label" htmlFor="enhBase">
            Charged felony, before priors
          </label>
          <select id="enhBase" value={enhBase} onChange={(e) => setEnhBase(e.target.value)}>
            <option value="SJF">State jail</option>
            <option value="F3">3rd degree</option>
            <option value="F2">2nd degree</option>
            <option value="F1">1st degree</option>
          </select>
          <div className="stack">
            {row.map((range, i) => (
              <button
                key={labels[i]}
                type="button"
                className={enhPriors === i ? "pick on" : "pick"}
                onClick={() => setEnhPriors(i)}
              >
                <div className="t-lbl">{labels[i]}</div>
                <strong>{range}</strong>
              </button>
            ))}
          </div>
          {enhPriors > 0 && (
            <p className="mono">
              Jump from the unenhanced range ({row[0]}) to {row[enhPriors]}.
            </p>
          )}
        </>
      );
    }

    if (tool.id === "sol") {
      const hit = SOL_ROWS.find((r) => r.id === sol) ?? SOL_ROWS[1];
      return (
        <>
          <p className="muted">
            Default Art. 12.01 / 12.02 map. Tolling, the defendant’s absence, and the specific
            statute change it. Not a decision to charge or to wait.
          </p>
          <div className="stack">
            {SOL_ROWS.map((r) => (
              <button
                key={r.id}
                type="button"
                className={sol === r.id ? "pick on" : "pick"}
                onClick={() => setSol(r.id)}
              >
                <div className="between">
                  <strong>{r.label}</strong>
                  <span className="mono">{r.clock}</span>
                </div>
              </button>
            ))}
          </div>
          <div className="readout">
            <span className="t-lbl">{hit.label}</span>
            <strong>{hit.clock}</strong>
            <p style={{ margin: "8px 0 0" }}>{hit.note}</p>
          </div>
        </>
      );
    }

    if (tool.id === "case-locker") {
      return (
        <>
          <p className="muted">On this phone only. Nothing is uploaded. Settings show days left.</p>
          <div className="form-grid two">
            <div>
              <label className="field-label" htmlFor="clNum">
                Case #
              </label>
              <input
                id="clNum"
                value={clNum}
                placeholder="26-1410-CR"
                onChange={(e) => setClNum(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="clCourt">
                Court
              </label>
              <input
                id="clCourt"
                value={clCourt}
                placeholder="Ector 358th"
                onChange={(e) => setClCourt(e.target.value)}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="clDate">
                Next setting
              </label>
              <input
                id="clDate"
                type="date"
                value={clDate}
                onChange={(e) => setClDate(e.target.value)}
              />
            </div>
          </div>
          <div className="row">
            <button
              type="button"
              className="btn btn-amber btn-sm"
              onClick={() => {
                const num = clNum.trim();
                if (!num) {
                  nfm.ping("Enter a case number");
                  return;
                }
                nfm.saveCase({ num, court: clCourt.trim() || "Ector County", date: clDate });
                setClNum("");
                nfm.ping("Case locked on this device");
              }}
            >
              Save local case
            </button>
            <button
              type="button"
              className="btn btn-sm"
              onClick={() => {
                const lines = nfm.cases
                  .map((c) => `${c.num} · ${c.court}${c.date ? ` · ${c.date}` : ""}`)
                  .join("\n");
                void navigator.clipboard?.writeText(lines || "No cases");
                nfm.ping(lines ? "Locker copied" : "Locker is empty");
              }}
            >
              Copy locker
            </button>
          </div>
          <CaseList />
        </>
      );
    }

    if (tool.id === "pia-letter") {
      const missing = [
        !f.piaName.trim() && "your name",
        !f.piaCase.trim() && "the report number",
        !f.piaIncident && "the incident date",
      ].filter(Boolean);
      return (
        <>
          <p className="muted">
            The letter now lists the four things agencies actually have to look for. Print isolates
            the letter. Copy marks the stamp on the fight file.
          </p>
          <div className="form-grid two">
            <div>
              <label className="field-label" htmlFor="piaAgency">
                Agency
              </label>
              <input
                id="piaAgency"
                value={f.piaAgency}
                onChange={(e) => nfm.patchFight({ piaAgency: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="piaName">
                Your name
              </label>
              <input
                id="piaName"
                value={f.piaName}
                placeholder="Full name"
                onChange={(e) => nfm.patchFight({ piaName: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="piaCase">
                Report / case #
              </label>
              <input
                id="piaCase"
                value={f.piaCase}
                placeholder="26-XXXXX"
                onChange={(e) => nfm.patchFight({ piaCase: e.target.value })}
              />
            </div>
            <div>
              <label className="field-label" htmlFor="piaInc">
                Incident date
              </label>
              <input
                id="piaInc"
                type="date"
                value={f.piaIncident}
                onChange={(e) => nfm.patchFight({ piaIncident: e.target.value })}
              />
            </div>
          </div>
          {missing.length > 0 && (
            <p className="mono" style={{ color: "var(--color-amber)" }}>
              Still blank: {missing.join(", ")}.
            </p>
          )}
          <textarea readOnly value={letter} aria-label="PIA letter preview" />
          <div className="row">
            <button
              type="button"
              className="btn btn-amber"
              onClick={() => {
                const node = document.getElementById("pia-print");
                if (node) node.textContent = letter;
                document.body.classList.add("printing-pia");
                window.print();
                window.setTimeout(() => document.body.classList.remove("printing-pia"), 500);
                nfm.patchFight({ letterCopied: true });
              }}
            >
              Print letter only
            </button>
            <button
              type="button"
              className="btn"
              onClick={() => {
                void navigator.clipboard?.writeText(letter);
                nfm.patchFight({ letterCopied: true });
                nfm.ping("Letter copied");
              }}
            >
              Copy text
            </button>
          </div>
        </>
      );
    }

    if (tool.id === "templates") {
      const item = BLANKS[blank] ?? BLANKS[0];
      return (
        <div className="stack">
          <p className="muted">Tap a format, then copy the blank. Fill it in your own words.</p>
          {BLANKS.map((b, i) => (
            <button
              key={b.title}
              type="button"
              className={blank === i ? "pick on" : "pick"}
              onClick={() => setBlank(i)}
            >
              {b.title}
            </button>
          ))}
          <textarea readOnly value={item.body} aria-label="Blank format" />
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              void navigator.clipboard?.writeText(item.body);
              nfm.ping("Blank copied");
            }}
          >
            Copy this blank
          </button>
        </div>
      );
    }

    if (tool.id === "etiquette") {
      const beats = [
        ["Before security", "ID out. Setting notice out. Phone already silent."],
        ["Docket sheet", "Find your name. If it is missing, ask the clerk, not the courtroom."],
        ["Your name is called", "Stand. Say “Your Honor.” State your name. Stop."],
        ["While someone else talks", "Do not answer them. Wait until the judge looks at you."],
        ["Before you leave", "Repeat the next date out loud so the reporter has it."],
      ];
      return (
        <div className="stack">
          {beats.map(([t, d], i) => (
            <div key={t} className="panel">
              <div className="eyebrow">Beat {i + 1}</div>
              <strong>{t}</strong>
              <div className="muted">{d}</div>
            </div>
          ))}
        </div>
      );
    }

    if (tool.id === "checklist") {
      const done = COURT_CHECKS.filter((item) => nfm.marks.includes(`ck:${item}`)).length;
      return (
        <div className="stack">
          <p className="mono">
            {done}/{COURT_CHECKS.length} packed. Checks stay on this phone.
          </p>
          {COURT_CHECKS.map((item) => (
            <label key={item} className="checkline panel">
              <input
                type="checkbox"
                checked={nfm.marks.includes(`ck:${item}`)}
                onChange={() => nfm.toggleMark(`ck:${item}`)}
              />
              <span>{item}</span>
            </label>
          ))}
        </div>
      );
    }

    if (tool.id === "rights-card") {
      const say = [
        "Hands on the wheel. Window down.",
        "I am recording this stop.",
        "Here is my license and proof of insurance.",
        "I do not consent to any search.",
        "I am going to remain silent.",
        "I want a lawyer before I answer questions.",
        "Am I free to leave?",
      ].join("\n");
      const record = [
        "Mount the phone before you reach for anything else.",
        "Do not grab it once the officer is at the window.",
        "A driver has to show license and insurance. Transp. Code 521.025. A passenger does not have to answer questions.",
        "You may record a conversation you are part of. Penal Code 16.02.",
        "Filming police at work in public is protected here. Turner v. Driver. Blocking them is not. Penal Code 38.15.",
        "If you are detained, a fake name is a crime. Silence is not, until you are arrested. Penal Code 38.02.",
        "Save a copy the same night. Do not delete it because someone told you to.",
      ].join("\n");
      return (
        <div className="stack">
          <p className="muted">
            Say the lines. Then stop talking. Do not add a speech on the shoulder.
          </p>
          <div className="panel edge-crimson">
            <div className="eyebrow">Say this, in this order</div>
            <p className="mono" style={{ whiteSpace: "pre-wrap", margin: 0 }}>
              {say}
            </p>
          </div>
          <div className="panel edge-amber">
            <div className="eyebrow">Record it</div>
            <p className="mono" style={{ whiteSpace: "pre-wrap", margin: 0 }}>
              {record}
            </p>
          </div>
          <button
            type="button"
            className="btn btn-amber"
            onClick={() => {
              void navigator.clipboard?.writeText(`${say}\n\n${record}`);
              nfm.ping("Stop card copied");
            }}
          >
            Copy the card
          </button>
        </div>
      );
    }

    return <p>That instrument is not on this rack. Pick one of the six steps above.</p>;
  })();

  return (
    <article className="panel panel-accent stack">
      <div>
        <div className="eyebrow">{tool.group}</div>
        <h2 className="display" style={{ fontSize: 36, margin: 0 }}>
          {tool.label}
        </h2>
      </div>
      {body}
      <div className="between" style={{ borderTop: "1px solid var(--color-line)", paddingTop: 10 }}>
        <span className="mono muted" style={{ fontSize: 11 }}>
          {tool.cta}
        </span>
        <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.addSku(tool.sku)}>
          Add {tool.sku}
        </button>
      </div>
    </article>
  );
}

function CaseList() {
  const nfm = useNfm();
  const now = useNow();
  if (!nfm.cases.length) return <p className="mono muted">No cases in the locker yet.</p>;
  return (
    <div className="stack">
      {nfm.cases.map((c, i) => {
        const when = c.date ? new Date(`${c.date}T09:00:00`) : null;
        const remain = now != null ? splitRemain(when, now) : null;
        return (
          <div key={c.num} className="between panel">
            <div>
              <strong className="mono">{c.num}</strong>
              <div className="muted">{c.court}</div>
              {remain && (
                <div
                  className="mono"
                  style={{ color: remain.past ? "var(--color-crimson)" : "var(--color-amber)" }}
                >
                  {remain.past
                    ? `${remain.days}d past the setting`
                    : `${remain.days}d until 9:00 a.m. setting`}
                </div>
              )}
            </div>
            <button type="button" className="btn btn-sm" onClick={() => nfm.removeCase(i)}>
              Del
            </button>
          </div>
        );
      })}
    </div>
  );
}
