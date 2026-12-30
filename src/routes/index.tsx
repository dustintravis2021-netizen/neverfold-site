import { FACEBOOK_URL, pageSeo } from "@/lib/nfm/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ToolStage } from "@/components/nfm/tool-stage";
import { MISSIONS, skuById } from "@/lib/nfm/catalog";
import { fmtDate, mondayAfter20, todayIso } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/")({
  head: () => pageSeo("/"),
  component: StartPage,
});

function StartPage() {
  const nfm = useNfm();
  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const flagship = skuById("TX-01");
  const inside = skuById("TX-07");

  return (
    <div className="stack">
      <header className="lead home-intro">
        <div className="eyebrow">Never Fold Media · Texas · not a law firm</div>
        <h1 className="hero-title display">Let’s work out the next step.</h1>
        <p>
          Court papers can be hard to make sense of, especially when you are helping someone else.
          Start with your situation below. The tools are free to use; books are optional.
        </p>
        <div className="row" style={{ marginTop: 16 }}>
          <a className="btn" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            Follow Never Fold Media on Facebook ↗
          </a>
        </div>
      </header>

      <section className="stack mission-section" aria-labelledby="choose-fight">
        <div className="section-heading">
          <div>
            <div className="eyebrow">01 · Start here</div>
            <h2 className="display" id="choose-fight">
              Choose your situation
            </h2>
          </div>
          <p className="muted">Select a situation to open its free tools below.</p>
        </div>
        <div className="missions" id="fights">
          {MISSIONS.map((m, i) => {
            const sku = skuById(m.sku);
            const on = mission?.id === m.id;
            return (
              <button
                key={m.id}
                type="button"
                className={on ? `mission on ${m.edge}` : `mission ${m.edge}`}
                aria-pressed={on}
                aria-controls="mission-tools"
                onClick={() => nfm.armMission(m.id, todayIso())}
              >
                <span className="code">{String(i + 1).padStart(2, "0")}</span>
                <span>
                  <span className="display" style={{ fontSize: 34, display: "block" }}>
                    {m.title}
                  </span>
                  <span className="muted" style={{ fontSize: 13 }}>
                    {m.line}
                  </span>
                </span>
                <span className="badge">{sku ? `$${sku.price}` : ""}</span>
              </button>
            );
          })}
        </div>
        {nfm.ready && mission && (
          <a className="btn btn-amber mission-continue" href="#mission-tools">
            Continue to {mission.title} tools ↓
          </a>
        )}
      </section>

      {nfm.ready && mission ? <Lane /> : null}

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
          It is easier to ask a useful question when you have the paperwork in front of you.
          These resources help you put dates, documents and questions in one place, whether you
          are working with a lawyer or trying to understand a notice before your first call.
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
          <Link to="/records" search={{ view: "BLOTTER" }}>Police Blotter</Link>
          <Link to="/records" search={{ view: "ROLL", kind: "DISPOSITION" }}>
            Felony Dispositions
          </Link>
        </nav>
        <p className="muted">
          Published records, not a finding of guilt. An indictment is an accusation, not a conviction.
          Check the original source. Not legal advice or for employment, housing, credit, or insurance screening.
        </p>
      </section>
    </div>
  );
}

function Lane() {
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
          <div className="eyebrow">02 · Your tools · {mission.kicker}</div>
          <h2 className="display" style={{ fontSize: "clamp(36px, 9vw, 56px)", margin: 0 }}>
            {mission.title}
          </h2>
        </div>
        <button type="button" className="btn btn-sm" onClick={nfm.clearMission}>
          Not this
        </button>
      </div>
      <p style={{ margin: 0 }}>{mission.line}</p>
      {sku && (
        <div className="panel edge-amber">
          <div className="t-lbl">{sku.id} · the manual</div>
          <strong>{sku.title}</strong>
          <div className="display" style={{ fontSize: 40, color: "var(--color-amber)" }}>
            ${sku.price}
          </div>
          <p className="muted" style={{ marginBottom: 8 }}>
            The clock below is free so you don't miss tonight. The book is the rest of the fight.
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
        </div>
      )}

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
    </section>
  );
}

function FamilyScript() {
  const steps = [
    ["At the door", "Ask for the name, the agency ID, and a card. Write all three down before you say anything else."],
    ["The talk", "Calm and short. You do not have to invite them in. You do not have to guess at their questions."],
    ["On paper", "If they want something from you, ask for it in writing. A conversation on the porch is not a record."],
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
