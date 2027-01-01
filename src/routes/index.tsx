import { useEffect, useRef } from "react";
import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { StreetWire } from "@/components/nfm/street-wire";
import { ResearchFile } from "@/components/nfm/research-file";
import { PreparationDesk } from "@/components/nfm/preparation-desk";
import { ToolStage } from "@/components/nfm/tool-stage";
import { MISSIONS, skuById } from "@/lib/nfm/catalog";
import { fmtDate, mondayAfter20, todayIso } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/")({
  head: () => pageSeo("/"),
  component: StartPage,
});

function focusSection(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.focus({ preventScroll: true });
  target.scrollIntoView({
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    block: "start",
  });
}

function StartPage() {
  const nfm = useNfm();
  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const pendingFocus = useRef<string | null>(null);

  useEffect(() => {
    // Move only after an explicit selection, never when a saved situation is restored.
    if (pendingFocus.current && nfm.ready) {
      const target = pendingFocus.current;
      pendingFocus.current = null;
      focusSection(target);
    }
  }, [nfm.fight, nfm.ready]);

  const flagship = skuById("TX-01");
  const inside = skuById("TX-07");

  return (
    <div className="stack home-workspace">
      <header className="home-experience" aria-labelledby="home-heading">
        <div className="lead home-intro">
          <div className="eyebrow">Never Fold Media · Texas · not a law firm</div>
          <div className="home-edition">
            Dustin Anthony Travis / Never Fold Media <span aria-hidden="true">/</span> For both
            sides of the wall.
          </div>
          <h1 className="hero-title display" id="home-heading">
            KNOW THE RULES.
            <br />
            <em>KEEP THE RECEIPTS.</em>
          </h1>
          <p>
            The books question the pressure, delay and confusion behind the courthouse language. The
            tools help you work through the paper. For the person facing a case, the family making
            the calls, and the person inside who refuses to stop learning.
          </p>
          <div className="home-actions">
            <Link className="btn btn-amber" to="/store">
              Read the books <span aria-hidden="true">↗</span>
            </Link>
            <a className="btn" href="#choose-fight">
              Work the paper <span aria-hidden="true">↓</span>
            </a>
            <Link className="btn" to="/tools" search={{ tool: "rights-card" }}>
              Open the free tools
            </Link>
          </div>
          <p className="home-reassurance muted">
            Books with a point of view. Records with sources. Tools you can use without buying.
          </p>
        </div>
        <ResearchFile />
      </header>

      <section className="author-position" aria-labelledby="author-position-heading">
        <div className="eyebrow">From the manuscript / The Manual No One Wanted You to Read</div>
        <h2 id="author-position-heading">“you don’t need permission to be competent.”</h2>
        <p className="author-byline">— Dustin Anthony Travis</p>
        <p>
          That’s the thread running through Never Fold: learn the language, document what happened,
          keep copies, and ask questions that deserve an answer. The books bring the argument. The
          public records and tools give you material to examine for yourself.
        </p>
        <Link to="/store" className="btn">
          Explore the books & memberships →
        </Link>
      </section>

      <nav className="street-entries" aria-label="Find your starting point">
        <Link to="/tools" search={{ tool: "traffic" }}>
          <span className="street-entry-code">01 / THE TICKET</span>
          <strong>GOT A TICKET.</strong>
          <span>Read the citation. Know what to ask. ↗</span>
        </Link>
        <a href="#choose-fight">
          <span className="street-entry-code">02 / THE CASE</span>
          <strong>GOT A CASE.</strong>
          <span>Facts. Dates. Questions. Build your file. ↓</span>
        </a>
        <Link to="/family">
          <span className="street-entry-code">03 / COUNTY JAIL</span>
          <strong>SOMEONE IN JAIL.</strong>
          <span>For the family doing the calling and waiting. ↗</span>
        </Link>
        <Link to="/inside">
          <span className="street-entry-code">04 / THE INSIDE</span>
          <strong>SOMEONE IN PRISON.</strong>
          <span>Keep the letters. Track the process. ↗</span>
        </Link>
      </nav>

      <StreetWire />

      <section className="stack mission-section" aria-labelledby="choose-fight">
        <div className="section-heading">
          <div>
            <div className="eyebrow">The working desk / Start with the paper you have</div>
            <h2 className="display" id="choose-fight" tabIndex={-1}>
              Pick the fight. Get organized.
            </h2>
          </div>
          <p className="muted">
            Not a promise to beat a case. A place to start asking better questions.
          </p>
        </div>
        <div className="missions" id="fights">
          {MISSIONS.map((m, i) => {
            const on = mission?.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                className={on ? `mission on ${m.edge}` : `mission ${m.edge}`}
                aria-pressed={on}
                aria-controls="mission-tools"
                disabled={!nfm.ready}
                onClick={() => {
                  pendingFocus.current = "mission-heading";
                  nfm.armMission(m.id, todayIso());
                }}
              >
                <span className="code" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="display" style={{ fontSize: 34, display: "block" }}>
                    {m.title}
                  </span>
                  <span className="muted" style={{ fontSize: 13 }}>
                    {m.line}
                  </span>
                </span>
                <span className="mission-open" aria-hidden="true">
                  {on ? "✓" : "↗"}
                </span>
              </button>
            );
          })}
        </div>
        {nfm.ready && mission && (
          <a className="btn btn-amber mission-continue" href="#mission-heading">
            Continue to {mission.title} tools ↓
          </a>
        )}
      </section>

      {nfm.ready && mission ? (
        <Lane
          onChangeSituation={() => {
            pendingFocus.current = "choose-fight";
            nfm.clearMission();
          }}
        />
      ) : null}

      <section className="stack" aria-labelledby="reading-heading">
        <div className="section-heading">
          <div>
            <div className="eyebrow">The books / By Dustin Anthony Travis</div>
            <h2 className="display" id="reading-heading">
              Not a pep talk. A closer look.
            </h2>
          </div>
          <Link to="/store">Browse all books →</Link>
        </div>
        <div className="deck-2 book-options">
          <article className="panel edge-crimson">
            <div className="t-lbl">Inside</div>
            <h2 className="display" style={{ fontSize: 30, margin: "4px 0" }}>
              For the person inside
            </h2>
            <p className="muted">
              {inside?.title}. Paperback, mailed by the publisher to the jail or prison. Not from a
              relative.
            </p>
            {inside && (
              <button
                type="button"
                className="btn btn-amber btn-sm"
                onClick={() => nfm.addSku(inside.id)}
              >
                Add · ${inside.price}
              </button>
            )}
          </article>
          <article className="panel edge-amber">
            <div className="t-lbl">Outside</div>
            <h2 className="display" style={{ fontSize: 30, margin: "4px 0" }}>
              For the ones holding it down outside
            </h2>
            <p className="muted">
              {flagship?.title}. For the person at home keeping track of the papers, the calls and
              the questions.
            </p>
            {flagship && (
              <button
                type="button"
                className="btn btn-amber btn-sm"
                onClick={() => nfm.addSku(flagship.id)}
              >
                Add · ${flagship.price}
              </button>
            )}
          </article>
        </div>
      </section>

      <section className="panel">
        <div className="eyebrow">The author’s position / Why Never Fold exists</div>
        <p>
          These books argue that confusion, delay and exhaustion can push people toward decisions
          they don’t fully understand. The response running through the manuscripts is discipline,
          documentation and learning how the process works—not another empty slogan.
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>
          Question the process. Check the source. Keep the receipt. The books are commentary and
          education, not case-specific legal advice. Representing yourself carries serious risks;
          neither a manual nor a stack of filings guarantees a better outcome.
        </p>
      </section>

      <nav className="jump">
        <Link to="/inside">Prison, parole, revocation</Link>
        <Link to="/family">Family desk</Link>
        <Link to="/intel">Courthouses</Link>
        <Link to="/tools" search={{ tool: "art17151" }}>
          Clocks and tickets
        </Link>
        <Link to="/portal">Case worksheet</Link>
        <Link to="/records">Public records</Link>
      </nav>

      <section className="home-records" aria-label="Public records">
        <nav className="row" aria-label="Public record links">
          <span className="muted">Public records</span>
          <Link to="/records" search={{ view: "BLOTTER" }}>
            Police Blotter
          </Link>
          <Link to="/records" search={{ view: "ROLL", kind: "DISPOSITION" }}>
            Felony Dispositions
          </Link>
        </nav>
        <p className="muted">
          Published records, not a finding of guilt. An indictment is an accusation, not a
          conviction. Check the original source. Not legal advice or for employment, housing,
          credit, or insurance screening.
        </p>
      </section>
    </div>
  );
}

