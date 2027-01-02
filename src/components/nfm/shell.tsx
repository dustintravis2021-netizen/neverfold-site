import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { UserButton } from "@/lib/auth/gates";
import { authEnabled } from "@/lib/auth/client";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { CIVIL_ROWS, MISSIONS, discountPct } from "@/lib/nfm/catalog";
import { pad, splitRemain } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

const NAV = [
  { to: "/", label: "Fight" },
  { to: "/family", label: "Family" },
  { to: "/inside", label: "Inside" },
  { to: "/store", label: "Books" },
  { to: "/records", label: "Names" },
  { to: "/tools", label: "Tools" },
  { to: "/portal", label: "Portal" },
] as const;

const DOCK = [
  { to: "/", label: "Fight" },
  { to: "/store", label: "Books" },
  { to: "/tools", label: "Tools" },
  { to: "/portal", label: "Portal" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const nfm = useNfm();
  const path = useRouterState({ select: (s) => s.location.pathname });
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
          <button type="button" className="btn btn-sm" onClick={nfm.toggleTheme}>{nfm.theme === "dark" ? "Day" : "Night"}</button>
          <button type="button" className="btn btn-sm" onClick={() => nfm.setDrawer("comms")}>Comms</button>
          <AccountSlot />
          <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.setDrawer("pack")}>Pack {nfm.pack.length}</button>
        </div>
        <nav className="desk-nav" aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className={path === item.to ? "active" : undefined}>{item.label}</Link>
          ))}
        </nav>
      </header>
      {mission && remain && (
        <Link to="/" className={`clock-strip ${tone} ${hot ? "pulse" : ""}`}>
          <div><div className="t-lbl">{remain.past ? "Clock expired" : mission.clock}</div></div>
          <div className="clock-nums">{remain.past ? "+" : ""}{pad(remain.days)}:{pad(remain.hours)}:{pad(remain.mins)}:{pad(remain.secs)}</div>
        </Link>
      )}
      <div className="page">{children}</div>
      <footer className="site-footer">
        <div className="display" style={{ fontSize: 22 }}>NEVER FOLD</div>
        <div>Educational manuals and public records. Not legal advice. Not a law firm.</div>
      </footer>
      <nav className="dock" aria-label="Mobile">
        {DOCK.map((item) => (
          <Link key={item.to} to={item.to} className={path === item.to ? "active" : undefined}>{item.label}</Link>
        ))}
        <button type="button" className={nfm.drawer === "pack" ? "active" : undefined} onClick={() => nfm.setDrawer("pack")}>Pack</button>
      </nav>
      {nfm.drawer && (
        <>
          <button type="button" className="sheet-back" aria-label="Close" onClick={() => nfm.setDrawer(null)} />
          <aside className="sheet" role="dialog" aria-modal="true"><DrawerBody /></aside>
        </>
      )}
      {nfm.toast && <div className="toast">{nfm.toast}</div>}
      <pre id="pia-print" style={{ display: "none" }} />
    </div>
  );
}

function AccountSlot() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <Link to="/login" className="btn btn-sm">Account</Link>;
  if (authEnabled && user) return <UserButton />;
  return <Link to="/login" className="btn btn-sm">Account</Link>;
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
  const { subtotal, pct, disc, total } = nfm.packMath;
  const live = nfm.pack.filter((s) => s.live && s.url);
  const held = nfm.pack.filter((s) => !(s.live && s.url));
  return (
    <>
      <SheetHead title="Litigation pack" />
      <p className="muted">Gumroad charges list price on each live title. The percent below is not a coupon.</p>
      <div className="mono" style={{ marginBottom: 8 }}>Site math {Math.round(pct * 100)}% · not sent to Gumroad</div>
      <div className="stack">
        {nfm.pack.length === 0 && <p className="mono muted">Pack is empty.</p>}
        {nfm.pack.map((s) => (
          <div key={s.id} className="between panel">
            <div><div className="mono" style={{ color: "var(--color-amber)", fontSize: 11 }}>{s.id}</div><strong>{s.title}</strong></div>
            <button type="button" className="btn btn-sm" onClick={() => nfm.removeSku(s.id)}>×</button>
          </div>
        ))}
      </div>
      <div className="stack" style={{ marginTop: 12 }}>
        <div className="between mono"><span>List</span><span>${subtotal.toFixed(2)}</span></div>
        <div className="between mono"><span>Site discount, not charged</span><span>-${disc.toFixed(2)}</span></div>
        <div className="between"><span className="display" style={{ fontSize: 28 }}>If Gumroad matched</span><span className="display" style={{ fontSize: 28, color: "var(--color-amber)" }}>${total.toFixed(2)}</span></div>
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
        <textarea value={text} onChange={(e) => setText(e.target.value)} />
        <button className="btn btn-amber" type="submit">Post scrubbed</button>
      </form>
      <div className="stack" style={{ marginTop: 10 }}>{nfm.comms.map((c) => <div key={c.id} className="panel"><div className="t-lbl">{c.at}</div><div>{c.body}</div></div>)}</div>
    </>
  );
}

function TakedownSheet() {
  const nfm = useNfm();
  return (<><SheetHead title="Takedown desk" /><p className="muted">Use the footer correction flow on the next pass. {nfm.ready ? "" : ""}</p></>);
}
function CsvSheet() {
  const nfm = useNfm();
  return (<><SheetHead title="Data Pro gate" /><p className="muted">{CIVIL_ROWS.length} sample rows. Export stays behind the old gate until it is rebuilt.</p><button type="button" className="btn" onClick={() => nfm.setDrawer(null)}>Close</button></>);
}
function SponsorSheet() {
  return (<><SheetHead title="County sponsor" /><p className="muted">Inquiry copy is offline in this pass.</p></>);
}
function BugSheet() {
  const nfm = useNfm();
  return (<><SheetHead title="Bug report" /><form className="stack" onSubmit={(e) => { e.preventDefault(); nfm.ping("Bug logged on this device"); nfm.setDrawer(null); }}><textarea name="note" required /><button className="btn btn-amber" type="submit">Log it</button></form></>);
}
