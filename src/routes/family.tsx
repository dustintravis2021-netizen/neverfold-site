import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { skuById } from "@/lib/nfm/catalog";
import { DIRECTORY } from "@/lib/nfm/shelf";
import { useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/family")({
  head: () => pageSeo("/family"),
  component: FamilyDesk,
});

type Situation = "cps" | "booked" | "both";

const SITUATIONS: { id: Situation; title: string; line: string; primary: string; also: string[] }[] = [
  {
    id: "cps",
    title: "CPS or custody",
    line: "They knocked, or a hearing is already on a calendar.",
    primary: "TX-03",
    also: ["BND-FAM"],
  },
  {
    id: "booked",
    title: "They were booked",
    line: "County jail. You have the phone and the bond money.",
    primary: "TX-02",
    also: ["TX-07"],
  },
  {
    id: "both",
    title: "Both, tonight",
    line: "The criminal case and the kids are the same night.",
    primary: "BND-FAM",
    also: ["TX-02", "TX-07"],
  },
];

const INSIDE: Record<string, string[]> = {
  "TX-03": [
    "What to write down before you say anything at the door.",
    "The deadlines that are not the same for custody and for termination.",
    "How to walk in with a file instead of a feeling.",
  ],
  "TX-02": [
    "The bond clock, and who is supposed to be counting it.",
    "What is missing from the file the appointment will not ask for.",
    "The plea they are about to offer, read before anyone says yes.",
  ],
  "BND-FAM": [
    "The family manual and the motion vault, one purchase.",
    "Hearing scripts so you are not inventing a sentence in the hall.",
    "Still mail the inside edition if someone is in a bunk.",
  ],
};

const STANDARDS = [
  {
    rule: "291.1",
    title: "Two calls. Four hours.",
    body: "Right after booking, and no later than four hours after they hit the door, they get two completed calls. If they cannot pay, a local call is free.",
    miss: "Write the arrival time. If those calls never happened, that time is the complaint.",
  },
  {
    rule: "291.4",
    title: "Two visits a week.",
    body: "Two in-person visits, 20 minutes each. One of them has to land at night or on a weekend. A guardian's visit is extra. It does not replace yours.",
    miss: "“We're busy” is not discipline. Discipline is a written restriction. Ask which one it is.",
  },
  {
    rule: "291.2",
    title: "They can read your letter.",
    body: "Mail to the lawyer, the court, and the Jail Commission is not read. Your letter is. They can open it.",
    miss: "Medicine, money, the kids, the book. The facts of the arrest stay off the paper and off the phone.",
  },
  {
    rule: "285.1",
    title: "One hour. Three days.",
    body: "One hour of supervised exercise, at least three days a week. Not a favor. A minimum.",
    miss: "If the tank never comes out, write the dates. A complaint without dates is a mood.",
  },
  {
    rule: "283.3",
    title: "The grievance is the case.",
    body: "Every county jail has a written grievance plan. The person inside has to use it before a lawsuit means anything.",
    miss: "Your Facebook post is not a grievance. Theirs, on the jail's form, is.",
  },
  {
    rule: "251.6",
    title: "It has to be on the wall.",
    body: "The handbook and the common areas have to say how to complain to the Commission, and what happens after.",
    miss: "If it is not posted, that is line one of the complaint.",
  },
] as const;

const MOVES = [
  ["Get the cause number first", "Call the district clerk before the bondsman, the lawyer, or the jail a second time. Without it you are a stranger."],
  ["Count the bond clock yourself", "Art. 17.151 does not start because an appointed lawyer feels ready. If they are sitting and the state is not, the date is yours."],
  ["Stay off the story", "The phone and the glass are recorded. Talk about medicine, money, kids, and whether the book arrived."],
  ["Sick call is a form", "A call to the lobby is not a medical record. They write it on the jail's slip. You write the hour and the name."],
  ["The book comes from the publisher", "Do not mail the inside edition from your kitchen with notes in the margin. That copy gets read, and sometimes it never gets in."],
  ["The porch is not a statement", "Name, agency ID, card. Then stop. You do not have to let them in. If they want something, ask for it in writing."],
  ["Record the talk you are in", "Texas lets you record a conversation you are part of. The porch. Not a phone inside the jail."],
  ["One page before you sleep", "Arrest time. Bond, and whether the fee comes back. What was said. Who has the kids. What paper you do not have."],
  ["Make the lawyer answer", "A short letter to the judge, cause number on it, asking that counsel communicate or be replaced. That is not the same as walking into a termination alone."],
] as const;

