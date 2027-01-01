import { createFileRoute, Link } from "@tanstack/react-router";
import { ReaderLinks } from "@/components/nfm/reader-links";
import { ToolStage } from "@/components/nfm/tool-stage";
import { MISSIONS, skuById } from "@/lib/nfm/catalog";
import { fmtDate, mondayAfter20, todayIso } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/")({ component: StartPage });

function StartPage() {
  const nfm = useNfm();
  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const flagship = skuById("TX-01");
  const inside = skuById("TX-07");

  return (
    <div className="stack">
      <header className="lead">
        <div className="eyebrow">Never Fold Media · Texas · not a law firm</div>
        <h1 className="hero-title display">What happened?</h1>
        <p>
          Pick the fight. The date is free. The manual is how you walk in ready. A prepared person
          with one case is more work than a court-appointed lawyer moving forty pleas.
        </p>
      </header>

      <figure className="book-quote book-quote-lead">
        <div className="eyebrow">From the book / Not a pep talk</div>
        <blockquote>“you don’t need permission to be competent.”</blockquote>
        <figcaption>
          — Dustin Anthony Travis, <cite>The Manual No One Wanted You to Read</cite> · Introduction
        </figcaption>
        <Link className="btn btn-amber" to="/store">
          Explore the books →
        </Link>
      </figure>

      <div className="missions" id="fights">
        {MISSIONS.map((m, i) => {
          const sku = skuById(m.sku);
          const on = mission?.id === m.id;
          return (
            <button
              key={m.id}
              type="button"
              className={on ? `mission on ${m.edge}` : `mission ${m.edge}`}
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

      {nfm.ready && mission ? <Lane /> : null}

      <section className="deck-2">
        <article className="panel edge-crimson">
          <div className="t-lbl">Inside</div>
          <h2 className="display" style={{ fontSize: 30, margin: "4px 0" }}>
            In the bunk.
          </h2>
          <p className="muted">
            {inside?.title}. Paperback, mailed by the publisher to the jail or prison. Not from a
            relative.
          </p>
          {inside?.live && inside.url ? (
            <button
              type="button"
              className="btn btn-amber btn-sm"
              onClick={() => nfm.addSku(inside.id)}
            >
              Add · ${inside.price}
            </button>
          ) : (
            <Link className="btn" to="/store">
              See available books →
            </Link>
          )}
        </article>
        <article className="panel edge-amber">
          <div className="t-lbl">Outside</div>
          <h2 className="display" style={{ fontSize: 30, margin: "4px 0" }}>
            Tonight, on a phone.
          </h2>
          <p className="muted">
            {flagship?.title}. For the person who can still buy, run the clock, and order the inside
            copy.
          </p>
          {flagship?.live && flagship.url ? (
            <button
              type="button"
              className="btn btn-amber btn-sm"
              onClick={() => nfm.addSku(flagship.id)}
            >
              Add · ${flagship.price}
            </button>
          ) : (
            <Link className="btn" to="/store">
              See available books →
            </Link>
          )}
        </article>
      </section>

      <section className="book-quote-section" aria-labelledby="book-voices-heading">
        <div className="eyebrow">In the author’s words</div>
        <h2 id="book-voices-heading" className="display">
          Paper. Discipline. A record that stays.
        </h2>
        <div className="book-quote-grid">
          <figure className="book-quote">
            <blockquote>“You’re not powerless. You’re outnumbered. That’s different.”</blockquote>
            <figcaption>
              — Dustin Anthony Travis, <cite>The Manual No One Wanted You to Read</cite> · The paper
              war
            </figcaption>
          </figure>
          <figure className="book-quote">
            <blockquote>“they can hold a body. they cannot hold a record forever.”</blockquote>
            <figcaption>
              — Dustin Anthony Travis, <cite>The Manual No One Wanted You to Read</cite> · Final
              strike
            </figcaption>
          </figure>
        </div>
        <p className="muted book-quote-note">
          The author’s perspective on knowledge, discipline and documentation. Educational
          commentary, not a promise about any case outcome.
        </p>
        <Link className="btn" to="/store">
          Read more from Never Fold →
        </Link>
      </section>

      <section className="panel">
        <div className="eyebrow">Why the books exist</div>
        <p>
          Justice is not the product. Speed is. Pleas in, fees out. The other side already has the
          paper. These manuals hand it back so you can fight the case, beat the date, and make the
          hearing.
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>
          If a lawyer will actually fight, hand them the book. If the one you were given is walking
          you to a plea, the book is how you go in yourself. Nothing here says hide, lie, or break
          the law.
        </p>
      </section>

      <ReaderLinks />

      <nav className="jump">
        <Link to="/inside">Prison, parole, revocation</Link>
        <Link to="/family">Family desk</Link>
        <Link to="/intel">Courthouses</Link>
        <Link to="/tools" search={{ tool: "art17151" }}>
          Clocks and tickets
        </Link>
        <Link to="/portal">Run your paper · $49</Link>
        <Link to="/records">Ranges</Link>
      </nav>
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
    <section className={`panel ${mission.edge} stack`}>
      <div className="between">
        <div>
          <div className="eyebrow">{mission.kicker}</div>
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
