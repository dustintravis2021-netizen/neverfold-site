import { useState } from "react";
import audit from "@/lib/nfm/sentence-audit.json";

const totals = audit.reduce(
  (sum, row) => ({
    prison: sum.prison + row.prisonYears,
    stateJail: sum.stateJail + row.stateJailMonths,
    jail: sum.jail + row.jailDays,
  }),
  { prison: 0, stateJail: 0, jail: 0 },
);
const counted = audit.filter((row) => row.prisonYears || row.stateJailMonths || row.jailDays);
const flagged = audit.filter((row) => /excluded pending|prior-case reference/.test(row.note));

export function SentenceSummary() {
  const [query, setQuery] = useState("");
  const visible = counted.filter((row) =>
    `${row.name} ${row.publication} ${row.detail}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <section className="sentence-summary" aria-labelledby="sentence-summary-title">
      <div className="sentence-summary-heading">
        <div>
          <div className="eyebrow">ECTOR COUNTY, TEXAS / ARCHIVE CALCULATION</div>
          <h2 id="sentence-summary-title">The time in the records.</h2>
        </div>
        <a className="btn btn-sm" href="/ector-sentence-audit.csv" download>
          Download full audit ↓
        </a>
      </div>
      <p className="sentence-scope">
        {audit.length} published disposition entries · April 24–November 13, 2026 · Calculated
        January 1, 2027
      </p>
      <dl className="sentence-totals">
        <div>
          <dt>Reported prison terms</dt>
          <dd>
            {totals.prison.toLocaleString("en-US")} <span>years</span>
          </dd>
        </div>
        <div>
          <dt>Reported state-jail terms</dt>
          <dd>
            {totals.stateJail} <span>months</span>
          </dd>
        </div>
        <div>
          <dt>Reported county-jail terms</dt>
          <dd>
            {totals.jail} <span>days</span>
          </dd>
        </div>
      </dl>
      <p className="sentence-warning">
        <strong>County archive totals. Not per-judge totals.</strong> No counted entry identifies a
        verified sentencing judge. These sums are stated sentence terms—not time actually served.
        Concurrent terms may overlap, and repeat reporting cannot be fully ruled out without case
        numbers.
      </p>
      <details className="sentence-details">
        <summary>
          What was counted—and what was left out <span aria-hidden="true">+</span>
        </summary>
        <div>
          <p>
            We count clearly stated prison, state-jail and county-jail terms in the imported
            newspaper summaries. We count each stated term once, not once per charge. Multiple
            separately stated terms are added without assuming they run consecutively. Probation,
            deferred adjudication, suspended terms, and time-served credits are not added to custody
            totals. A dismissal can mention a sentence on another charge; these entries remain in
            the ledger with their original wording.
          </p>
          <p>
            Excluded: Anthony Cortez’s 99-year prior-sentence reference and four unclear entries
            below. The audit covers published summaries, not independently verified signed
            judgments. It is a dated snapshot, not a complete county sentencing census, a lifetime
            total, or a ranking of judges.
          </p>
          <ul>
            {flagged.map((row) => (
              <li key={row.index}>
                <a href={row.source} target="_blank" rel="noreferrer">
                  {row.name}
                </a>{" "}
                — {row.note}
              </li>
            ))}
          </ul>
        </div>
      </details>
      <details className="sentence-details">
        <summary>
          Inspect the {counted.length} counted entries <span aria-hidden="true">+</span>
        </summary>
        <div>
          <label className="sentence-search">
            Search the calculation ledger
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Name, date or offense"
            />
          </label>
          <p className="sentence-scope" role="status">
            {visible.length} counted entries shown
          </p>
          <div className="sentence-ledger">
            {visible.map((row) => (
              <article key={row.index}>
                <div>
                  <h3>{row.name}</h3>
                  <span>{row.publication} · Ector County</span>
                </div>
                <strong>
                  {[
                    row.prisonYears ? `${row.prisonYears} years prison` : "",
                    row.stateJailMonths ? `${row.stateJailMonths} months state jail` : "",
                    row.jailDays ? `${row.jailDays} days county jail` : "",
                  ]
                    .filter(Boolean)
                    .join(" + ")}
                </strong>
                <p>{row.detail}</p>
                <a href={row.source} target="_blank" rel="noreferrer">
                  Read the published source →
                </a>
              </article>
            ))}
          </div>
          {visible.length === 0 && (
            <p>No counted entries match. Clear the search to see the full ledger.</p>
          )}
        </div>
      </details>
    </section>
  );
}
