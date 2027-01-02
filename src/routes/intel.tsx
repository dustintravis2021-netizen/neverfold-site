import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { CIVIL_ROWS, MOVES } from "@/lib/nfm/catalog";
import { DIRECTORY, HUBS } from "@/lib/nfm/shelf";
import { useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/intel")({ component: IntelPage });

const PORTALS = [
  ["Texas AG open records", "https://www.texasattorneygeneral.gov/open-government"],
  ["Judicial Conduct", "https://www.scjc.texas.gov/"],
  ["Texas Ethics Commission", "https://www.ethics.state.tx.us/"],
  ["CourtListener / RECAP", "https://www.courtlistener.com/"],
  ["Ector County", "https://www.ectorcountytx.gov/243/District-Clerk"],
  ["Midland County", "https://www.co.midland.tx.us/"],
];

function IntelPage() {
  const nfm = useNfm();
  const [filter, setFilter] = useState("ALL");
  const [status, setStatus] = useState("");
  const [q, setQ] = useState("");
  const [group, setGroup] = useState<"ALL" | "PERMIAN" | "METRO">("PERMIAN");
  const rows = filter === "ALL" ? CIVIL_ROWS : CIVIL_ROWS.filter((r) => r.type === filter);
  const hubs = HUBS.filter((h) => (group === "ALL" || h.group === group) && `${h.city} ${h.county}`.toLowerCase().includes(q.toLowerCase()));

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">{HUBS.length} courthouses · Permian first</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Where the case is
        </h1>
        <p className="muted">Clerk, courts, and the public portal. The Basin is first. The big counties are the rest of Texas.</p>
      </div>

      <div className="row">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="County or city" aria-label="Search counties" />
        {(["PERMIAN", "METRO", "ALL"] as const).map((g) => (
          <button key={g} type="button" className={group === g ? "btn btn-amber btn-sm" : "btn btn-sm"} onClick={() => setGroup(g)}>
            {g === "PERMIAN" ? "Basin" : g === "METRO" ? "Metro" : "All"}
          </button>
        ))}
      </div>
      <div className="sku-grid">
        {hubs.map((h) => (
          <article key={h.id} className={h.featured ? "panel edge-amber" : "panel"}>
            <div className="t-lbl">{h.group === "PERMIAN" ? "Permian" : "Metro"}</div>
            <h2 className="display" style={{ fontSize: 26, margin: "2px 0" }}>{h.city}</h2>
            <div>{h.county} · {h.courts}</div>
            <p className="muted" style={{ margin: "6px 0" }}>{h.coa}<br />{h.address}</p>
            <div className="row">
              <a className="btn btn-sm" href={`tel:${h.phone.replace(/[^\d+]/g, "")}`}>{h.phone}</a>
              <a className="btn btn-amber btn-sm" href={h.portal} target="_blank" rel="noreferrer">Clerk portal</a>
            </div>
          </article>
        ))}
      </div>
      <section className="stack">
        <div className="eyebrow">When the county will not answer</div>
        {DIRECTORY.map((d) => (
          <article key={d.name} className="panel between" style={{ gap: 12 }}>
            <div>
              <div className="t-lbl">{d.kind} · {d.where}</div>
              <strong>{d.name}</strong>
              <div className="muted">{d.what}{d.phone ? ` · ${d.phone}` : ""}</div>
            </div>
            <a className="btn btn-sm" href={d.url} target="_blank" rel="noreferrer">Open</a>
          </article>
        ))}
      </section>
      <section className="split" style={{ display: "grid", gap: 8 }}>
        <div className="panel panel-accent">
          <div className="between">
            <h2 className="display" style={{ fontSize: 28, margin: 0 }}>
              Saved case references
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
          <p className="mono muted">References stay on this device. Use the official clerk portals to check for updates.</p>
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
            nfm.addWatch({ caseNum, court });
            setStatus("Case saved on this device only. No monitoring or email alerts are active.");
            form.reset();
          }}
        >
          <div className="eyebrow">Local case bookmark</div>
          <h2 className="display" style={{ fontSize: 28, margin: 0 }}>
            Save a case reference
          </h2>
          <p className="muted">
            Save a case number locally for reference. Automated docket monitoring and email alerts
            are not available. Check the official clerk portal for updates.
          </p>
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: "absolute", left: -9999 }} />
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
          <button className="btn btn-amber" type="submit">
            Save on this device
          </button>
          {status && <div className="mono">{status}</div>}
        </form>
      </section>


      <section className="panel">
        <div className="between">
          <h2 className="display" style={{ fontSize: 28, margin: 0 }}>
            Civil distress
          </h2>
          <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.setDrawer("csv")}>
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
                    <span className={r.type === "CH59" ? "badge badge-crimson" : "badge badge-amber"}>{r.type}</span>
                  </td>
                  <td>{r.county}</td>
                  <td className="mono">{r.id}</td>
                  <td>{r.summary}</td>
                  <td className="mono">{r.date}</td>
                  <td>{r.note}</td>
                  <td>
                    <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.addSku(r.sku)}>
                      Playbook
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="row" style={{ marginTop: 10 }}>
          <a href="https://www.ectorcountytx.gov/243/District-Clerk" target="_blank" rel="noreferrer">
            Ector clerk
          </a>
          <a href="https://www.co.midland.tx.us/" target="_blank" rel="noreferrer">
            Midland clerk
          </a>
          <a href="https://www.courtlistener.com/?type=r&court=txwb" target="_blank" rel="noreferrer">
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