function Lane({ onChangeSituation }: { onChangeSituation: () => void }) {
  const nfm = useNfm();
  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  if (!mission) return null;
  const sku = skuById(mission.sku);
  const due = deadlineOf(nfm.fight);
  const f = nfm.fight;

  return (
    <section id="mission-tools" className={`panel ${mission.edge} stack`}>
      <div className="between">
        <div>
          <div className="eyebrow">Your situation · {mission.kicker}</div>
          <h2
            id="mission-heading"
            tabIndex={-1}
            className="display"
            style={{ fontSize: "clamp(36px, 9vw, 56px)", margin: 0 }}
          >
            {mission.title}
          </h2>
        </div>
        <button type="button" className="btn btn-sm" onClick={onChangeSituation}>
          Change situation
        </button>
      </div>
      <p style={{ margin: 0 }}>{mission.line}</p>
      <PreparationDesk key={mission.id} missionId={mission.id} title={mission.title} />
      <div className="free-tools-heading">
        <div className="eyebrow">Keep going / Free resources</div>
        <h3 id="free-tools-heading" tabIndex={-1}>
          Tools & guidance for {mission.title}
        </h3>
        <p className="muted">
          Use your original papers. These resources help you prepare questions, not decide your
          case.
        </p>
      </div>

      {mission.id === "family" ? <FamilyScript /> : null}

      {mission.id === "debt" && (
        <div className="readout">
          <span className="t-lbl">Justice court · day 14 from service</span>
          <strong>{fmtDate(due)}</strong>
          <p style={{ margin: "8px 0 0" }}>
            JP debt claims generally answer by day 14 ({fmtDate(due)}). District and county court
            citations use the other date: 10:00 a.m. Monday, {fmtDate(mondayAfter20(f.servedDate))}.
            The paper you were handed says which courthouse.
          </p>
        </div>
      )}

      {mission.id === "eviction" && (
        <div className="stack">
          <label className="field-label" htmlFor="evictDate">
            Date the justice court signed the judgment
          </label>
          <input
            id="evictDate"
            type="date"
            value={f.evictDate}
            onChange={(e) => nfm.patchFight({ evictDate: e.target.value })}
          />
          <div className="readout">
            <span className="t-lbl">Appeal by the 5th day</span>
            <strong>{fmtDate(due)}</strong>
            <p style={{ margin: "8px 0 0" }}>
              TRCP 510. File the bond, the cash deposit, or the inability statement in the justice
              court within 5 days after the judgment is signed. Educational sketch.
            </p>
          </div>
        </div>
      )}

      {mission.id === "probate" && (
        <div className="stack">
          <label className="field-label" htmlFor="deathDate">
            Date of death
          </label>
          <input
            id="deathDate"
            type="date"
            value={f.deathDate}
            onChange={(e) => nfm.patchFight({ deathDate: e.target.value })}
          />
          <div className="readout">
            <span className="t-lbl">Book map · day 30 · not a filing bar</span>
            <strong>{fmtDate(due)}</strong>
            <p style={{ margin: "8px 0 0" }}>
              Will or no will is a decision, not a guess. A dead person’s debts do not automatically
              move into your name. This date is the manual’s first window.
            </p>
          </div>
        </div>
      )}

      {mission.id !== "debt" &&
        mission.id !== "family" &&
        mission.id !== "eviction" &&
        mission.id !== "probate" &&
        due && (
          <div className="readout">
            <span className="t-lbl">{mission.clock}</span>
            <strong>{fmtDate(due)}</strong>
          </div>
        )}

      {mission.tools.map((id) => (
        <ToolStage key={id} toolId={id} />
      ))}

      {mission.id === "criminal" && (
        <p className="muted">
          If you’re helping someone on bond or in custody, keep a list of the papers you have and
          what’s still missing. Bring those questions to their lawyer.
        </p>
      )}

      {sku && (
        <aside className="panel optional-manual" aria-labelledby="optional-manual-title">
          <div className="eyebrow">Optional reading · {sku.id}</div>
          <h3 id="optional-manual-title">{sku.title}</h3>
          <div className="display" style={{ fontSize: 28, color: "var(--color-amber)" }}>
            ${sku.price}
          </div>
          <p className="muted" style={{ marginBottom: 8 }}>
            The tools above are free. This book offers additional reading; you do not need to buy it
            to use them.
          </p>
          <div className="row">
            {sku.live && sku.url ? (
              <>
                <button type="button" className="btn btn-amber" onClick={() => nfm.addSku(sku.id)}>
                  Add to pack
                </button>
                <a className="btn" href={sku.url} target="_blank" rel="noreferrer">
                  Buy now
                </a>
              </>
            ) : (
              <span className="btn" aria-disabled="true">
                Coming soon
              </span>
            )}
          </div>
        </aside>
      )}
    </section>
  );
}

function FamilyScript() {
  const steps = [
    [
      "At the door",
      "Ask for the name, the agency ID, and a card. Write all three down before you say anything else.",
    ],
    [
      "The talk",
      "Calm and short. You do not have to invite them in. You do not have to guess at their questions.",
    ],
    [
      "On paper",
      "If they want something from you, ask for it in writing. A conversation on the porch is not a record.",
    ],
  ];
  return (
    <div className="stack">
      {steps.map(([t, d]) => (
        <div key={t} className="panel">
          <strong>{t}</strong>
          <div className="muted">{d}</div>
        </div>
      ))}
      <p className="mono muted">
        Educational. A CPS case and a custody case are not the same filing.{" "}
        <Link to="/family">The family desk has the jail rules and the book.</Link>
      </p>
    </div>
  );
}
