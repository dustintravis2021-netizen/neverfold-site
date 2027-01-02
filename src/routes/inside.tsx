import { createFileRoute } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { useMemo, useState } from "react";
import { skuById } from "@/lib/nfm/catalog";
import {
  APPEAL_CLOCK,
  DESKS,
  PAROLE_MATH,
  PHONES,
  REASONS,
  REVOKE,
  UNIT,
  VOTES,
  WRITS,
  type Desk,
} from "@/lib/nfm/inside";
import { useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/inside")({ head: () => seo('/inside','TDCJ & Inside Edition Help for Families — UNREPRESENTED','Texas prison, parole packet, visitation and mail guidance for families, plus The Inside Edition manual.'), component: InsideDesk });

function InsideDesk() {
  const nfm = useNfm();
  const book = skuById("TX-07");
  const [desk, setDesk] = useState<Desk>("sentence");
  const [query, setQuery] = useState("");
  const current = DESKS.find((d) => d.id === desk) ?? DESKS[0];
  const hits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return VOTES;
    return VOTES.filter((v) => v.code.toLowerCase().includes(q) || v.line.toLowerCase().includes(q));
  }, [query]);

  return (
    <div className="kin stack">
      <header>
        <div className="kin-kicker">
          <span>File · inside</span>
          <span>TDCJ · appeal · parole · revocation</span>
        </div>
        <h1 className="hero-title display">Four clocks. Four offices.</h1>
        <p className="lead">
          The county lawyer does not follow them to the unit. The parole board is not the court of appeals.
          A revocation is not a new trial. Pick the door that matches the paper in your hand.
        </p>
      </header>

      <nav className="file-index" aria-label="In this file">
        <a href="#move">01 First move</a>
        <a href="#appeal">02 Appeal</a>
        <a href="#writ">03 Writ</a>
        <a href="#parole">04 Parole</a>
        <a href="#votes">05 The letter</a>
        <a href="#revoke">06 Warrant</a>
        <a href="#unit">07 The unit</a>
        <a href="#board">08 Who answers</a>
      </nav>

      <section id="move" className="stack">
        <div className="eyebrow">01 · Which paper do you have</div>
        <div className="seg" role="tablist" aria-label="Which desk">
          {DESKS.map((d) => (
            <button
              key={d.id}
              type="button"
              role="tab"
              aria-selected={desk === d.id}
              className={desk === d.id ? "on" : undefined}
              onClick={() => setDesk(d.id)}
            >
              <strong>{d.title}</strong>
              <span>{d.line}</span>
            </button>
          ))}
        </div>
        <article className="warn-rule">
          <div className="eyebrow">Do this before you call anyone</div>
          <p style={{ margin: 0 }}>{current.move}</p>
        </article>
        {book ? (
          <article className="buy-sheet">
            <div className="t-lbl">TX-07 · the inside edition</div>
            <div className="buy-top">
              <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: 0 }}>
                Mailed in from the publisher.
              </h2>
              <div className="buy-price">${book.price}</div>
            </div>
            <ul>
              <li>Parole math, back-time, and the writ, in the language of the unit.</li>
              <li>Do not mail it from your kitchen with notes in the margin. That copy gets read, and sometimes it never arrives.</li>
              <li>An appointed lawyer on the appeal is a right. The book is how you know whether they used it.</li>
            </ul>
            <button type="button" className="btn btn-amber btn-block" disabled={!book.url} onClick={() => nfm.addSku(book.id)}>
              {book.url ? "Add the inside edition" : "Coming soon"}
            </button>
            <a className="btn btn-block" href={book.url || "/store"}>
              {book.url ? "Buy it now" : "See the store"}
            </a>
          </article>
        ) : null}
      </section>

      <section id="appeal">
        <div className="eyebrow">02 · Direct appeal</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 6px" }}>
          Count from the spoken sentence.
        </h2>
        <p style={{ marginTop: 0 }}>
          Not from the day they got to the unit. Not from the day the paperwork showed up in the mail.
          Texas Rule of Appellate Procedure. The day of sentence is not counted. A Saturday, Sunday, or legal holiday rolls to the next open day.
        </p>
        <ol className="spec">
          {APPEAL_CLOCK.map((row) => (
            <li key={row.rule}>
              <div className="rule">{row.rule}</div>
              <div>
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="writ">
        <div className="eyebrow">03 · When the appeal is over, or never started</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 6px" }}>
          A writ is not an appeal.
        </h2>
        <p style={{ marginTop: 0 }}>
          An appeal reads the record that already exists. A writ is how you put something in front of a court that was never in that record. Using the wrong article gets the file sent back.
        </p>
        <ol className="spec">
          {WRITS.map((row) => (
            <li key={row.rule}>
              <div className="rule">{row.rule}</div>
              <div>
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="parole">
        <div className="eyebrow">04 · Eligibility is not release</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 6px" }}>
          The Board can say no on an eligible date.
        </h2>
        <p style={{ marginTop: 0 }}>
          Government Code 508.145. Good time moves the date on an ordinary case. It does not move a half-time case. Nobody at the unit can trade it for a vote.
        </p>
        <ol className="spec">
          {PAROLE_MATH.map((row) => (
            <li key={row.rule}>
              <div className="rule">{row.rule.replace("508.", "")}</div>
              <div>
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="votes">
        <div className="eyebrow">05 · The letter</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 6px" }}>
          Type the code they sent.
        </h2>
        <p style={{ marginTop: 0 }}>
          Board of Pardons and Paroles voting options, the page dated August 26, 2026. The Board can pull an approval back if new information comes in. A code is not a bus ticket.
        </p>
        <label className="field-label" htmlFor="vote-find">Code or word</label>
        <input
          id="vote-find"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="FI-6R, NR, serve"
          autoCapitalize="characters"
        />
        <ol className="spec">
          {hits.map((v) => (
            <li key={v.code}>
              <div className="rule">{v.code}</div>
              <div>
                <h3>{v.kind}</h3>
                <p>{v.line}</p>
              </div>
            </li>
          ))}
        </ol>
        {hits.length === 0 ? <p>That code is not on the Board's list. Read the letter again before you tell the family a story.</p> : null}

        <div className="eyebrow" style={{ marginTop: 22 }}>The reason numbers</div>
        <p>
          A “D” means that factor was used to deny. An “A” means the Board found it acceptable. The words below are the denial side, from the Board's reason page dated November 22, 2023.
        </p>
        <ol className="spec">
          {REASONS.map((r) => (
            <li key={r.n}>
              <div className="rule">{r.n}D</div>
              <div>
                <h3>{r.title}</h3>
                <p>{r.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="revoke">
        <div className="eyebrow">06 · Revocation</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 6px" }}>
          The warrant is a hearing. Not a new sentence.
        </h2>
        <p style={{ marginTop: 0 }}>
          Government Code 508.281 and 508.283. A parole panel can continue, change, or revoke. It is not a jury, and it is not the judge who took the plea.
        </p>
        <ol className="spec">
          {REVOKE.map((row) => (
            <li key={row.rule}>
              <div className="rule">{row.rule}</div>
              <div>
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="unit">
        <div className="eyebrow">07 · Life on the unit</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 6px" }}>
          The grievance is theirs. The phone call is yours.
        </h2>
        <ol className="spec">
          {UNIT.map((row) => (
            <li key={row.rule}>
              <div className="rule">{row.rule}</div>
              <div>
                <h3>{row.title}</h3>
                <p>{row.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section id="board">
        <div className="eyebrow">08 · Who actually answers</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 8px" }}>
          Have the TDCJ number in your hand.
        </h2>
        <ul className="board">
          {PHONES.map((p) => (
            <li key={p.who}>
              <div className="rule">Call</div>
              <div>
                <h3>{p.who}</h3>
                <p>{p.what}</p>
              </div>
              <div className="acts">
                {p.phone ? (
                  <a className="btn btn-sm" href={`tel:${p.phone.replaceAll("-", "")}`}>{p.phone}</a>
                ) : null}
                <a className="btn btn-sm" href={p.url} target="_blank" rel="noreferrer">Open</a>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <p className="muted">
        Field copy. Not a time calculation and not a lawyer. Eligibility dates move when the judgment, the finding, or the good-time class is different from the story you were told. The Board's own pages are linked above. If this desk and that page ever disagree, the Board's page wins.
      </p>
    </div>
  );
}
