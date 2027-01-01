import { Link, createFileRoute } from "@tanstack/react-router";

const DESKS: Array<{
  tag: string;
  title: string;
  body: string;
  points: Array<string>;
  cta: string;
  to: "/tools" | "/store" | "/records";
  href?: string;
}> = [
  { tag: "01 · Criminal", title: "Criminal Desk", body: "Charges, court dates, and the paper that decides them. Build the file before you build the argument.", points: ["Charging instrument and docket first", "Discovery, motions, and deadlines in order", "Every claim tied to a page in the record"], cta: "Open the tools", to: "/tools" },
  { tag: "02 · Parole", title: "Parole Desk", body: "Vote codes, set-offs, and the packet. Know the code the panel can actually cast before you write a memoir.", points: ["Two identical votes, not two different yes votes", "FI, NR, SA, RMS, and DMS from the Board sheet", "Packet stays in the browser until you print it"], cta: "Open the parole desk", to: "/tools", href: "/parole.html" },
  { tag: "03 · Civil", title: "Civil Desk", body: "Pleadings, service, and deadlines. A civil case is won on procedure and paper long before it is won on argument.", points: ["Complaint, answer, and service tracked", "Deadline calendar with proof of mailing", "Exhibits numbered and cross-referenced"], cta: "Get the workbooks", to: "/store" },
  { tag: "04 · War Room", title: "War Room", body: "When more than one front is moving at once, one chronology and one decision log keep the whole fight coherent.", points: ["One master chronology across every front", "Decision log: who decided, when, and why", "Next action, owner, and date — always named"], cta: "Open the tools", to: "/tools" },
  { tag: "05 · Institutional", title: "Institutional Desk", body: "Grievances, classification, and the inside paper trail. If it is not written down, it did not happen.", points: ["Grievance steps filed and receipts kept", "Classification and medical requests logged", "Names, dates, and badge numbers recorded"], cta: "Start with Records", to: "/records" },
  { tag: "06 · Money", title: "Money Desk", body: "Fines, fees, restitution, and support. Every dollar in and out gets a line, a date, and a receipt.", points: ["Court debt and restitution ledger", "Commissary and support tracked monthly", "Payment proof filed against each balance"], cta: "Browse the store", to: "/store" },
  { tag: "07 · Spine", title: "The Spine", body: "The record spine that holds every desk together: one index, one chronology, one place the truth lives.", points: ["Master index of every document held", "Source, date, and custodian for each item", "Nothing cited that cannot be produced"], cta: "Start with Records", to: "/records" },
];

const GUARDRAILS = [
  { tag: "Quarantine", title: "Quarantine the unverified", body: "Rumors, screenshots without a source, and second-hand claims sit in quarantine until a document proves them. They never enter a filing, a letter, or a public post as fact." },
  { tag: "Guardrail", title: "No filing from memory", body: "Dates, names, and quotes come from the record in front of you — not from recollection. If the page cannot be produced, the claim does not get made." },
  { tag: "Guardrail", title: "Redact before you share", body: "Account numbers, addresses, medical detail, and anything that endangers a person gets redacted before a document leaves the desk. Share the proof, not the exposure." },
];

export const Route = createFileRoute("/desks")({
  head: () => ({
    meta: [
      { title: "Desks — Never Fold" },
      { name: "description", content: "Seven Never Fold desks — criminal, parole, civil, war room, institutional, money, and the record spine. Start with the record." },
    ],
  }),
  component: DesksPage,
});

function DesksPage() {
  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Never Fold Desks · Seven desks, one record</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 72px)", margin: 0 }}>START WITH THE RECORD.</h1>
        <p className="lead">Every fight runs through a desk, and every desk runs on paper. Pick the desk that matches the front you are on, build the file first, and let the record carry the argument.</p>
        <div className="row">
          <Link className="btn btn-amber" to="/tools">Start in Tools</Link>
          <Link className="btn" to="/store">Browse the Store</Link>
        </div>
        <p className="warn-rule">Guardrail: nothing leaves a desk until it can be tied to a page in the record. Unverified material stays in quarantine.</p>
      </div>
      <div>
        <p className="eyebrow">The desks</p>
        <h2 className="display" style={{ fontSize: 32 }}>Seven desks. One spine.</h2>
        <p className="muted">Criminal, parole, civil, war room, institutional, and money — all bolted to the same record spine, so a fact proven at one desk holds at every desk.</p>
        <div className="sku-grid">
          {DESKS.map((desk) => (
            <article key={desk.title} className="panel" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="between"><span className="badge badge-amber">{desk.tag}</span></div>
              <strong>{desk.title}</strong>
              <div className="muted">{desk.body}</div>
              <ul className="ticks">{desk.points.map((point) => <li key={point}>{point}</li>)}</ul>
              <div className="row" style={{ marginTop: "auto" }}>
                {desk.href ? (
                  <a className="btn btn-amber btn-sm" href={desk.href}>{desk.cta}</a>
                ) : (
                  <Link className="btn btn-amber btn-sm" to={desk.to}>{desk.cta}</Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
      <div>
        <p className="eyebrow">Guardrails</p>
        <h2 className="display" style={{ fontSize: 32 }}>Quarantine first. Publish last.</h2>
        <p className="muted">The desks move fast because the rules are fixed. These guardrails keep a strong record from being poisoned by a weak claim.</p>
        <div className="sku-grid">
          {GUARDRAILS.map((rule) => (
            <article key={rule.title} className="panel" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
              <div className="between"><span className="badge badge-amber">{rule.tag}</span></div>
              <strong>{rule.title}</strong>
              <div className="muted">{rule.body}</div>
            </article>
          ))}
        </div>
        <p className="warn-rule">The desks organize records and preparation. They are not a law firm and this page is not legal advice — a licensed attorney decides legal strategy.</p>
      </div>
      <div>
        <p className="eyebrow">Next step</p>
        <h2 className="display" style={{ fontSize: 32 }}>Pick a desk. Open the file.</h2>
        <p className="muted">Run the free tools first, then take the workbooks from the store when the desk needs deeper paper.</p>
        <div className="row">
          <Link className="btn btn-amber" to="/tools">Open Tools</Link>
          <a className="btn" href="/parole.html">Open Parole Desk</a>
          <Link className="btn" to="/records">Start with Records</Link>
        </div>
      </div>
    </div>
  );
}