const CHECK_KEY = "nfm-kin-checks";

function FamilyDesk() {
  const nfm = useNfm();
  const [situation, setSituation] = useState<Situation>("booked");
  const [done, setDone] = useState<boolean[]>(() => MOVES.map(() => false));
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(CHECK_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as unknown;
        if (Array.isArray(parsed)) {
          setDone(MOVES.map((_, i) => Boolean(parsed[i])));
        }
      }
    } catch {
      /* keep the blank list */
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    localStorage.setItem(CHECK_KEY, JSON.stringify(done));
  }, [done, ready]);

  const sit = SITUATIONS.find((s) => s.id === situation) ?? SITUATIONS[1];
  const primary = skuById(sit.primary);
  const finished = done.filter(Boolean).length;
  const groups = [
    { label: "Odessa", rows: DIRECTORY.filter((d) => d.where === "Odessa") },
    { label: "Statewide", rows: DIRECTORY.filter((d) => d.where !== "Odessa") },
  ];

  return (
    <div className="kin stack">
      <header>
        <div className="kin-kicker">
          <span>File · family desk</span>
          <span>Outside the glass</span>
        </div>
        <h1 className="hero-title display">When someone you love needs help.</h1>
        <p className="lead">
          You may be arranging calls, looking after children or trying to find the right court.
          You do not have to sort it all out at once. Choose the situation that fits, then use
          the checklists and contacts below to keep track of what needs attention.
        </p>
      </header>

      <nav className="file-index" aria-label="In this file">
        <a href="#buy">01 Resources</a>
        <a href="#exception">02 Legal help</a>
        <a href="#standards">03 Standards</a>
        <a href="#tonight">04 Tonight</a>
        <a href="#board">05 Who answers</a>
      </nav>

      <section id="buy" className="stack">
        <div>
          <div className="eyebrow">01 · Which night is this</div>
          <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 52px)", margin: "0 0 8px" }}>
            Find resources for your situation.
          </h2>
          <p style={{ margin: 0 }}>
            CPS, custody and a jail booking can involve different documents and different offices.
            Select the closest match to see a related manual. The free checklists below are
            available whether or not you buy a book.
          </p>
        </div>
        <div className="seg" role="tablist" aria-label="Which night">
          {SITUATIONS.map((s) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={situation === s.id}
              className={situation === s.id ? "on" : undefined}
              onClick={() => setSituation(s.id)}
            >
              <strong>{s.title}</strong>
              <span>{s.line}</span>
            </button>
          ))}
        </div>
        {primary ? (
          <article className="buy-sheet">
            <div className="t-lbl">{primary.id} · optional reading</div>
            <div className="buy-top">
              <h3 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: 0 }}>
                {primary.title.replace("UNREPRESENTED: ", "")}
              </h3>
              <div className="buy-price">${primary.price}</div>
            </div>
            <ul>
              {(INSIDE[primary.id] ?? []).map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <button type="button" className="btn btn-amber btn-block" onClick={() => nfm.addSku(primary.id)}>
              Add to the pack
            </button>
            <a className="btn btn-block" href={primary.url} target="_blank" rel="noreferrer">
              Buy it now
            </a>
          </article>
        ) : null}
        {sit.also.map((id) => {
          const sku = skuById(id);
          if (!sku) return null;
          return (
            <div className="also" key={id}>
              <div>
                <div className="t-lbl">{sku.id}</div>
                <strong>{sku.title.replace("UNREPRESENTED: ", "")}</strong>
                <div className="muted">${sku.price}</div>
              </div>
              <button type="button" className="btn btn-sm" onClick={() => nfm.addSku(sku.id)}>
                Add
              </button>
            </div>
          );
        })}
      </section>

      <section id="exception">
        <div className="warn-rule">
          <div className="eyebrow">02 · Do not skip this</div>
          <h2 className="display" style={{ fontSize: "clamp(28px, 7vw, 40px)", margin: "0 0 8px" }}>
            Parental-rights case? Ask about legal help.
          </h2>
          <p style={{ margin: 0 }}>
            If the state is seeking to terminate parental rights and you cannot afford a lawyer,
            ask the court about appointed counsel and the application process promptly. Keep
            a copy of your request and any hearing notice. Buying a manual is not a condition
            of seeking legal help.
          </p>
        </div>
      </section>

      <div className="kin-split">
        <section id="standards">
          <div className="eyebrow">03 · County jail only</div>
          <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 6px" }}>
            County jail standards
          </h2>
          <p style={{ marginTop: 0 }}>
            Texas Commission on Jail Standards. City lockups and state prisons are a different office.
            A complaint sent to the wrong place is how a real problem disappears.
          </p>
          <ol className="spec">
            {STANDARDS.map((s) => (
              <li key={s.rule}>
                <div className="rule">§ {s.rule}</div>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                  <p className="miss"><strong>If they don't. </strong>{s.miss}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="row" style={{ marginTop: 12 }}>
            <a className="btn btn-crimson" href="https://www.tcjs.state.tx.us/jail-complaints-inquiries/" target="_blank" rel="noreferrer">
              Write the Commission
            </a>
            <a className="btn" href="tel:5124635505">512-463-5505</a>
          </div>
          <p className="muted">
            Anyone can write them about a county jail. No answer in 30 days, call. Once they ship out
            to prison, this office is finished. That complaint goes to the Ombudsman, below.
          </p>
        </section>

        <section id="tonight">
          <div className="between">
            <div className="eyebrow" style={{ margin: 0 }}>04 · Tonight</div>
            <div className="meter">
              <b>{finished} / {MOVES.length}</b>
            </div>
          </div>
          <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "8px 0" }}>
            A checklist for the next few calls
          </h2>
          <div className="bar-track" aria-hidden="true">
            <div className="bar-amber" style={{ width: `${(finished / MOVES.length) * 100}%` }} />
          </div>
          <ul className="ticks">
            {MOVES.map(([title, body], i) => (
              <li key={title}>
                <button
                  type="button"
                  aria-pressed={done[i]}
                  onClick={() => setDone((prev) => prev.map((v, idx) => (idx === i ? !v : v)))}
                >
                  <span className="mark" aria-hidden="true" />
                  <span>
                    <h3>{String(i + 1).padStart(2, "0")} {title}</h3>
                    <p>{body}</p>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div className="row" style={{ marginTop: 12 }}>
            <Link to="/tools" search={{ tool: "art17151" }} className="btn btn-amber btn-sm">
              Open the bond clock
            </Link>
            <Link to="/tools" search={{ tool: "pia-letter" }} className="btn btn-sm">
              Records letter
            </Link>
          </div>
          {finished === MOVES.length ? (
            <p>The list is done. The book is still the file. The list does not replace it.</p>
          ) : null}
        </section>
      </div>

      <section id="board">
        <div className="eyebrow">05 · Who actually picks up</div>
        <h2 className="display" style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: "0 0 8px" }}>
          Switchboard
        </h2>
        {groups.map((group) => (
          <div key={group.label}>
            <div className="group-label">{group.label}</div>
            <ul className="board">
              {group.rows.map((d) => (
                <li key={d.name}>
                  <div className="rule">{d.kind}</div>
                  <div>
                    <h3>{d.name}</h3>
                    <p>{d.what}</p>
                  </div>
                  <div className="acts">
                    {d.phone ? (
                      <a className="btn btn-sm" href={`tel:${d.phone.replaceAll("-", "")}`}>{d.phone}</a>
                    ) : null}
                    <a className="btn btn-sm" href={d.url} target="_blank" rel="noreferrer">Open</a>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
        <ul className="board">
          <li>
            <div className="rule">Prison</div>
            <div>
              <h3>TDCJ Ombudsman</h3>
              <p>After they leave the county jail. Families can write about conditions. The grievance inside the unit is still theirs.</p>
            </div>
            <div className="acts">
              <a className="btn btn-sm" href="https://www.tdcj.texas.gov/tbcj/oio/index.html" target="_blank" rel="noreferrer">
                Open
              </a>
            </div>
          </li>
        </ul>
      </section>

      <p className="muted">
        Field copy. Not a lawyer and not a jail inspector. The standards are the floor. A sheriff can
        be tighter. They cannot go under it and call it policy.
      </p>
    </div>
  );
}
