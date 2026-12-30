import { ReadingNotes } from "@/components/nfm/reading-notes";
import { FACEBOOK_URL } from "@/lib/nfm/seo";
import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { CIVIL_ROWS, GUMROAD, MISSIONS, discountPct } from "@/lib/nfm/catalog";
import { pad, splitRemain } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

const NAV_GROUPS = [
  {
    label: "Start here",
    links: [
      { to: "/", label: "Start here" },
      { to: "/family", label: "Family" },
      { to: "/inside", label: "Inside" },
      { to: "/desks", label: "Desks" },
    ],
  },
  {
    label: "Records & tools",
    links: [
      { to: "/records", label: "Records" },
      { to: "/tools", label: "Tools" },
      { to: "/name", label: "Timeline" },
      { to: "/seized", label: "Seized" },
      { to: "/cost", label: "Cost" },
      { to: "/bodycam", label: "Bodycam" },
      { to: "/jaildays", label: "Jail Days" },
      { to: "/plea", label: "Plea" },
      { to: "/intel", label: "Courthouses" },
    ],
  },
  {
    label: "Books & casework",
    links: [
      { to: "/store", label: "Books" },
      { to: "/portal", label: "Portal" },
    ],
  },
] as const;

const PRIMARY_NAV = ["/", "/family", "/inside", "/records", "/tools", "/store"];
const NAV = NAV_GROUPS.flatMap((group) => [...group.links]);

