import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { ECTOR_PORTAL, JUDGES, JUDGE_RESEARCH_DATE } from "@/lib/nfm/judges";

export const Route = createFileRoute("/judges")({
  head: () => ({ meta: [{ title: "Ector County Judge Data Sheets | Never Fold" }] }),
  component: JudgesPage,
});

function JudgesPage() {
  const [query, setQuery] = useState("");
  const shown = JUDGES.filter((judge) =>
    `${judge.name} ${judge.court} ${judge.facts.map((f) => f.text).join(" ")}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  return (
    <div className="stack judge-sheets">
      <header>
        <div className="eyebrow">Public office / Source-backed research</div>
        <h1 className="display">
          Know the court.
          <br />
          <em>Read the record.</em>
        </h1>
        <p>
          Ector County, Texas · Five district-court judge data sheets · Sources checked{" "}
          {JUDGE_RESEARCH_DATE}.
        </p>
        <p className="muted">
          A starting file, not a live roster, a rating, or a complete investigation. Each fact links
          to its source. Official office information is separate from historical biography and
          disciplinary proceedings. Coverage does not yet include every county court, justice of the
          peace, visiting judge, or associate judge.
        </p>
      </header>
      <section className="panel" aria-labelledby="case-match-heading">
        <h2 id="case-match-heading">Which judge handled this disposition?</h2>
        <p>
          The current published felony archive is from <strong>Ector County</strong>. The imported
          rows do not contain verified case numbers, court assignments or signing judges. No
          disposition here has been matched to a judge yet. A judge holding office today does not
          establish who handled an older case.
        </p>
        <ol>
          <li>
            Find the exact cause number and confirm the person’s identity; a name match alone is not
            enough.
          </li>
          <li>
            Check the assigned court and the case-specific docket or signed judgment. Visiting
            judges and transfers can change who presided.
          </li>
          <li>
            Keep the source document, document date, court and signing judge together before
            publishing an attribution.
          </li>
        </ol>
        <div className="row">
          <a className="btn btn-amber" href={ECTOR_PORTAL} target="_blank" rel="noreferrer">
            Official clerk portal information →
          </a>
          <Link to="/records" className="btn">
            View archived dispositions →
          </Link>
        </div>
        <p className="muted">
          The county describes free index/docket access; document images may require approved
          enhanced access. No paid access or bulk case retrieval has been performed.
        </p>
      </section>
      <label className="field-label">
        Find a judge, court, or background detail
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Name, court number, or keyword"
        />
      </label>
      <p role="status" className="muted">
        {shown.length} of {JUDGES.length} judge sheets
      </p>
      <nav className="jump" aria-label="Judge sheet index">
        {shown.map((judge) => (
          <a href={`#${judge.id}`} key={judge.id}>
            {judge.name} / {judge.court}
          </a>
        ))}
      </nav>
      {shown.map((judge) => (
        <article className="panel judge-sheet" id={judge.id} key={judge.id}>
          <div className="eyebrow">Ector County, Texas / {judge.court}</div>
          <h2 className="display">{judge.name}</h2>
          <div className="row">
            <a className="btn btn-sm" href={judge.official} target="_blank" rel="noreferrer">
              Official court page →
            </a>
            <a className="btn btn-sm" href={`tel:${judge.phone}`}>
              Court office · {judge.phone}
            </a>
            <a className="btn btn-sm" href={`#${judge.id}`}>
              Link to this sheet
            </a>
          </div>
          <dl className="judge-facts">
            {judge.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>
                  <p>{fact.text}</p>
                  <a href={fact.source} target="_blank" rel="noreferrer">
                    Source: {fact.sourceLabel} →
                  </a>
                </dd>
              </div>
            ))}
          </dl>
          <section className="judge-review" aria-label={`${judge.name} public conduct records`}>
            <h3>Public conduct records / review status</h3>
            {judge.review ? (
              <>
                <strong>{judge.review.title}</strong>
                <p>{judge.review.text}</p>
                <a href={judge.review.source} target="_blank" rel="noreferrer">
                  Read the majority and dissent · {judge.review.date} →
                </a>
              </>
            ) : (
              <p>
                No individual conduct proceeding has been documented in this sheet. Research is
                incomplete. This is <strong>not</strong> a finding that no complaints, sanctions,
                reviews, or other proceedings exist.
              </p>
            )}
          </section>
          <p className="muted">
            Not yet compiled: verified current term dates, campaign-finance totals, complete
            bar/disciplinary history, appellate history, and judge-linked disposition data. No
            conviction rates, sentencing averages or “toughness” scores are inferred from the
            incomplete archive.
          </p>
          <small>
            Source review: {JUDGE_RESEARCH_DATE} · Professional/public-office information only. No
            private addresses, private contacts or family dossiers.
          </small>
        </article>
      ))}
      {shown.length === 0 && <p>No judge sheets match. Try a court number such as 161.</p>}
      <section className="panel">
        <h2>Keep researching from the source</h2>
        <ul className="research-links">
          <li>
            <a
              href="https://www.scjc.texas.gov/discipline/?page=2&ptype=1181&t=Public+Sanctions"
              target="_blank"
              rel="noreferrer"
            >
              State Commission on Judicial Conduct · public sanctions
            </a>{" "}
            — check later review decisions, not just the initial action.
          </li>
          <li>
            <a
              href="http://webservices.ethics.state.tx.us/search/cf/"
              target="_blank"
              rel="noreferrer"
            >
              Texas Ethics Commission · campaign-finance search
            </a>{" "}
            — search by the exact filer and reporting period; no totals have been extracted here.
          </li>
          <li>
            <a href={ECTOR_PORTAL} target="_blank" rel="noreferrer">
              Ector County · case index and document-access information
            </a>{" "}
            — case-level attribution needs the actual record.
          </li>
        </ul>
        <p className="muted">
          Report a factual error using the site’s Correction control and include the source
          document. Allegations, findings and dismissed proceedings must remain distinguishable. Not
          legal advice or a prediction of any case outcome.
        </p>
      </section>
    </div>
  );
}
