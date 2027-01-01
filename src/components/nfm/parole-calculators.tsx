import { useMemo, useState } from "react";
import { PAROLE_FY } from "@/lib/nfm/parole-rate";

type Rule = "ordinary" | "agg" | "capital40" | "repeat35" | "zone5" | "intox10" | "none" | "sjf";
type Sex = "male" | "female";
type Severity = "Highest" | "High" | "Moderate" | "Low";
type Risk = "Highest" | "High" | "Moderate" | "Low";

const RULES: { id: Rule; label: string }[] = [
  { id: "ordinary", label: "Ordinary felony · ¼ with good time, 15-year cap" },
  { id: "agg", label: "42A.054 / deadly weapon / 71.02 / 71.023 · half, no good time" },
  { id: "capital40", label: "Capital life · 40 calendar years" },
  { id: "repeat35", label: "Penal Code 12.42(c)(2) · 35 calendar years" },
  { id: "zone5", label: "Drug-free zone increase · 5 calendar years or the sentence" },
  { id: "intox10", label: "49.09(b-2)(2) · 10 calendar years" },
  { id: "none", label: "Death, LWOP, or an offense with no parole" },
  { id: "sjf", label: "State jail · this clock does not apply" },
];

const MATRIX: Record<Sex, Record<Severity, Record<Risk, number>>> = {
  male: {
    Highest: { Highest: 1, High: 2, Moderate: 2, Low: 3 },
    High: { Highest: 2, High: 3, Moderate: 4, Low: 4 },
    Moderate: { Highest: 2, High: 3, Moderate: 5, Low: 6 },
    Low: { Highest: 3, High: 4, Moderate: 6, Low: 7 },
  },
  female: {
    Highest: { Highest: 2, High: 2, Moderate: 2, Low: 3 },
    High: { Highest: 3, High: 3, Moderate: 4, Low: 4 },
    Moderate: { Highest: 3, High: 3, Moderate: 5, Low: 6 },
    Low: { Highest: 4, High: 4, Moderate: 6, Low: 7 },
  },
};

function addMonths(base: Date, months: number) {
  const d = new Date(base);
  d.setMonth(d.getMonth() + months);
  return d;
}
function fmt(d: Date | null) {
  if (!d || Number.isNaN(d.getTime())) return "—";
  return d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
}
function riskFromPoints(sex: Sex, points: number): Risk {
  if (sex === "male") {
    if (points <= 3) return "Low";
    if (points <= 6) return "Moderate";
    if (points <= 9) return "High";
    return "Highest";
  }
  if (points <= 5) return "Low";
  if (points <= 9) return "Moderate";
  return "High";
}

