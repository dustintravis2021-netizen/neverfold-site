import { SCANNER_DIRECTORIES } from "@/lib/nfm/public-sources";
import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { CIVIL_ROWS, MOVES } from "@/lib/nfm/catalog";
import { DIRECTORY, HUBS } from "@/lib/nfm/shelf";
import { useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/intel")({
  head: () => pageSeo("/intel"),
  component: IntelPage,
});

const PORTALS = [
  ["Texas AG open records", "https://www.texasattorneygeneral.gov/open-government"],
  ["Judicial Conduct", "https://www.scjc.texas.gov/"],
  ["Texas Ethics Commission", "https://www.ethics.state.tx.us/"],
  ["CourtListener / RECAP", "https://www.courtlistener.com/"],
  ["Ector County", "https://www.co.ector.tx.us/"],
  ["Midland County", "https://www.co.midland.tx.us/"],
];

function IntelPage() {
  const nfm = useNfm();
  const [filter, setFilter] = useState("ALL");
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<"ALL" | "PERMIAN" | "METRO">("PERMIAN");
  const rows = filter === "ALL" ? CIVIL_ROWS : CIVIL_ROWS.filter((r) => r.type === filter);
  const hubs = HUBS.filter(
    (h) =>
      (group === "ALL" || h.group === group) &&
      `${h.city} ${h.county}`.toLowerCase().includes(q.toLowerCase()),
  );

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">{HUBS.length} courthouses · Permian first</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Find the right court office.
        </h1>
        <p className="muted">
          Search by county or city for a clerk portal, phone number and courthouse address. Start
          with the county named on your paperwork. Confirm hours and filing instructions with the
          office before making a trip.
        </p>
      </div>

      <div className="row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="County or city"
          aria-label="Search counties"
        />
        {(["PERMIAN", "METRO", "ALL"] as const).map((g) => (
          <button
            key={g}
            type="button"
            className={group === g ? "btn btn-amber btn-sm" : "btn btn-sm"}
            onClick={() => setGroup(g)}
          >
            {g === "PERMIAN" ? "Basin" : g === "METRO" ? "Metro" : "All"}
          </button>
        ))}
      </div>
      <div className="sku-grid">
        {hubs.map((h) => (
          <article key={h.id} className={h.featured ? "panel edge-amber" : "panel"}>
            <div className="t-lbl">{h.group === "PERMIAN" ? "Permian" : "Metro"}</div>
            <h2 className="display" style={{ fontSize: 26, margin: "2px 0" }}>
              {h.city}
            </h2>
            <div>
              {h.county} · {h.courts}
            </div>
            <p className="muted" style={{ margin: "6px 0" }}>
              {h.coa}
              <br />
              {h.address}
            </p>
            <div className="row">
              <a className="btn btn-sm" href={`tel:${h.phone.replace(/[^\d+]/g, "")}`}>
                {h.phone}
              </a>
              <a className="btn btn-amber btn-sm" href={h.portal} target="_blank" rel="noreferrer">
                Clerk portal
              </a>
            </div>
          </article>
        ))}
      </div>
      <section className="stack">
        <div className="eyebrow">When the county will not answer</div>
        {DIRECTORY.map((d) => (
          <article key={d.name} className="panel between" style={{ gap: 12 }}>
            <div>
              <div className="t-lbl">
                {d.kind} · {d.where}
              </div>
              <strong>{d.name}</strong>
              <div className="muted">
                {d.what}
                {d.phone ? ` · ${d.phone}` : ""}
              </div>
            </div>
            <a className="btn btn-sm" href={d.url} target="_blank" rel="noreferrer">
              Open
            </a>
          </article>
        ))}
      </section>
      <section className="split" style={{ display: "grid", gap: 8 }}>
        <div className="panel panel-accent">
          <div className="between">
            <h2 className="display" style={{ fontSize: 28, margin: 0 }}>
              Saved watches & example changes
            </h2>
            <span className="badge">Local</span>
          </div>
          <div className="stack" style={{ marginTop: 10 }}>
            {nfm.watches.map((w) => (
              <div key={w.caseNum + w.at} className="panel edge-amber">
                <div className="mono">{w.caseNum}</div>
                <div>{w.court}</div>
                <div className="muted mono">
                  Armed {w.at.slice(0, 10)}
                  {w.email ? ` · ${w.email}` : ""}
                </div>
              </div>
            ))}
            {MOVES.map((m) => (
              <div key={m.caseNo + m.kind}>
                <span className="badge badge-amber">{m.kind}</span>{" "}
                <span className="mono">{m.caseNo}</span>
                <div className="muted">{m.detail}</div>
                <div className="mono muted">{m.at}</div>
              </div>
            ))}
          </div>
          <p className="muted">
            The changes shown above are labeled examples, not a live clerk feed. Saved watches are
            browser notes unless the registration service confirms otherwise.
          </p>
        </div>

        <form
          className="panel stack"
          onSubmit={(e) => {
            e.preventDefault();
            const form = e.currentTarget;
            const data = new FormData(form);
            if (String(data.get("website") || "")) return;
            const caseNum = String(data.get("case") || "").trim();
            if (!caseNum) return;
            const court = String(data.get("court") || "");
            const email = String(data.get("email") || "");
            setStatus("Registering watch…");
            void fetch("/api/public/docket-watch", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                website: "",
                case_number: caseNum,
                court,
                email,
              }),
            })
              .then(async (res) => {
                const body = (await res.json().catch(() => ({}))) as {
                  ok?: boolean;
                  message?: string;
                  error?: string;
                  watch_id?: string;
                };
                if (!res.ok || body.ok === false) {
                  nfm.addWatch({ caseNum, court, email });
                  setStatus(body.error || "API offline. Watch pinned on this phone only.");
                  return;
                }
                nfm.addWatch({ caseNum, court, email });
                setStatus(
                  `${body.watch_id ? body.watch_id + " · " : ""}${body.message || "Watch registered."}`,
                );
                form.reset();
              })
              .catch(() => {
                nfm.addWatch({ caseNum, court, email });
                setStatus("Network down. Watch pinned on this phone until the API answers.");
              });
          }}
        >
          <div className="eyebrow">Case watch</div>
          <h2 className="display" style={{ fontSize: 28, margin: 0 }}>
            Register the number
          </h2>
          <p className="muted">
            This form attempts to register a case watch. Read the status after submitting: if the
            service is unavailable, the watch is saved only in this browser and no email is sent.
            Keep checking the official docket; a saved watch is not a court notification.
          </p>
          <input
            name="website"
            tabIndex={-1}
            autoComplete="off"
            aria-hidden
            style={{ position: "absolute", left: -9999 }}
          />
          <label className="field-label">
            Case / docket
            <input name="case" required placeholder="26-1410-CR" />
          </label>
          <label className="field-label">
            Court
            <select name="court" defaultValue="Ector County District Court">
              <option>Ector County District Court</option>
              <option>Midland County Court</option>
              <option>W.D. Tex. Bankruptcy (Midland-Odessa)</option>
            </select>
          </label>
          <label className="field-label">
            Alert email (optional)
            <input name="email" type="email" placeholder="you@example.com" />
          </label>
          <button className="btn btn-amber" type="submit">
            Request a case watch
          </button>
          {status && <div className="mono">{status}</div>}
        </form>
      </section>

      <section className="panel edge-crimson">
        <div className="badge badge-crimson">Unverified dispatch chatter</div>
        <h2 className="display" style={{ fontSize: 28, margin: "8px 0" }}>
          Scanner firewall
        </h2>
        <p className="muted">
          Never treat radio audio as proof of arrest, guilt, or a filing. These are external county
          directories, not verified local-police streams. Availability and coverage vary; feeds can
          be delayed or offline.
        </p>
        <div className="card-grid">
          {SCANNER_DIRECTORIES.map((source) => (
            <a
              className="panel"
              key={source.url}
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div className="t-lbl">{source.label}</div>
              <strong>Browse public feed directory ↗</strong>
            </a>
          ))}
          <Link to="/store" className="panel">
            <div className="t-lbl">Press wire · $99–$199/mo</div>
            <strong>Indictment alerts, not chatter</strong>
          </Link>
        </div>
      </section>

      <section className="panel">
        <div className="between">
          <h2 className="display" style={{ fontSize: 28, margin: 0 }}>
            Civil distress
          </h2>
          <button
            type="button"
            className="btn btn-amber btn-sm"
            onClick={() => nfm.setDrawer("csv")}
          >
            Export CSV
          </button>
        </div>
        <div className="chips" style={{ margin: "10px 0" }}>
          {["ALL", "FORECLOSURE", "BANKRUPTCY", "EVICTION", "CH59"].map((f) => (
            <button
              key={f}
              type="button"
              className={filter === f ? "btn btn-amber btn-sm" : "btn btn-sm"}
              onClick={() => setFilter(f)}
            >
              {f === "ALL" ? "All" : f === "CH59" ? "Ch. 59" : f[0] + f.slice(1).toLowerCase()}
            </button>
          ))}
        </div>
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Type</th>
                <th>County</th>
                <th>ID</th>
                <th>Summary</th>
                <th>Date</th>
                <th>Leverage</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.id}>
                  <td>
                    <span
                      className={r.type === "CH59" ? "badge badge-crimson" : "badge badge-amber"}
                    >
                      {r.type}
                    </span>
                  </td>
                  <td>{r.county}</td>
                  <td className="mono">{r.id}</td>
                  <td>{r.summary}</td>
                  <td className="mono">{r.date}</td>
                  <td>{r.note}</td>
                  <td>
                    <button
                      type="button"
                      className="btn btn-amber btn-sm"
                      onClick={() => nfm.addSku(r.sku)}
                    >
                      Playbook
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <a href="https://www.co.ector.tx.us/" target="_blank" rel="noreferrer">
            Ector clerk
          </a>
          <a href="https://www.co.midland.tx.us/" target="_blank" rel="noreferrer">
            Midland clerk
          </a>
          <a
            href="https://www.courtlistener.com/?type=r&court=txwb"
            target="_blank"
            rel="noreferrer"
          >
            W.D. Tex. bankruptcy
          </a>
          <a href="https://www.txcourts.gov/" target="_blank" rel="noreferrer">
            Texas courts
          </a>
        </div>
      </section>

      <section>
        <h2 className="display" style={{ fontSize: 28 }}>
          Accountability index
        </h2>
        <div className="card-grid">
          {PORTALS.map(([label, href]) => (
            <a key={href} className="panel" href={href} target="_blank" rel="noreferrer">
              {label}
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}
