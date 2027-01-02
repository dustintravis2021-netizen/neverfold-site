import { authEnabled } from "@/lib/auth/client";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { CIVIL_ROWS, MISSIONS } from "@/lib/nfm/catalog";
import { pad, splitRemain } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

const NAV = [
  { to: "/drones", label: "Drone Logs", description: "Public program records and requests." },
  { to: "/audits", label: "Audits", description: "Oversight records and citizen footage." },
  {
    to: "/jail-help",
    label: "Ector Jail Help",
    description: "Visits, mail, legal support, safety and release resources.",
  },
  { to: "/", label: "Start Here", description: "Choose a case and next steps." },
  { to: "/family", label: "Family Support", description: "Help someone facing jail or court." },
  { to: "/inside", label: "Prison & Parole", description: "Appeals, parole, and revocation." },
  { to: "/store", label: "Books & Manuals", description: "Browse the educational workbooks." },
  {
    to: "/judges",
    label: "Judge Data Sheets",
    description: "Ector County courts, sources, and public records.",
  },
  { to: "/records", label: "Public Records", description: "Indictments, outcomes, and blotter." },
  { to: "/name", label: "Name Timeline", description: "Search the public roll by name." },
  { to: "/seized", label: "Seized Property", description: "Estimate forfeiture deadlines." },
  { to: "/cost", label: "Cost Calculator", description: "Estimate bond, fines, and fees." },
  {
    to: "/bodycam",
    label: "Preserve Bodycam",
    description: "Video deadlines and request letters.",
  },
  {
    to: "/jaildays",
    label: "Jail Days Counter",
    description: "Track time held and release clocks.",
  },
  { to: "/plea", label: "Plea Offer Board", description: "Compare examples and saved offers." },
  { to: "/tools", label: "Legal Tools", description: "Checklists, letters, and calculators." },
  { to: "/desks", label: "Case Desks", description: "Organize work by case topic." },
  { to: "/portal", label: "Case Worksheet", description: "Review case papers on your device." },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const nfm = useNfm();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const indexRef = useRef<HTMLDetailsElement>(null);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (indexRef.current) indexRef.current.open = false;
  }, [path]);

  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const due = nfm.ready ? deadlineOf(nfm.fight) : null;
  const remain = now != null ? splitRemain(due, now) : null;
  const hot = remain != null && !remain.past && remain.days < 3;
  const tone = remain?.past ? "dead" : hot ? "hot" : "";

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <img
            className="brand-artwork"
            src="/never-fold-media-logo.jpeg"
            alt="Never Fold Media — scales balancing money and a heart"
            width="160"
            height="160"
            fetchPriority="high"
          />
        </Link>
        <div className="masthead-note">
          Texas / Unrepresented
          <br />
          The paper is the starting point.
        </div>
        <div className="top-actions">
          <button
            type="button"
            className="btn btn-sm"
            onClick={nfm.toggleTheme}
            aria-label="Toggle theme"
          >
            {nfm.theme === "dark" ? "Day" : "Night"}
          </button>
          <button
            type="button"
            className="btn btn-sm"
            onClick={() => nfm.setDrawer("comms")}
            aria-label="Open comms"
          >
            Comms
          </button>
          <AccountSlot />
          <button
            type="button"
            className="btn btn-amber btn-sm"
            onClick={() => nfm.setDrawer("pack")}
          >
            Pack {nfm.pack.length}
          </button>
        </div>
      </header>

      <div className="index-bar">
        <nav className="quick-nav" aria-label="Featured sections">
          <Link to="/store">
            Books &amp; Manuals <span aria-hidden="true">→</span>
          </Link>
          <Link to="/records">
            Public Records <span aria-hidden="true">→</span>
          </Link>
          <Link to="/tools" search={{ tool: "rights-card" }}>
            Legal Tools <span aria-hidden="true">→</span>
          </Link>
        </nav>
        <details
          className="site-index"
          ref={indexRef}
          onKeyDown={(event) => {
            if (event.key === "Escape") {
              event.currentTarget.open = false;
              event.currentTarget.querySelector("summary")?.focus();
            }
          }}
        >
          <summary>
            Explore the index <span aria-hidden="true">+</span>
          </summary>
          <nav className="desk-nav" aria-label="All sections">
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={path === item.to ? "active" : undefined}
                aria-current={path === item.to ? "page" : undefined}
              >
                <span className="nav-label">{item.label}</span>
                <span className="nav-description">{item.description}</span>
              </Link>
            ))}
          </nav>
        </details>
      </div>

      {mission && remain && (
        <Link to="/" className={`clock-strip ${tone} ${hot ? "pulse" : ""}`}>
          <div>
            <div className="t-lbl">{remain.past ? "Clock expired" : mission.clock}</div>
            <div className="mono" style={{ fontSize: 11 }}>
              {mission.kicker} · tap to return to the file
            </div>
          </div>
          <div className="clock-nums">
            {remain.past ? "+" : ""}
            {pad(remain.days)}:{pad(remain.hours)}:{pad(remain.mins)}:{pad(remain.secs)}
          </div>
        </Link>
      )}

      <div className="page">{children}</div>
      <footer className="site-footer">
        <div className="footer-signature">
          Built for the ones
          <br />
          <em>nobody explained it to.</em>
        </div>
        <div>
          Educational manuals and public records. Not legal advice. No attorney-client relationship.
          Not for tenant, job, credit, or insurance screening. Sex-offense names stay on the public
          roll. This site does not write a defense for them.
        </div>
        <div className="row">
          <Link to="/records">Ranges</Link>
          <button
            type="button"
            className="btn btn-crimson btn-sm"
            onClick={() => nfm.setDrawer("takedown")}
          >
            Correction
          </button>
          <button type="button" className="btn btn-sm" onClick={() => nfm.setDrawer("bug")}>
            Bug
          </button>
        </div>
      </footer>

      {nfm.drawer && (
        <>
          <button
            type="button"
            className="sheet-back"
            aria-label="Close"
            onClick={() => nfm.setDrawer(null)}
          />
          <aside className="sheet" role="dialog" aria-modal="true">
            <DrawerBody />
          </aside>
        </>
      )}
      {nfm.toast && <div className="toast">{nfm.toast}</div>}
      <pre id="pia-print" style={{ display: "none" }} />
    </div>
  );
}