export function ParoleCalculators() {
  const [begin, setBegin] = useState("");
  const [years, setYears] = useState("10");
  const [months, setMonths] = useState("0");
  const [rule, setRule] = useState<Rule>("ordinary");
  const [goodDays, setGoodDays] = useState("");
  const [review, setReview] = useState("first");
  const [sex, setSex] = useState<Sex>("male");
  const [severity, setSeverity] = useState<Severity>("Moderate");
  const [useTotals, setUseTotals] = useState(true);
  const [staticPts, setStaticPts] = useState("4");
  const [dynamicPts, setDynamicPts] = useState("2");
  const [riskPick, setRiskPick] = useState<Risk>("Moderate");

  const clock = useMemo(() => {
    const y = Math.max(0, Number(years) || 0);
    const m = Math.max(0, Number(months) || 0);
    const sentenceMonths = y * 12 + m;
    const start = begin ? new Date(begin + "T12:00:00") : null;
    if (rule === "none") return { title: "Not eligible", line: "Death, life without parole, and the offenses listed in Government Code 508.145(a) do not have a parole date.", date: null as Date | null, pull: null as Date | null };
    if (rule === "sjf") return { title: "Wrong clock", line: "A state-jail sentence is not this parole formula. Do not print a prison eligibility date for it.", date: null, pull: null };
    if (!start || Number.isNaN(start.getTime()) || sentenceMonths <= 0) {
      return { title: "Need a start date and a sentence", line: "Sentence begin date, years, and the offense rule. Good time is optional and only counts on the ordinary clock.", date: null, pull: null };
    }
    let date: Date;
    let line: string;
    if (rule === "ordinary") {
      const quarter = addMonths(start, Math.round(sentenceMonths / 4));
      const cap = addMonths(start, 15 * 12);
      const target = quarter < cap ? quarter : cap;
      const earned = goodDays === "" ? null : Math.max(0, Number(goodDays) || 0);
      if (earned == null) {
        return {
          title: "Combined-time target, not a release date",
          line: "Ordinary eligibility is calendar time plus good-conduct time equal to one-fourth of the sentence, or 15 years, whichever is less. Without the time-sheet good-time balance, this date is the target if good time were zero.",
          date: target,
          pull: addMonths(target, review === "first" ? -6 : -4),
        };
      }
      date = new Date(target);
      date.setDate(date.getDate() - earned);
      if (date < start) date = start;
      line = `Subtracted ${earned.toLocaleString("en-US")} good-conduct days already on the time sheet from the one-fourth / 15-year target. Future good time is not guessed.`;
    } else if (rule === "agg") {
      const halfMonths = Math.round(sentenceMonths / 2);
      const used = Math.min(30 * 12, Math.max(24, halfMonths));
      date = addMonths(start, used);
      line = "Calendar time only. Half the sentence or 30 years, whichever is less, and never under 2 years. Good time does not move this date.";
    } else if (rule === "capital40") {
      date = addMonths(start, 40 * 12);
      line = "40 calendar years. Good time does not count. Eligibility is not a vote to release.";
    } else if (rule === "repeat35") {
      date = addMonths(start, 35 * 12);
      line = "35 calendar years under Penal Code 12.42(c)(2). Good time does not count.";
    } else if (rule === "zone5") {
      date = addMonths(start, Math.min(60, sentenceMonths));
      line = "Five calendar years, or the full sentence if it is shorter. Good time does not count.";
    } else {
      date = addMonths(start, 10 * 12);
      line = "Ten calendar years before parole eligibility, and the same ten-year calendar floor applies before mandatory supervision.";
    }
    const pull = addMonths(date, review === "first" ? -6 : -4);
    return { title: "Eligibility sketch", line, date, pull };
  }, [begin, years, months, rule, goodDays, review]);

  const score = useMemo(() => {
    const risk = useTotals
      ? riskFromPoints(sex, Math.min(19, Math.max(0, (Number(staticPts) || 0) + (Number(dynamicPts) || 0))))
      : riskPick;
    const femaleHighest = sex === "female" && risk === "Highest";
    const usedRisk: Risk = femaleHighest ? "High" : risk;
    const level = MATRIX[sex][severity][usedRisk];
    const row = PAROLE_FY.levels.find((r) => r.level === level);
    return { risk: usedRisk, level, row, femaleHighest };
  }, [sex, severity, useTotals, staticPts, dynamicPts, riskPick]);

  return (
    <section className="stack">
      <article className="panel">
        <div className="eyebrow">Calculator 1 · eligibility clock</div>
        <p className="muted">Government Code 508.145 as it reads now. The law on the offense date controls if it was different. This is not a release date and not the Board’s vote.</p>
        <label className="field-label">Sentence begin date</label>
        <input type="date" value={begin} onChange={(e) => setBegin(e.target.value)} />
        <div className="form-grid two">
          <div>
            <label className="field-label">Years</label>
            <input type="number" min={0} max={99} value={years} onChange={(e) => setYears(e.target.value)} />
          </div>
          <div>
            <label className="field-label">Extra months</label>
            <input type="number" min={0} max={11} value={months} onChange={(e) => setMonths(e.target.value)} />
          </div>
        </div>
        <label className="field-label">Which clock</label>
        <select value={rule} onChange={(e) => setRule(e.target.value as Rule)}>
          {RULES.map((r) => (
            <option key={r.id} value={r.id}>{r.label}</option>
          ))}
        </select>
        {rule === "ordinary" && (
          <>
            <label className="field-label">Good-conduct days already earned · leave blank if unknown</label>
            <input type="number" min={0} value={goodDays} onChange={(e) => setGoodDays(e.target.value)} placeholder="From the time sheet, not a guess" />
          </>
        )}
        <label className="field-label">Which review</label>
        <select value={review} onChange={(e) => setReview(e.target.value)}>
          <option value="first">First review · file pulled about 6 months out</option>
          <option value="later">Later review · file pulled about 4 months out</option>
        </select>
        <div className="readout edge-amber" style={{ marginTop: 12 }}>
          <span className="t-lbl">{clock.title}</span>
          <strong>{fmt(clock.date)}</strong>
          <p style={{ margin: "8px 0 0" }}>{clock.line}</p>
          {clock.pull && <p className="mono">File-pull window opens about {fmt(clock.pull)}. A packet that is not in the file before the sequential vote does not exist for that vote.</p>}
        </div>
      </article>

      <article className="panel">
        <div className="eyebrow">Calculator 2 · guidelines score</div>
        <p className="muted">The Board does not publish the point value of each factor. Do not invent them. Enter the static total (0–10) and dynamic total (0–9) from the parole summary, or pick the risk level if that is all the paper shows. Low points mean lower risk.</p>
        <div className="form-grid two">
          <div>
            <label className="field-label">Sex on the risk scale</label>
            <select value={sex} onChange={(e) => setSex(e.target.value as Sex)}>
              <option value="male">Male scale</option>
              <option value="female">Female scale</option>
            </select>
          </div>
          <div>
            <label className="field-label">Offense severity class</label>
            <select value={severity} onChange={(e) => setSeverity(e.target.value as Severity)}>
              <option>Low</option>
              <option>Moderate</option>
              <option>High</option>
              <option>Highest</option>
            </select>
          </div>
        </div>
        <label className="checkline">
          <input type="checkbox" checked={useTotals} onChange={(e) => setUseTotals(e.target.checked)} />
          <span>I have the point totals from the summary</span>
        </label>
        {useTotals ? (
          <div className="form-grid two">
            <div>
              <label className="field-label">Static points · 0–10</label>
              <input type="number" min={0} max={10} value={staticPts} onChange={(e) => setStaticPts(e.target.value)} />
            </div>
            <div>
              <label className="field-label">Dynamic points · 0–9</label>
              <input type="number" min={0} max={9} value={dynamicPts} onChange={(e) => setDynamicPts(e.target.value)} />
            </div>
          </div>
        ) : (
          <>
            <label className="field-label">Risk level on the summary</label>
            <select value={riskPick} onChange={(e) => setRiskPick(e.target.value as Risk)}>
              <option>Low</option>
              <option>Moderate</option>
              <option>High</option>
              <option>Highest</option>
            </select>
          </>
        )}
        <p className="muted">Static: age at first commitment, felony revocations, prior incarcerations, employment history, commitment offense. Dynamic: current age, confirmed gang status, programs this incarceration, disciplinary conduct, custody level.</p>
        <div className="readout edge-amber">
          <span className="t-lbl">Guidelines level · {score.risk} risk × {severity} severity</span>
          <strong>Level {score.level}</strong>
          <p style={{ margin: "8px 0 0" }}>
            FY 2025 actual approval rate for this level: {score.row?.rate}. Board band: {score.row?.band}. {score.row?.approved.toLocaleString("en-US")} approved of {score.row?.considered.toLocaleString("en-US")} cases. The panel is not bound by the band.
          </p>
          {score.femaleHighest && <p className="mono">The female scale has no Highest-risk column. 10 or more points is High risk on that scale.</p>}
        </div>
      </article>
    </section>
  );
}