export function Shell({ children }: { children: React.ReactNode }) {
  const nfm = useNfm();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const closeOutside = (event: PointerEvent) => {
      if (!headerRef.current?.contains(event.target as Node)) setMenuOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
    };
  }, [menuOpen]);

  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const due = nfm.ready ? deadlineOf(nfm.fight) : null;
  const remain = now != null ? splitRemain(due, now) : null;
  const hot = remain != null && !remain.past && remain.days < 3;
  const tone = remain?.past ? "dead" : hot ? "hot" : "";

  return (
    <div className="shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="topbar" ref={headerRef}>
        <div className="topbar-inner">
          <Link to="/" className="brand" onClick={() => setMenuOpen(false)}>
            <b>NEVER FOLD</b>
            <span>UNREPRESENTED</span>
          </Link>
          <div className="top-actions">
            <button
              type="button"
              className="btn btn-amber"
              onClick={() => {
                setMenuOpen(false);
                nfm.setDrawer("pack");
              }}
            >
              Pack {nfm.pack.length}
            </button>
            <button
              ref={menuButtonRef}
              type="button"
              className="btn"
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? "Close" : "Menu"}
              <span aria-hidden="true">{menuOpen ? "−" : "+"}</span>
            </button>
          </div>
          <nav className="desk-nav" aria-label="Primary">
            {NAV.filter((item) => PRIMARY_NAV.includes(item.to)).map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={path === item.to ? "active" : undefined}
                aria-current={path === item.to ? "page" : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {menuOpen && (
            <div className="site-menu" id="site-menu">
              <nav className="nav-groups" aria-label="All pages">
                {NAV_GROUPS.map((group) => (
                  <div key={group.label}>
                    <div className="eyebrow">{group.label}</div>
                    <div className="nav-group-links">
                      {group.links.map((item) => (
                        <Link
                          key={item.to}
                          to={item.to}
                          aria-current={path === item.to ? "page" : undefined}
                          onClick={() => setMenuOpen(false)}
                        >
                          {item.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
              </nav>
              <div className="menu-utilities">
                <button
                  type="button"
                  className="btn"
                  onClick={nfm.toggleTheme}
                  aria-label="Toggle theme"
                >
                  {nfm.theme === "dark" ? "Day theme" : "Night theme"}
                </button>
                <button
                  type="button"
                  className="btn"
                  onClick={() => {
                    setMenuOpen(false);
                    nfm.setDrawer("comms");
                  }}
                >
                  Comms
                </button>
                <AccountSlot onNavigate={() => setMenuOpen(false)} />
              </div>
            </div>
          )}
        </div>
      </header>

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

      <main className="page" id="main-content" tabIndex={-1}>
        {children}
        <ReadingNotes path={path} />
      </main>
      <footer className="site-footer">
        <div className="row">
          <a className="btn btn-amber" href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer">
            Follow Never Fold Media on Facebook ↗
          </a>
        </div>
        <div className="display" style={{ fontSize: 22, color: "var(--color-ink)" }}>
          NEVER FOLD
        </div>
        <div>
          Educational manuals and public records. Not legal advice. No attorney-client relationship.
          Not for tenant, job, credit, or insurance screening. Sex-offense names stay on the public
          roll. This site does not write a defense for them.
        </div>
        <div className="row">
          <Link to="/records">Public records</Link>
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

function AccountSlot({ onNavigate }: { onNavigate?: () => void }) {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <span className="btn btn-sm" style={{ width: 88 }} aria-hidden />;
  if (user) return <UserButton />;
  return (
    <Link to="/login" className="btn btn-sm" onClick={onNavigate}>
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
  const next =
    nfm.pack.length >= 5 ? "25% locked" : nfm.pack.length >= 3 ? "Add 2 more for 25%" : nfm.pack.length >= 2 ? "Add 1 more for 15%" : nfm.pack.length === 1 ? "Add 1 more for 10%" : "Two manuals start the discount";
  return (
    <>
      <SheetHead title="Litigation pack" />
      <p className="muted">
        Automatic stack: 10% at 2, 15% at 3, 25% at 5. Checkout opens Gumroad. This preview does
        not charge a card.
      </p>
      <div className="mono" style={{ marginBottom: 8 }}>
        {next} · now {Math.round(pct * 100)}%
      </div>
      <div className="bar-track" style={{ marginBottom: 12 }}>
        <div className="bar-amber" style={{ width: `${Math.min(100, (nfm.pack.length / 5) * 100)}%` }} />
      </div>
      <div className="stack">
        {nfm.pack.length === 0 && <p className="mono muted">Pack is empty. The free clocks still run.</p>}
        {nfm.pack.map((s) => (
          <div key={s.id} className="between panel">
            <div>
              <div className="mono" style={{ color: "var(--color-amber)", fontSize: 11 }}>
                {s.id}
              </div>
              <strong>{s.title}</strong>
            </div>
            <div className="row">
              <span className="mono">${s.price}</span>
              <button type="button" className="btn btn-sm" onClick={() => nfm.removeSku(s.id)}>
                ×
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="stack" style={{ marginTop: 12 }}>
        <div className="between mono">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="between mono">
          <span>Discount</span>
          <span>
            -${disc.toFixed(2)} ({Math.round(discountPct(nfm.pack.length) * 100)}%)
          </span>
        </div>
        <div className="between">
          <span className="display" style={{ fontSize: 28 }}>
            Due
          </span>
          <span className="display" style={{ fontSize: 28, color: "var(--color-amber)" }}>
            ${total.toFixed(2)}
          </span>
        </div>
        <a className="btn btn-amber" href={GUMROAD} target="_blank" rel="noreferrer">
          Checkout on Gumroad
        </a>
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
      <p className="muted">Local channel. Emails and phone numbers are scrubbed before they stick.</p>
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
      <SheetHead title="Correction notes" />
      <p className="muted">
        Use this to keep a correction, sealed-record or wrong-person note on this device.
        This form does not send a request or remove a record. Keep the original source link
        and any supporting order for a separate request to the publisher or record custodian.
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
          setStatus(`Saved ${caseNo} in this browser only. Nothing was sent or removed.`);
          e.currentTarget.reset();
        }}
      >
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden style={{ position: "absolute", left: -9999 }} />
        <label className="field-label">Case / record
          <input name="case" required placeholder="Cause number" />
        </label>
        <label className="field-label">County
          <input name="county" placeholder="Ector" />
        </label>
        <label className="field-label">Reason
          <select name="reason" defaultValue="expunction">
            <option value="expunction">Expunction</option>
            <option value="sealed">Sealed / nondisclosure</option>
            <option value="correction">Factual correction</option>
            <option value="wrong-person">Wrong person</option>
          </select>
        </label>
        <button className="btn btn-crimson" type="submit">
          Save a local correction note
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
        $250–$500/mo pinned slots for bondsmen, PIs, process servers, and defense counsel. No sponsor
        slot sits on a sex-offense row. The name still prints.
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
        <label className="field-label">County
          <select name="county" defaultValue="Ector">
            <option>Ector</option>
            <option>Midland</option>
          </select>
        </label>
        <label className="field-label">Trade
          <select name="biz" defaultValue="Bail">
            <option>Bail</option>
            <option>Private investigator</option>
            <option>Process server</option>
            <option>Defense counsel</option>
          </select>
        </label>
        <label className="field-label">Name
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
        <label className="field-label">What broke
          <textarea name="note" required placeholder="Screen, button, wrong date..." />
        </label>
        <button className="btn btn-amber" type="submit">
          Log it
        </button>
      </form>
    </>
  );
}