function AccountSlot() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <span className="btn btn-sm" style={{ width: 88 }} aria-hidden />;
  if (authEnabled && user) return <UserButton />;
  return (
    <Link to="/login" className="btn btn-sm">
      Account
    </Link>
  );
}

function DrawerBody() {
  const nfm = useNfm();
  if (nfm.drawer === "pack") return <PackSheet />;
  if (nfm.drawer === "comms") return <CommsSheet />;
  if (nfm.drawer === "takedown") return <TakedownSheet />;
  if (nfm.drawer === "csv") return <CsvSheet />;
  if (nfm.drawer === "sponsor") return <SponsorSheet />;
  return <BugSheet />;
}

function SheetHead({ title }: { title: string }) {
  const nfm = useNfm();
  return (
    <div className="between" style={{ marginBottom: 12 }}>
      <h2 className="display" style={{ fontSize: 32, margin: 0 }}>
        {title}
      </h2>
      <button type="button" className="btn btn-sm" onClick={() => nfm.setDrawer(null)}>
        Close
      </button>
    </div>
  );
}

function PackSheet() {
  const nfm = useNfm();
  const { subtotal, pct, disc, total } = nfm.packMath;
  const live = nfm.pack.filter((s) => s.live && s.url);
  const held = nfm.pack.filter((s) => !(s.live && s.url));
  return (
    <>
      <SheetHead title="Litigation pack" />
      <p className="muted">
        Each live title opens its own Gumroad page. The percent is site math. Gumroad does not
        charge it.
      </p>
      <div className="mono" style={{ marginBottom: 8 }}>
        Site math {Math.round(pct * 100)}%
      </div>
      <div className="stack">
        {nfm.pack.length === 0 && <p className="mono muted">Pack is empty.</p>}
        {nfm.pack.map((s) => (
          <div key={s.id} className="between panel">
            <div>
              <div className="mono" style={{ color: "var(--color-amber)", fontSize: 11 }}>
                {s.id} · ${s.price}
              </div>
              <strong>{s.title}</strong>
            </div>
            <button type="button" className="btn btn-sm" onClick={() => nfm.removeSku(s.id)}>
              ×
            </button>
          </div>
        ))}
      </div>
      <div className="stack" style={{ marginTop: 12 }}>
        <div className="between mono">
          <span>List</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="between mono">
          <span>Not charged by Gumroad</span>
          <span>-${disc.toFixed(2)}</span>
        </div>
        <div className="between">
          <span className="display" style={{ fontSize: 28 }}>
            If it matched
          </span>
          <span className="display" style={{ fontSize: 28, color: "var(--color-amber)" }}>
            ${total.toFixed(2)}
          </span>
        </div>
        {live.map((s) => (
          <a key={s.id} className="btn btn-amber" href={s.url} target="_blank" rel="noreferrer">
            Checkout {s.id}
          </a>
        ))}
        {nfm.pack.length > 0 && live.length === 0 && (
          <button type="button" className="btn" disabled>
            Nothing in this pack is on sale
          </button>
        )}
        {held.length > 0 && (
          <p className="muted">{held.map((s) => s.id).join(", ")} is not on Gumroad.</p>
        )}
      </div>
    </>
  );
}

function CommsSheet() {
  const nfm = useNfm();
  const [text, setText] = useState("");
  return (
    <>
      <SheetHead title="Comms rail" />
      <p className="muted">
        Local channel. Emails and phone numbers are scrubbed before they stick.
      </p>
      <div className="stack" style={{ marginBottom: 10 }}>
        {nfm.comms.map((c) => (
          <div key={c.id} className="panel">
            <div className="t-lbl">{c.at}</div>
            <div>{c.body}</div>
          </div>
        ))}
      </div>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          nfm.postComms(text);
          setText("");
        }}
      >
        <label className="field-label" htmlFor="comms">
          Drop a note
        </label>
        <textarea id="comms" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-amber" type="submit">
          Post scrubbed
        </button>
      </form>
    </>
  );
}

