import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { ROLL } from "@/lib/nfm/wire";
import { archiveCounts, archiveEditions } from "@/lib/nfm/archive-counts";
import { CRIME_DASHBOARD, CRIME_REPORTS, SCANNER_DIRECTORIES } from "@/lib/nfm/public-sources";

const EDITIONS = archiveEditions(ROLL);
const CHANNELS = ["THE NUMBERS", "SCANNER DESK", "SOURCE CHECK"] as const;

export function StreetWire() {
  const [channel, setChannel] = useState<(typeof CHANNELS)[number]>("THE NUMBERS");
  const [edition, setEdition] = useState("ALL");
  const counts = archiveCounts(ROLL, edition);

  return (
    <section className="street-wire" aria-labelledby="wire-heading">
      <header className="wire-header">
        <div>
          <div className="eyebrow">Never Fold / West Texas signal desk</div>
          <h2 id="wire-heading">Beyond the charge.</h2>
        </div>
        <span className="wire-status">PUBLIC SOURCES / NO LIVE FEED</span>
      </header>
      <div className="wire-channels" role="group" aria-label="Signal desk channels">
        {CHANNELS.map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={channel === item}
            aria-controls="wire-content"
            onClick={() => setChannel(item)}
          >
            {item}
          </button>
        ))}
      </div>
      <div id="wire-content" className="wire-content">
        {channel === "THE NUMBERS" && (
          <div className="wire-split">
            <div>
              <div className="eyebrow">Read the record. Not just the headline.</div>
              <h3>Inside the felony archive.</h3>
              <p>
                Explore the Ector County publication entries loaded on this site, grouped by
                edition. These are archive counts—not local crime rates or unique people.
              </p>
              <label className="wire-filter">
                Publication edition
                <select value={edition} onChange={(event) => setEdition(event.target.value)}>
                  <option value="ALL">All loaded editions</option>
                  {EDITIONS.map((item) => (
                    <option key={item}>{item}</option>
                  ))}
                </select>
              </label>
              <Link to="/records" search={{ view: "ROLL" }} className="wire-text-link">
                Read the felony records & original sources ↗
              </Link>
            </div>
            <div>
              <dl className="wire-counts" aria-label="Loaded felony publication entry counts">
                <div>
                  <dt>Total entries</dt>
                  <dd>{counts.total}</dd>
                </div>
                <div>
                  <dt>Indictment entries</dt>
                  <dd>{counts.indictments}</dd>
                </div>
                <div>
                  <dt>Disposition entries</dt>
                  <dd>{counts.dispositions}</dd>
                </div>
              </dl>
              <p className="wire-caveat">
                An indictment is an accusation, not a conviction. A disposition is a recorded
                outcome, not necessarily a conviction. Entries may repeat a person or case. This is
                not a complete or current docket.
              </p>
              <a
                href={CRIME_DASHBOARD}
                target="_blank"
                rel="noopener noreferrer"
                className="wire-text-link"
              >
                Want crime statistics? Open the Texas DPS dashboard ↗
              </a>
              <p className="wire-caveat">
                Official dashboard opens off-site. Select the agency, place and period there; no
                live statistics are imported here.
              </p>
            </div>
          </div>
        )}
        {channel === "SCANNER DESK" && (
          <div className="wire-split">
            <div>
              <div className="eyebrow">Listen. Then verify.</div>
              <h3>Chatter isn’t evidence.</h3>
              <p>
                Open a public county feed directory on Broadcastify. Check the feed name, area and
                current availability before listening.
              </p>
              <p className="wire-caveat">
                Directories checked January 1, 2027. Listings may be fire, amateur radio or
                out-of-area services—not necessarily local police dispatch. Streams can be delayed,
                offline or unavailable.
              </p>
            </div>
            <div>
              <div className="scanner-links">
                {SCANNER_DIRECTORIES.map((source) => (
                  <a key={source.url} href={source.url} target="_blank" rel="noopener noreferrer">
                    <span>
                      {source.label}
                      <small>Broadcastify directory / opens off-site</small>
                    </span>
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
              </div>
              <p className="wire-caveat">
                No embedded audio or verified live status. Radio traffic is unverified; it is not
                proof of an arrest, charge or guilt. Do not use it to approach an active incident.
              </p>
            </div>
          </div>
        )}
        {channel === "SOURCE CHECK" && (
          <div className="wire-split">
            <div>
              <div className="eyebrow">The source comes first</div>
              <h3>Show the source. Keep the context.</h3>
              <p>
                It’s easy for a radio call or a headline to travel without the full story. A blotter
                entry, an accusation and a court outcome mean different things. Check the original
                source, and remember there are people and families behind the record.
              </p>
              <p className="wire-caveat">
                Official crime reports and dashboards can differ by reporting period, agency
                participation and later updates. Compare like with like.
              </p>
            </div>
            <nav className="scanner-links" aria-label="Crime reporting sources">
              <a href={CRIME_REPORTS} target="_blank" rel="noopener noreferrer">
                <span>
                  Texas DPS crime reports<small>Official publications / opens off-site</small>
                </span>
                <span aria-hidden="true">↗</span>
              </a>
              <Link to="/records" search={{ view: "BLOTTER" }}>
                <span>
                  Odessa blotter archive<small>Loaded city-PDF entries, not live incidents</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link to="/records" search={{ view: "ROLL", kind: "DISPOSITION" }}>
                <span>
                  Felony dispositions<small>Published outcomes with source links</small>
                </span>
                <span aria-hidden="true">↗</span>
              </Link>
            </nav>
          </div>
        )}
      </div>
    </section>
  );
}
