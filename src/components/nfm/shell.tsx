import { Link, useRouterState } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { UserButton } from "@/lib/auth/gates";
import { useCurrentUserState } from "@/lib/auth/use-current-user";
import { CIVIL_ROWS, MISSIONS } from "@/lib/nfm/catalog";
import { checkoutUrl } from "@/lib/nfm/checkout";
import { pad, splitRemain } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

const NAV = [
  { to: "/", label: "Fight" },
  { to: "/family", label: "Family" },
  { to: "/inside", label: "Inside" },
  { to: "/store", label: "Books" },
  { to: "/records", label: "Names" },
  { to: "/name", label: "Timeline" },
  { to: "/seized", label: "Seized" },
  { to: "/cost", label: "Cost" },
  { to: "/bodycam", label: "Bodycam" },
  { to: "/jaildays", label: "Jail Days" },
  { to: "/plea", label: "Plea" },
  { to: "/tools", label: "Tools" },
  { to: "/desks", label: "Desks" },
  { to: "/portal", label: "Portal" },
] as const;

export function Shell({ children }: { children: React.ReactNode }) {
  const nfm = useNfm();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const sheetRef = useRef<HTMLElement>(null);
  const { drawer, setDrawer } = nfm;
  const [now, setNow] = useState<number | null>(null);

  useEffect(() => {
    setNow(Date.now());
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!drawer) return;
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const sheet = sheetRef.current;
    sheet?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDrawer(null);
      }
      if (event.key !== "Tab" || !sheet) return;
      const targets = Array.from(
        sheet.querySelectorAll<HTMLElement>(
          'a[href],button:not(:disabled),input:not(:disabled),select:not(:disabled),textarea:not(:disabled),[tabindex="0"]',
        ),
      ).filter((el) => !el.hidden && el.getClientRects().length > 0);
      const first = targets[0],
        last = targets[targets.length - 1];
      if (!first) {
        event.preventDefault();
        sheet.focus();
        return;
      }
      if (
        event.shiftKey &&
        (document.activeElement === first || document.activeElement === sheet)
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last || document.activeElement === sheet)
      ) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      if (trigger?.isConnected) trigger.focus();
    };
  }, [drawer, setDrawer]);

  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const due = nfm.ready ? deadlineOf(nfm.fight) : null;
  const remain = now != null ? splitRemain(due, now) : null;
  const hot = remain != null && !remain.past && remain.days < 3;
  const tone = remain?.past ? "dead" : hot ? "hot" : "";

  return (
    <div className="shell">
      <header className="topbar">
        <Link to="/" className="brand">
          <b>NEVER FOLD</b>
          <span>UNREPRESENTED</span>
        </Link>
        <nav className="desk-nav" aria-label="Primary">
          {NAV.map((item) => (
            <Link key={item.to} to={item.to} className={path === item.to ? "active" : undefined}>
              {item.label}
            </Link>
          ))}
        </nav>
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
            disabled={!nfm.ready}
            onClick={() => nfm.setDrawer("pack")}
          >
            {nfm.pack.length ? `Cart (${nfm.pack.length})` : "Browse books"}
          </button>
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

      <div className="page">{children}</div>
      <footer className="site-footer">
        <div className="display" style={{ fontSize: 22, color: "var(--color-ink)" }}>
          NEVER FOLD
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

      <nav className="dock" aria-label="Mobile">
        {NAV.map((item) => (
          <Link key={item.to} to={item.to} className={path === item.to ? "active" : undefined}>
            <span className="display" style={{ fontSize: 16, letterSpacing: "0.08em" }}>
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      {nfm.drawer && (
        <>
          <button
            type="button"
            className="sheet-back"
            aria-label="Close"
            onClick={() => nfm.setDrawer(null)}
          />
          <aside
            ref={sheetRef}
            tabIndex={-1}
            className="sheet"
            role="dialog"
            aria-label={nfm.drawer === "pack" ? "Your book cart" : "Site panel"}
            aria-modal="true"
          >
            <DrawerBody />
          </aside>
        </>
      )}
      {nfm.toast && (
        <div className="toast" role="status">
          {nfm.toast}
        </div>
      )}
      <pre id="pia-print" style={{ display: "none" }} />
    </div>
  );
}

function AccountSlot() {
  const { user, isPending } = useCurrentUserState();
  if (isPending) return <span className="btn btn-sm" style={{ width: 88 }} aria-hidden />;
  if (user) return <UserButton />;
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
  const { subtotal } = nfm.packMath;
  const checkout = checkoutUrl(nfm.pack);
  return (
    <>
      <SheetHead title="Your book cart" />
      <p className="muted">
        Only available titles can be added. Payment and delivery are handled by Gumroad. Check the
        format, terms and final price there before paying.
      </p>
      {nfm.pack.length === 0 ? (
        <div className="stack">
          <p>Your cart is empty. Find a book for the questions you’re working through.</p>
          <Link className="btn btn-amber" to="/store" onClick={() => nfm.setDrawer(null)}>
            Browse available books →
          </Link>
        </div>
      ) : (
        <>
          <div className="stack">
            {nfm.pack.map((sku) => (
              <div key={sku.id} className="panel stack">
                <div className="mono muted">{sku.id}</div>
                <strong>{sku.title}</strong>
                <div className="between">
                  <span>${sku.price.toFixed(2)}</span>
                  <button
                    type="button"
                    className="btn btn-sm"
                    aria-label={`Remove ${sku.title}`}
                    onClick={() => nfm.removeSku(sku.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="stack" style={{ marginTop: 16 }}>
            <div className="between">
              <strong>Listed subtotal</strong>
              <strong>${subtotal.toFixed(2)}</strong>
            </div>
            <p className="muted">
              Taxes, currency conversion and any valid offer are confirmed by Gumroad. No automatic
              multi-book discount is applied here. Existing items in your Gumroad cart may also
              appear.
            </p>
            {checkout && (
              <a
                className="btn btn-amber"
                href={checkout}
                target="_blank"
                rel="noopener noreferrer"
              >
                Continue to Gumroad ({nfm.pack.length} {nfm.pack.length === 1 ? "book" : "books"}) ↗
              </a>
            )}
            <Link className="btn" to="/store" onClick={() => nfm.setDrawer(null)}>
              Keep browsing
            </Link>
          </div>
        </>
      )}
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