function TakedownSheet() {
  const nfm = useNfm();
  const [status, setStatus] = useState("");
  return (
    <>
      <SheetHead title="Takedown desk" />
      <p className="muted">
        Correction, expunction, sealed record, or wrong-person match. Logged on this device in the
        preview. The live site posts to the takedown endpoint.
      </p>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          if (String(data.get("website") || "")) return;
          const caseNo = String(data.get("case") || "").trim();
          if (!caseNo) return;
          const key = "nfm_takedown_v1";
          const prev = JSON.parse(localStorage.getItem(key) || "[]") as unknown[];
          prev.unshift({
            caseNo,
            county: String(data.get("county") || ""),
            reason: String(data.get("reason") || ""),
            at: new Date().toISOString(),
          });
          localStorage.setItem(key, JSON.stringify(prev.slice(0, 20)));
          setStatus(`Logged ${caseNo}. No raw email was stored.`);
          e.currentTarget.reset();
        }}
      >
        <input
          name="website"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden
          style={{ position: "absolute", left: -9999 }}
        />
        <label className="field-label">
          Case / record
          <input name="case" required placeholder="Cause number" />
        </label>
        <label className="field-label">
          County
          <input name="county" placeholder="Ector" />
        </label>
        <label className="field-label">
          Reason
          <select name="reason" defaultValue="expunction">
            <option value="expunction">Expunction</option>
            <option value="sealed">Sealed / nondisclosure</option>
            <option value="correction">Factual correction</option>
            <option value="wrong-person">Wrong person</option>
          </select>
        </label>
        <button className="btn btn-crimson" type="submit">
          File takedown note
        </button>
        {status && <div className="mono">{status}</div>}
      </form>
    </>
  );
}

function CsvSheet() {
  const nfm = useNfm();
  const [ok, setOk] = useState(false);
  return (
    <>
      <SheetHead title="Data Pro gate" />
      <p className="muted">
        Sample civil-distress rows only. Confirm this export will not be used for tenant,
        employment, credit, or insurance screening.
      </p>
      <label className="checkline">
        <input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} />
        <span>I agree to the non-FCRA research limit.</span>
      </label>
      <button
        type="button"
        className="btn btn-amber"
        disabled={!ok}
        onClick={() => {
          const header = "type,county,id,summary,date,note";
          const lines = CIVIL_ROWS.map((r) =>
            [r.type, r.county, r.id, r.summary, r.date, r.note]
              .map((v) => `"${String(v).replaceAll('"', '""')}"`)
              .join(","),
          );
          const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
          const url = URL.createObjectURL(blob);
          const a = document.createElement("a");
          a.href = url;
          a.download = "neverfold-civil-distress-sample.csv";
          a.click();
          URL.revokeObjectURL(url);
          nfm.ping("Sample CSV downloaded");
          nfm.setDrawer(null);
        }}
      >
        Download sample CSV
      </button>
    </>
  );
}

function SponsorSheet() {
  const nfm = useNfm();
  return (
    <>
      <SheetHead title="County sponsor" />
      <p className="muted">
        $250–$500/mo pinned slots for bondsmen, PIs, process servers, and defense counsel. No
        sponsor slot sits on a sex-offense row. The name still prints.
      </p>
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const text = `Never Fold sponsor inquiry\nCounty: ${data.get("county")}\nTrade: ${data.get("biz")}\nName: ${data.get("name")}`;
          void navigator.clipboard?.writeText(text);
          nfm.ping("Inquiry copied. Paste it into email.");
        }}
      >
        <label className="field-label">
          County
          <select name="county" defaultValue="Ector">
            <option>Ector</option>
            <option>Midland</option>
          </select>
        </label>
        <label className="field-label">
          Trade
          <select name="biz" defaultValue="Bail">
            <option>Bail</option>
            <option>Private investigator</option>
            <option>Process server</option>
            <option>Defense counsel</option>
          </select>
        </label>
        <label className="field-label">
          Name
          <input name="name" required />
        </label>
        <button className="btn btn-amber" type="submit">
          Copy inquiry
        </button>
      </form>
    </>
  );
}

function BugSheet() {
  const nfm = useNfm();
  return (
    <>
      <SheetHead title="Bug report" />
      <form
        className="stack"
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const note = String(data.get("note") || "").trim();
          if (!note) return;
          const key = "nfm_bugs_v1";
          const prev = JSON.parse(localStorage.getItem(key) || "[]") as unknown[];
          prev.unshift({ note: note.slice(0, 500), at: new Date().toISOString() });
          localStorage.setItem(key, JSON.stringify(prev.slice(0, 30)));
          nfm.ping("Bug logged on this device");
          nfm.setDrawer(null);
        }}
      >
        <label className="field-label">
          What broke
          <textarea name="note" required placeholder="Screen, button, wrong date..." />
        </label>
        <button className="btn btn-amber" type="submit">
          Log it
        </button>
      </form>
    </>
  );
}
