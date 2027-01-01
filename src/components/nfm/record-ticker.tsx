import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { ROLL } from "@/lib/nfm/wire";
import { recordContext } from "@/lib/nfm/record-context";
import { recentRoll } from "@/lib/nfm/recent-roll";

const entries = recentRoll(ROLL);

export function RecordTicker() {
  const [paused, setPaused] = useState(false);
  if (!entries.length) return null;
  return (
    <section
      className={`record-wire${paused ? " is-paused" : ""}`}
      aria-label="Recent entries in the public-record archive"
    >
      <div className="wire-heading">
        <Link to="/records">
          <span className="wire-dot" aria-hidden="true" /> On the record{" "}
          <span aria-hidden="true">→</span>
        </Link>
        <span>Latest on file · not a live feed</span>
        <button
          className="ticker-toggle"
          type="button"
          aria-pressed={paused}
          onClick={() => setPaused(!paused)}
        >
          {paused ? "Resume ticker" : "Pause ticker"}
        </button>
      </div>
      <div className="wire-window">
        <div className="wire-track">
          <ul className="wire-group">
            {entries.map((entry, i) => (
              <li key={i}>
                <a href={entry.source} target="_blank" rel="noreferrer" className="wire-entry">
                  <span className={`wire-kind ${entry.kind.toLowerCase()}`}>{entry.kind}</span>
                  <span className="wire-name">{entry.name}</span>
                  <span>
                    {recordContext(entry).county} · {recordContext(entry).judgeLabel}
                  </span>
                  <span>{entry.detail}</span>
                  <span className="wire-date">Published {entry.edition} / Odessa American →</span>
                </a>
              </li>
            ))}
          </ul>
          <div className="wire-group wire-copy" aria-hidden="true" inert>
            {entries.map((entry, i) => (
              <span className="wire-entry" key={i}>
                <span className={`wire-kind ${entry.kind.toLowerCase()}`}>{entry.kind}</span>
                <span className="wire-name">{entry.name}</span>
                <span>
                  {recordContext(entry).county} · {recordContext(entry).judgeLabel}
                </span>
                <span>{entry.detail}</span>
                <span className="wire-date">Published {entry.edition} / Odessa American →</span>
              </span>
            ))}
          </div>
        </div>
      </div>
      <p className="wire-disclaimer">
        Ector County archive. An indictment is an accusation, not a conviction. Presumed innocent.
        Dispositions are reported outcomes, not a complete case history.
      </p>
    </section>
  );
}
