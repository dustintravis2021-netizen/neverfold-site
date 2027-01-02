import { Link } from "@tanstack/react-router";
import { BLOTTER, BLOTTER_PAGE } from "@/lib/nfm/blotter";
import {
  JAIL_SEARCH,
  TEXAS_IVSS,
  TEXAS_VINE,
  formatArrestDate,
  type ArrestFeed,
} from "@/lib/nfm/arrests";

export function RecentArrests({ feed }: { feed: ArrestFeed }) {
  const latest = BLOTTER[0];

  return (
    <section className="stack" aria-labelledby="recent-arrests-heading">
      <div>
        <div className="eyebrow">Odessa · public safety · official releases</div>
        <h2
          id="recent-arrests-heading"
          className="display"
          style={{ fontSize: "clamp(32px, 8vw, 48px)", margin: 0 }}
        >
          Recent Arrests
        </h2>
        <p>
          City of Odessa News Flash items about arrests, charges, and police investigations. Charges
          are allegations; everyone is presumed innocent until proven guilty in court. This is not a
          booking log and it does not show mugshots.
        </p>
        <p className="muted">
          Source:{" "}
          <a href="https://www.odessa-tx.gov/m/newsflash" target="_blank" rel="noreferrer">
            City of Odessa News Flash
          </a>
          {feed.source === "live"
            ? ". Live feed, refreshed every few hours."
            : ". Showing the saved snapshot because the live feed was unavailable or slow."}
        </p>
      </div>

      <div className="stack">
        {feed.items.map((item) => (
          <article key={item.aid} className="panel">
            <div className="between">
              <span className="badge">Allegation · official release</span>
              <span className="mono muted" style={{ fontSize: 11 }}>
                {formatArrestDate(item.published)}
              </span>
            </div>
            <h3 className="display" style={{ fontSize: 28, margin: "6px 0 4px" }}>
              {item.title}
            </h3>
            {item.excerpt ? <p style={{ margin: 0 }}>{item.excerpt}</p> : null}
            <div className="row" style={{ marginTop: 8 }}>
              <a className="btn btn-sm" href={item.detailUrl} target="_blank" rel="noreferrer">
                Official release
              </a>
            </div>
          </article>
        ))}
      </div>

      {latest ? (
        <article className="panel edge-amber">
          <div className="eyebrow">Odessa PD daily blotter</div>
          <h3 className="display" style={{ fontSize: 30, margin: "4px 0" }}>
            {latest.label}
          </h3>
          <p className="muted">
            {latest.hits.length} incident{latest.hits.length === 1 ? "" : "s"} on the latest blotter
            file loaded on this site. The city PDF prints no names.
          </p>
          <div className="row">
            <Link className="btn btn-amber btn-sm" to="/records" search={{ view: "BLOTTER" }}>
              Open the blotter
            </Link>
            <a className="btn btn-sm" href={latest.source} target="_blank" rel="noreferrer">
              This file’s PDF
            </a>
            <a className="btn btn-sm" href={BLOTTER_PAGE} target="_blank" rel="noreferrer">
              City blotter page
            </a>
          </div>
        </article>
      ) : null}

      <article className="panel">
        <div className="eyebrow">Custody search · official sites</div>
        <p>
          Jail and custody status live on the county and state sites. Those searches are
          captcha-protected, so this page only links out.
        </p>
        <div className="row">
          <a className="btn btn-sm" href={JAIL_SEARCH} target="_blank" rel="noreferrer">
            Ector County jail search
          </a>
          <a className="btn btn-sm" href={TEXAS_VINE} target="_blank" rel="noreferrer">
            Texas VINE
          </a>
          <a className="btn btn-sm" href={TEXAS_IVSS} target="_blank" rel="noreferrer">
            Texas IVSS
          </a>
        </div>
      </article>

      <p className="muted" style={{ marginBottom: 0 }}>
        Corrections and removal requests are handled free of charge. Use the Correction button in
        the footer.
      </p>
    </section>
  );
}
