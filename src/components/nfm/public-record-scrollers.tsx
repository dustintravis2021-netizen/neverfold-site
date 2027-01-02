import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { BLOTTER, BLOTTER_PAGE } from "@/lib/nfm/blotter";
import { FORFEITURES } from "@/lib/nfm/wire";
import { ROLL } from "@/lib/nfm/wire";
import { formatArrestDate, type ArrestFeed } from "@/lib/nfm/arrests";

const seizures = FORFEITURES.slice(0, 8).map((row, index) => ({
  id: `${index}-${row.name}`,
  title: row.name,
  detail: `Civil forfeiture action: ${row.amount}. A civil filing, not a criminal conviction.`,
  date: `Ector County · Published ${row.edition}`,
  source: row.source,
}));

const indictments = ROLL.filter((row) => row.kind === "INDICTMENT")
  .sort((a, b) => Date.parse(b.edition) - Date.parse(a.edition))
  .slice(0, 8)
  .map((row, index) => ({
    id: `${index}-${row.name}`,
    title: row.name,
    detail: row.detail,
    date: `Ector County · Published ${row.edition} · Allegation only`,
    source: row.source,
  }));

type FeedEntry = { id: string; title: string; detail: string; date: string; source: string };
const dispositions: FeedEntry[] = ROLL.filter((row) => row.kind === "DISPOSITION")
  .sort((a, b) => Date.parse(b.edition) - Date.parse(a.edition))
  .slice(0, 8)
  .map((row, i) => ({
    id: `${i}-${row.name}`,
    title: row.name,
    detail: row.detail,
    date: `Ector County · Published ${row.edition} · Judge not verified`,
    source: row.source,
  }));
const blotter: FeedEntry[] = BLOTTER.slice(0, 2).flatMap((day) =>
  day.hits.slice(0, 6).map((hit) => ({
    id: `${day.label}-${hit.num}`,
    title: hit.offenses.join(" · "),
    detail: `Incident ${hit.num} · ${hit.when} · ${hit.where}`,
    date: `Odessa PD · ${day.label} · No names in source`,
    source: day.source,
  })),
);

function Scroller({
  id,
  title,
  note,
  entries,
  view,
}: {
  id: string;
  title: string;
  note: string;
  entries: FeedEntry[];
  view?: "BLOTTER" | "ROLL";
}) {
  const [paused, setPaused] = useState(false);
  const card = (entry: FeedEntry) => (
    <>
      <span className="feed-card-date">{entry.date}</span>
      <h3>{entry.title}</h3>
      <p>{entry.detail}</p>
      <span className="feed-card-source">Open original source →</span>
    </>
  );
  return (
    <section
      className={`record-scroller${paused ? " paused" : ""}`}
      aria-labelledby={`${id}-title`}
    >
      <header>
        <div>
          <span className="eyebrow">PUBLIC RECORD / {id.toUpperCase()}</span>
          <h2 id={`${id}-title`}>{title}</h2>
        </div>
        <div className="row">
          {view && <Link to="/records">Browse records →</Link>}
          <button type="button" aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? `Resume ${title}` : `Pause ${title}`}
          </button>
        </div>
      </header>
      <p className="feed-scope">{note}</p>
      {entries.length ? (
        <div
          className="feed-viewport"
          tabIndex={0}
          aria-label={`${title}: scroll horizontally to read`}
        >
          <div className="feed-track">
            <ul className="feed-group">
              {entries.map((entry) => (
                <li key={entry.id}>
                  <a className="feed-card" href={entry.source} target="_blank" rel="noreferrer">
                    {card(entry)}
                  </a>
                </li>
              ))}
            </ul>
            <div className="feed-group feed-repeat" aria-hidden="true" inert>
              {entries.map((entry) => (
                <div className="feed-card" key={entry.id}>
                  {card(entry)}
                </div>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <p>No entries are available in the loaded records.</p>
      )}
    </section>
  );
}

export function PublicRecordScrollers({ feed }: { feed: ArrestFeed }) {
  const arrests: FeedEntry[] = feed.items.map((item) => ({
    id: item.aid,
    title: item.title,
    detail: item.excerpt || "Read the official City of Odessa release for the reported details.",
    date: `City of Odessa · ${formatArrestDate(item.published)}`,
    source: item.detailUrl,
  }));
  return (
    <div id="public-record-feeds" className="public-record-feeds">
      <div className="feeds-intro">
        <span className="eyebrow">ODESSA / ECTOR COUNTY</span>
        <h2>Public records. Source behind every line.</h2>
        <p>
          Reports are not convictions. Charges are allegations; everyone is presumed innocent until
          proven guilty. Archived entries are not a current custody check.
        </p>
      </div>
      <Scroller
        id="blotter"
        title="Daily blotter"
        view="BLOTTER"
        note="Loaded City of Odessa police-blotter PDFs—not a live dispatch feed. Incidents have no suspect names. Dates appear on every card."
        entries={blotter}
      />
      <Scroller
        id="arrests"
        title="Recent arrests"
        note={
          feed.source === "live"
            ? "Official City of Odessa public-safety releases from the cached RSS feed. Not a complete arrest or booking log; release dates are not custody confirmation."
            : "Saved City of Odessa public-safety releases collected January 1, 2027. This is not a live arrest or booking log; dates are shown on each item."
        }
        entries={arrests}
      />
      <Scroller
        id="indictments"
        title="Indictments"
        view="ROLL"
        note="Archived indictment reports. An indictment is an accusation, not a conviction."
        entries={indictments}
      />
      <Scroller
        id="dispositions"
        title="Dispositions"
        view="ROLL"
        note="Ector County newspaper archive. Published outcomes—not a complete case history. Judge assignments are unverified; publication dates are not necessarily judgment dates."
        entries={dispositions}
      />
      <Scroller
        id="seizures"
        title="Seizures / civil filings"
        view="ROLL"
        note="Archived civil forfeiture filings. Amounts describe published actions, not proven guilt or confirmed final forfeitures."
        entries={seizures}
      />
      <p className="feed-scope">
        Hover or focus a feed to stop movement. Each feed has its own pause control. Reduced-motion
        preferences disable auto-scroll.{" "}
        <a href={BLOTTER_PAGE} target="_blank" rel="noreferrer">
          Official blotter page →
        </a>
      </p>
    </div>
  );
}
