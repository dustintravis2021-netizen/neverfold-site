import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { UserButton } from "@/lib/auth/gates";
import { authEnabled } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { CIVIL_ROWS, MISSIONS } from "@/lib/nfm/catalog";
import { pad, splitRemain } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

const NAV = [
  { to: "/", label: "Start Here" },
  { to: "/family", label: "Family Court" },
  { to: "/inside", label: "Prison / TDCJ" },
  { to: "/store", label: "Book Store" },
  { to: "/records", label: "Case Search" },
  { to: "/drones", label: "Drones" },
  { to: "/records", label: "Seizures", search: { view: "FORFEITURE" as const } },
  { to: "/audits", label: "Audits" },
  { to: "/tools", label: "Free Tools" },
  { to: "/portal", label: "My Case" },
] as const;

const DOCK = [
  { to: "/", label: "Home" },
  { to: "/store", label: "Books" },
  { to: "/tools", label: "Tools" },
  { to: "/portal", label: "My Case" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const nfm = useNfm();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const view = useRouterState({
    select: (s) => (s.location.search as { view?: string }).view,
  });
  const [now, setNow] = useState<number | null>(null);
  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);
  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const due = nfm.ready ? deadlineOf(nfm.fight) : null;
  const remain = now != null ? splitRemain(due, now) : null;
  const hot = remain != null && !remain.past && remain.days < 3;
  const tone = remain?.past ? "dead" : hot ? "hot" : "";

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand"><b>NEVER FOLD</b><span>UNREPRESENTED</span></Link>
        <div className="top-actions">
          <button type="button" className="btn btn-sm" onClick={nfm.toggleTheme}>{nfm.theme === "dark" ? "Light mode" : "Dark mode"}</button>
          <button type="button" className="btn btn-sm" onClick={() => nfm.setDrawer("comms")}>Messages</button>
          <AccountSlot />
          <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.setDrawer("pack")}>Cart ({nfm.pack.length})</button>
        </div>
        <nav className="desk-nav" aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.label}
              to={item.to}
              search={"search" in item ? item.search : undefined}
              className={
                path === item.to &&
                (item.label === "Seizures" ? view === "FORFEITURE" : item.label !== "Case Search" || view !== "FORFEITURE")
                  ? "active"
                  : undefined
              }
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </header>
      {mission && remain && (
        <Link to="/" className={`clock-strip ${tone} ${hot ? "pulse" : ""}`}>
          <div><div className="t-lbl">{remain.past ? "Clock expired" : mission.clock}</div></div>
          <div className="clock-nums">{remain.past ? "+" : ""}{pad(remain.days)}:{pad(remain.hours)}:{pad(remain.mins)}:{pad(remain.secs)}</div>
        </Link>
      )}
      <main className="page">{children}</main>
      <footer className="site-footer">
        <div className="display" style={{ fontSize: 22 }}>NEVER FOLD</div>
        <nav aria-label="Texas pro se resources" className="row" style={{flexWrap:"wrap",gap:12}}>{[["/tools","Free Texas pro se tools"],["/seized","Seized asset clock"],["/bodycam","Bodycam delete clock"],["/jaildays","Jail days counter"],["/cost","Court cost estimator"],["/plea","Plea offer board"],["/family","Texas family court desk"],["/inside","TDCJ family help"],["/store","Texas pro se manuals"]].map(([to,label])=><Link key={to} to={to as never}>{label}</Link>)}</nav>
        <div>Educational manuals and public records. Not legal advice. Not a law firm.</div>
        <div className="row">
          <button type="button" className="btn btn-crimson btn-sm" onClick={() => nfm.setDrawer("takedown")}>Request correction</button>
          <button type="button" className="btn btn-sm" onClick={() => nfm.setDrawer("bug")}>Report a bug</button>
        </div>
      </footer>
      <nav className="dock" aria-label="Mobile">
        {DOCK.map((item) => (
          <Link key={item.to} to={item.to} className={path === item.to ? "active" : undefined}>{item.label}</Link>
        ))}
        <button type="button" className={nfm.drawer === "pack" ? "active" : undefined} onClick={() => nfm.setDrawer("pack")}>Cart</button>
      </nav>
      {nfm.drawer && (
        <>
          <button type="button" className="sheet-back" aria-label="Close" onClick={() => nfm.setDrawer(null)} />
          <aside className="sheet" role="dialog" aria-modal="true" aria-label="Panel"><DrawerBody /></aside>
        </>
      )}
      {nfm.toast && <div className="toast" role="status" aria-live="polite">{nfm.toast}</div>}
      <pre id="pia-print" style={{ display: "none" }} />
    </div>
  );
}

function AccountSlot() {
  const { user, isPending } = useCurrentUserState();
  if (!authEnabled || isPending || !user) return <Link to="/login" className="btn btn-sm">Account</Link>;
  return <UserButton />;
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
      <h2 className="display" style={{ fontSize: 32, margin: 0 }}>{title}</h2>
      <button type="button" className="btn btn-sm" onClick={() => nfm.setDrawer(null)}>Close</button>
    </div>
  );
}

