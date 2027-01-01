import { useEffect, useRef } from "react";
import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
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
            The preparation desk <span aria-hidden="true">/</span> No. 01
          </div>
          <h1 className="hero-title display" id="home-heading">
            Keep your footing.
            <br />
            <em>Find your next step.</em>
          </h1>
          <p>
            You don’t have to sort it all at once. Choose your situation. Gather the papers. Leave
            with a clearer list of questions to ask.
          </p>
          <div className="home-actions">
            <a className="btn btn-amber" href="#choose-fight">
              Find my next step <span aria-hidden="true">↓</span>
            </a>
            <Link className="btn" to="/tools" search={{ tool: "rights-card" }}>
              Browse all free tools
            </Link>
          </div>
          <p className="home-reassurance muted">
            Texas resources. Free tools first. Books are optional.
          </p>
        </div>
        <aside className="desk-paper" aria-label="How the preparation desk works">
          <div className="paper-meta">
            <span>NEVER FOLD / FIELD NOTES</span>
            <span aria-hidden="true">↗</span>
          </div>
          <div className="paper-title">
            A little order.
            <br />A little breathing room.
          </div>
          <ol className="paper-method">
            <li>
              <span>01</span>
              <div>
                <strong>Name the situation.</strong>
                <small>Start with what brought you here.</small>
              </div>
            </li>
            <li>
              <span>02</span>
              <div>
                <strong>Gather what matters.</strong>
                <small>A short list. No document uploads.</small>
              </div>
            </li>
            <li>
              <span>03</span>
              <div>
                <strong>Take the next step.</strong>
                <small>Explore tools. Save your preparation card.</small>
              </div>
            </li>
          </ol>
          <div className="paper-footer">
            <span>{mission ? `Your desk / ${mission.title}` : "Your situation. Your pace."}</span>
            <span className="paper-stamp">NF</span>
          </div>
        </aside>
      </header>

      <section className="stack mission-section" aria-labelledby="choose-fight">
        <div className="section-heading">
          <div>
            <div className="eyebrow">Open a working folder</div>
            <h2 className="display" id="choose-fight" tabIndex={-1}>
              Choose your situation
            </h2>
          </div>
          <p className="muted">Pick what brought you here. Start with a short preparation list.</p>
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
            <div className="eyebrow">Go deeper · Manuals</div>
            <h2 className="display" id="reading-heading">
              Something to read, when you’re ready.
            </h2>
          </div>
          <Link to="/store">Browse all books →</Link>
        </div>
        <div className="deck-2 book-options">
          <article className="panel edge-crimson">
            <div className="t-lbl">Inside</div>
            <h2 className="display" style={{ fontSize: 30, margin: "4px 0" }}>
              For someone in custody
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
              For the person helping at home
            </h2>
            <p className="muted">
              {flagship?.title}. For the person who can still buy, run the clock, and order the
              inside copy.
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
        <div className="eyebrow">Why the books exist</div>
        <p>
          It is easier to ask a useful question when you have the paperwork in front of you. These
          resources help you put dates, documents and questions in one place, whether you are
          working with a lawyer or trying to understand a notice before your first call.
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>
          Start with the free tools. Keep the original notice, check which court issued it, and
          write down anything you do not understand. A book can help you prepare, but it does not
          replace advice from a licensed lawyer who knows your case.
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
          <div className="eyebrow">Your preparation desk · {mission.kicker}</div>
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
          After the bond number: the offense report, the video, and the names are in the discovery
          manual. That is the paper they hope you never request.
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
