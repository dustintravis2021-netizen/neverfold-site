import { SentenceSummary } from "@/components/nfm/sentence-summary";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { ECTOR_PORTAL, JUDGES, JUDGE_RESEARCH_DATE } from "@/lib/nfm/judges";

export const Route = createFileRoute("/judges")({
  head: () => ({ meta: [{ title: "Ector County Court Desk | Never Fold" }] }),
  component: JudgesPage,
});

function JudgesPage() {
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState(JUDGES[0].id);
  useEffect(() => {
    const sync = () => {
      const id = window.location.hash.slice(1);
      if (JUDGES.some((judge) => judge.id === id)) {
        setSelectedId(id);
        setQuery("");
      }
    };
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, []);
  const shown = JUDGES.filter((judge) =>
    `${judge.name} ${judge.court} ${judge.facts.map((fact) => fact.text).join(" ")}`
      .toLowerCase()
      .includes(query.trim().toLowerCase()),
  );
  const selected = shown.find((judge) => judge.id === selectedId) ?? shown[0];

  return (
    <div className="court-desk">
      <header className="court-desk-heading">
        <div>
          <div className="desk-location">
            <span aria-hidden="true">◆</span> ECTOR COUNTY, TEXAS <span>/</span> PUBLIC OFFICE
            DIRECTORY
          </div>
          <h1>
            Court desk<span>.</span>
          </h1>
          <p>Find the judge. Contact the court. Check the source.</p>
        </div>
        <div className="desk-edition">
          <span>RESEARCH FILE / 001</span>
          <strong>5 district courts</strong>
          <span>Reviewed {JUDGE_RESEARCH_DATE}</span>
        </div>
      </header>

      <div className="case-attribution-note">
        <span className="note-marker" aria-hidden="true">
          !
        </span>
        <div>
          <strong>Looking for the judge in a specific case?</strong>
          <p>
            Our Ector County disposition archive does not identify the signing judges. These
            profiles are a court directory—not case assignments.
          </p>
        </div>
        <a href="#match-a-case">
          How to check <span aria-hidden="true">↓</span>
        </a>
      </div>

      <SentenceSummary />
      <div className="court-workspace">
        <aside className="court-finder" aria-label="Find a judge">
          <label htmlFor="judge-search">Name, court number or keyword</label>
          <div className="court-search">
            <span aria-hidden="true" />
            <input
              id="judge-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Try “161” or “Shrode”"
            />
          </div>
          <div className="finder-count" role="status">
            {shown.length} {shown.length === 1 ? "court" : "courts"} found{" "}
            <span>SELECT A FILE ↓</span>
          </div>
          <nav aria-label="Judge profiles" className="court-file-list">
            {shown.map((judge) => (
              <a
                key={judge.id}
                href={`#${judge.id}`}
                onClick={() => setSelectedId(judge.id)}
                aria-current={selected?.id === judge.id ? "true" : undefined}
                className={selected?.id === judge.id ? "court-file selected" : "court-file"}
              >
                <span className="court-file-number">{judge.court.split(" ")[0]}</span>
                <span>
                  <strong>{judge.name}</strong>
                  <span>District Court · Ector County</span>
                </span>
                <span className="court-file-arrow" aria-hidden="true">
                  →
                </span>
              </a>
            ))}
          </nav>
          {query && (
            <button type="button" className="finder-reset" onClick={() => setQuery("")}>
              Clear search ×
            </button>
          )}
          <p className="finder-footnote">
            Five district courts, not every judge in the county. County courts, visiting judges and
            associate judges are not fully covered.
          </p>
        </aside>

        {selected ? (
          <article
            key={selected.id}
            className="court-profile"
            id={selected.id}
            aria-labelledby="selected-judge-name"
          >
            <div className="profile-folder-tab">
              JUDGE FILE{" "}
              <span>
                {String(JUDGES.findIndex((judge) => judge.id === selected.id) + 1).padStart(2, "0")}{" "}
                / 05
              </span>
            </div>
            <div className="profile-masthead">
              <div>
                <div className="profile-court-label">{selected.court} / Ector County, Texas</div>
                <h2 id="selected-judge-name">{selected.name}</h2>
                <p>Listed on the official county court page.</p>
              </div>
              <span className="profile-court-seal" aria-hidden="true">
                {selected.court.split(" ")[0]}
                <span>
                  DISTRICT
                  <br />
                  COURT
                </span>
              </span>
            </div>
            <div className="profile-actions">
              <a href={`tel:${selected.phone}`}>
                <span className="action-caption">CALL THE COURT OFFICE</span>
                <strong>{selected.phone}</strong>
                <span aria-hidden="true">→</span>
              </a>
              <a href={selected.official} target="_blank" rel="noreferrer">
                <span className="action-caption">DOCKETS, FORMS & CONTACTS</span>
                <strong>Official court website</strong>
                <span aria-hidden="true">→</span>
              </a>
            </div>
            <section className="profile-at-a-glance" aria-labelledby="at-a-glance-heading">
              <div className="profile-section-number">01</div>
              <div>
                <h3 id="at-a-glance-heading">Office & practical information</h3>
                <p>{selected.facts[0].text}</p>
                <a href={selected.facts[0].source} target="_blank" rel="noreferrer">
                  Check the county listing →
                </a>
              </div>
            </section>
            <section className="profile-evidence" aria-labelledby="profile-details-heading">
              <div className="profile-section-title">
                <span>02</span>
                <h3 id="profile-details-heading">Explore the file</h3>
                <span>EXPAND TO READ +</span>
              </div>
              {selected.facts.slice(1).map((fact) => (
                <details key={fact.label} className="profile-disclosure">
                  <summary>
                    {fact.label}
                    <span aria-hidden="true">+</span>
                  </summary>
                  <div>
                    <p>{fact.text}</p>
                    <a href={fact.source} target="_blank" rel="noreferrer">
                      Source: {fact.sourceLabel} →
                    </a>
                  </div>
                </details>
              ))}
            </section>
            <section className="profile-conduct" aria-labelledby="conduct-heading">
              <div className="profile-section-title">
                <span>03</span>
                <h3 id="conduct-heading">Conduct & review records</h3>
              </div>
              {selected.review ? (
                <>
                  <div className="review-outcome">
                    <span>DOCUMENTED REVIEW OUTCOME</span>
                    <strong>{selected.review.title}</strong>
                    <span>{selected.review.date}</span>
                  </div>
                  <details className="profile-disclosure">
                    <summary>
                      What happened—and what the court decided<span aria-hidden="true">+</span>
                    </summary>
                    <div>
                      <p>{selected.review.text}</p>
                      <a href={selected.review.source} target="_blank" rel="noreferrer">
                        Read the majority and dissent →
                      </a>
                    </div>
                  </details>
                </>
              ) : (
                <div className="research-gap">
                  <strong>Not yet researched in full</strong>
                  <p>
                    No individual proceeding is documented in this file. That does not mean no
                    complaints or sanctions exist.
                  </p>
                </div>
              )}
            </section>
            <details className="profile-disclosure research-limits">
              <summary>
                What this file does not tell you<span aria-hidden="true">+</span>
              </summary>
              <div>
                <p>
                  Current term dates, campaign-finance totals, complete bar and disciplinary
                  history, appellate history, and case-to-judge matches have not been compiled. This
                  is a sourced starting file, not a live roster, rating, complete investigation, or
                  prediction of a case outcome. We do not infer conviction rates or sentencing
                  averages from an incomplete archive.
                </p>
              </div>
            </details>
            <footer className="profile-footer">
              <span>REVIEWED {JUDGE_RESEARCH_DATE}</span>
              <a href={`#${selected.id}`}>Permalink to this file →</a>
            </footer>
          </article>
        ) : (
          <div className="court-empty">
            <span aria-hidden="true">∅</span>
            <h2>No matching court file</h2>
            <p>Try a judge’s name or court number: 70, 161, 244, 358 or 446.</p>
            <button type="button" className="btn" onClick={() => setQuery("")}>
              Show all five courts
            </button>
          </div>
        )}
      </div>

      <section className="case-check-guide" id="match-a-case" aria-labelledby="case-check-heading">
        <div className="case-check-intro">
          <div className="desk-location">CASE LOOKUP / BEFORE YOU ATTRIBUTE</div>
          <h2 id="case-check-heading">
            Match the case.
            <br />
            Not just the name.
          </h2>
          <p>
            A current judge’s profile is not proof they handled an older disposition. Transfers and
            visiting judges matter.
          </p>
          <a className="btn" href={ECTOR_PORTAL} target="_blank" rel="noreferrer">
            Open clerk access information →
          </a>
        </div>
        <ol>
          <li>
            <span>1</span>
            <div>
              <strong>Find the exact cause number</strong>
              <p>Confirm the person’s identity. A matching name alone is not enough.</p>
            </div>
          </li>
          <li>
            <span>2</span>
            <div>
              <strong>Read the docket or signed judgment</strong>
              <p>Check the court, presiding judge and document date—not today’s roster.</p>
            </div>
          </li>
          <li>
            <span>3</span>
            <div>
              <strong>Keep the source with the attribution</strong>
              <p>
                No archived disposition has a verified judge match yet.{" "}
                <Link to="/records">View the archive →</Link>
              </p>
            </div>
          </li>
        </ol>
        <p className="case-access-note">
          The county describes free index/docket access. Document images may require approved
          enhanced access. No paid retrieval has been performed.
        </p>
      </section>
      <details className="court-research-links">
        <summary>
          More research: conduct records, campaign finance & corrections{" "}
          <span aria-hidden="true">+</span>
        </summary>
        <div>
          <a
            href="https://www.scjc.texas.gov/discipline/?page=2&ptype=1181&t=Public+Sanctions"
            target="_blank"
            rel="noreferrer"
          >
            State Commission on Judicial Conduct →
          </a>
          <a
            href="http://webservices.ethics.state.tx.us/search/cf/"
            target="_blank"
            rel="noreferrer"
          >
            Texas Ethics Commission campaign-finance search →
          </a>
          <p>
            Check review decisions as well as initial actions. Campaign-finance totals have not been
            extracted. To report an error, use Correction in the footer and include the source
            document. Public/professional information only; no private addresses or family dossiers.
            Not legal advice.
          </p>
        </div>
      </details>
    </div>
  );
}