function PackSheet() {
  const nfm = useNfm();
  const { subtotal } = nfm.packMath;
  const live = nfm.pack.filter((s) => s.live && s.url);
  const held = nfm.pack.filter((s) => !(s.live && s.url));
  return (
    <>
      <SheetHead title="Your cart" />
      <p className="muted">Each live title checks out on its own Gumroad page at the price shown. No bundle discount is applied.</p>
      <div className="stack">
        {nfm.pack.length === 0 && <p className="mono muted">Cart is empty.</p>}
        {nfm.pack.map((s) => (
          <div key={s.id} className="between panel">
            <div>
              <div className="mono" style={{ color: "var(--color-amber)", fontSize: 11 }}>{s.id} · ${s.price}</div>
              <strong>{s.title}</strong>
            </div>
            <button type="button" className="btn btn-sm" aria-label={`Remove ${s.title} from pack`} onClick={() => nfm.removeSku(s.id)}>Remove</button>
          </div>
        ))}
      </div>
      <div className="stack" style={{ marginTop: 12 }}>
        <div className="between"><span className="display" style={{ fontSize: 28 }}>List total</span><span className="display" style={{ fontSize: 28, color: "var(--color-amber)" }}>${subtotal.toFixed(2)}</span></div>
        {live.map((s) => (
          <a key={s.id} className="btn btn-amber" href={s.url} target="_blank" rel="noreferrer">Checkout {s.id}</a>
        ))}
        {nfm.pack.length > 0 && live.length === 0 && <button type="button" className="btn" disabled>Nothing in this pack is on sale</button>}
        {held.length > 0 && <p className="muted">{held.map((s) => s.id).join(", ")} is not on Gumroad.</p>}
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
      <form className="stack" onSubmit={(e) => { e.preventDefault(); nfm.postComms(text); setText(""); }}>
        <textarea id="comms" value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-amber" type="submit">Post scrubbed</button>
      </form>
      <div className="stack" style={{ marginTop: 10 }}>
        {nfm.comms.map((c) => (<div key={c.id} className="panel"><div className="t-lbl">{c.at}</div><div>{c.body}</div></div>))}
      </div>
    </>
  );
}

function TakedownSheet() {
  const [status, setStatus] = useState("");
  return (
    <>
      <SheetHead title="Takedown desk" />
      <form className="stack" onSubmit={(e) => {
        e.preventDefault();
        const data = new FormData(e.currentTarget);
        const caseNo = String(data.get("case") || "").trim();
        if (!caseNo) return;
        const key = "nfm_takedown_v1";
        const prev = JSON.parse(localStorage.getItem(key) || "[]") as unknown[];
        prev.unshift({ caseNo, at: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(prev.slice(0, 20)));
        setStatus(`Logged ${caseNo}.`);
        e.currentTarget.reset();
      }}>
        <label className="field-label">Case<input name="case" required /></label>
        <button className="btn btn-crimson" type="submit">File takedown note</button>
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
      <label className="checkline"><input type="checkbox" checked={ok} onChange={(e) => setOk(e.target.checked)} /><span>Not for tenant, job, credit, or insurance screening.</span></label>
      <button type="button" className="btn btn-amber" disabled={!ok} onClick={() => {
        const header = "type,county,id,summary,date,note";
        const lines = CIVIL_ROWS.map((r) => [r.type, r.county, r.id, r.summary, r.date, r.note].map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","));
        const blob = new Blob([[header, ...lines].join("\n")], { type: "text/csv" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "neverfold-civil-distress-sample.csv";
        a.click();
        URL.revokeObjectURL(url);
        nfm.ping("Sample CSV downloaded");
      }}>Download sample CSV</button>
    </>
  );
}

function SponsorSheet() {
  const nfm = useNfm();
  return (
    <>
      <SheetHead title="County sponsor" />
      <form className="stack" onSubmit={(e) => { e.preventDefault(); const data = new FormData(e.currentTarget); void navigator.clipboard?.writeText(`Sponsor ${data.get("name")} / ${data.get("county")}`); nfm.ping("Inquiry copied"); }}>
        <label className="field-label">County<input name="county" defaultValue="Ector" /></label>
        <label className="field-label">Name<input name="name" required /></label>
        <button className="btn btn-amber" type="submit">Copy inquiry</button>
      </form>
    </>
  );
}

function BugSheet() {
  const nfm = useNfm();
  return (
    <>
      <SheetHead title="Bug report" />
      <form className="stack" onSubmit={(e) => {
        e.preventDefault();
        const note = String(new FormData(e.currentTarget).get("note") || "").trim();
        if (!note) return;
        const key = "nfm_bugs_v1";
        const prev = JSON.parse(localStorage.getItem(key) || "[]") as unknown[];
        prev.unshift({ note: note.slice(0, 500), at: new Date().toISOString() });
        localStorage.setItem(key, JSON.stringify(prev.slice(0, 30)));
        nfm.ping("Bug logged on this device");
        nfm.setDrawer(null);
      }}>
        <textarea name="note" required />
        <button className="btn btn-amber" type="submit">Log it</button>
      </form>
    </>
  );
}
