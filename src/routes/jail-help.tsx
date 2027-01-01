import { Link, createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/jail-help")({
  head: () => ({ meta: [{ title: "Ector County Jail Help | Never Fold" }] }),
  component: JailHelp,
});
const DETENTION = "https://www.ectorcountytx.gov/230/Detention-Bureau";
const SHERIFF = "https://www.ectorcountytx.gov/220/Sheriff";
const CHANGE = "https://www.ectorcountytx.gov/AgendaCenter/ViewFile/Minutes/_09292026-130";
const resources = [
  {
    id: "locate",
    group: "First steps",
    title: "Find someone / confirm booking & bond",
    text: "Call the detention center with the person’s full booked name and, if known, date of birth or SO number. Ask about booking status, custody location, bond information and release instructions. Do not post personal identifiers here. A newly arrested person may still be processing.",
    phone: "432-335-3060",
    source: SHERIFF,
    label: "Official Sheriff contacts",
    extra: "https://www.ectorcountytx.gov/238/ID-Records-Division",
    extraLabel: "ID & Records: booking, release and bond records",
  },
  {
    id: "visit",
    group: "Stay connected",
    title: "Visit someone",
    text: "The county FAQ lists Tuesday and Thursday visits: 8:30–10 a.m., 2–3:30 p.m. and 5–6:30 p.m.; registration closes 15 minutes before each session ends. It describes 20-minute visits, two per week, with a visiting week beginning Tuesday. The same page inconsistently says ‘twice daily’ while listing three sessions: call before traveling. Booking must be complete for ordinary visits.",
    phone: "432-335-3060",
    source: DETENTION,
    label: "Visitation rules & English/Spanish permits",
    detail:
      "Bring valid government-issued photo ID. The FAQ describes limits for adults and children, and a permit submitted at reception. Confirm eligibility, child supervision, dress rules and current schedule directly; do not rely on this summary for admission.",
  },
  {
    id: "mail",
    group: "Stay connected",
    title: "Mail, photos, books & legal papers",
    text: "Ordinary mail, legal mail, books and money orders have different procedures. The FAQ lists an out-of-state scanning address for ordinary mail and separate local instructions for other items; those directions may predate the 2026 provider agreement. Call for the exact current address, recipient format, SO number requirements and allowed items before sending. Do not send irreplaceable originals without checking.",
    phone: "432-335-3060",
    source: DETENTION,
    label: "Official mail & book policies",
    detail:
      "The published book policy allows approved paperbacks shipped directly from a warehouse/internet order, not a family drop-off. It describes separate ministry handling for religious materials. Ask the facility before ordering. Attorneys should confirm the current privileged-mail procedure rather than use ordinary-mail instructions.",
  },
  {
    id: "money",
    group: "Stay connected",
    title: "Phone calls, commissary & deposits",
    text: "Confirm the currently authorized vendor, facility name, inmate identifier, fees and refund rules with the jail before opening an account or paying. County minutes approve a Prodigy Solutions communications/commissary/mail agreement on September 29, 2026, but that approval alone does not prove when a new system went live. Old FAQ vendor names and prices are not treated here as current payment instructions.",
    phone: "432-335-3060",
    source: CHANGE,
    label: "County minutes · provider agreement",
    extra: DETENTION,
    extraLabel: "Jail FAQ · confirm current instructions",
    detail:
      "The FAQ describes lobby-kiosk deposits and mailed money orders, but confirm current methods, cutoff times and limits first. Do not mail cash or buy a third-party package just because a search advertisement says it serves this jail.",
  },
  {
    id: "lawyer",
    group: "Legal & court",
    title: "Ask for appointed criminal counsel",
    text: "If you cannot afford a criminal lawyer, ask the magistrate or jail staff how to request appointed counsel and obtain the application/affidavit of indigence. Ask for assistance completing it and how to confirm delivery to the appointing court. Keep the date of the request and follow up with the court. Eligibility and appointment are decided by the court; this website cannot appoint a lawyer.",
    source: "https://www.tidc.texas.gov/media/yhvhwpb0/ector-2024-response.pdf",
    label: "County’s December 2024 counsel-request procedures",
    extra: "https://www.tidc.texas.gov/media/s0vf5tgd/ector_2024_policy_monitoring_report.pdf",
    extraLabel: "TIDC August 2024 report · historical context",
    detail:
      "These are historical process documents, not a finding about current compliance or a guarantee of appointment timing. Use the official court contact to follow up. Civil legal-aid services listed below are not a substitute for criminal defense counsel.",
  },
  {
    id: "court",
    group: "Legal & court",
    title: "Court dates, records & bond questions",
    text: "Use the county’s official case-index information to locate the court and cause number. A name match alone does not establish identity. Ask the clerk or lawyer about the next setting and any holds. Free index access and document-image access are different; the county describes approved enhanced access for images. Never assume a calculator means automatic release.",
    source: "https://www.ectorcountytx.gov/246/Information-Public-Portal-to-Court-Recor",
    label: "Official case-index access information",
    detail:
      "Our Jail Days Counter and bond tools are educational aids for questions to counsel. They do not account for every hold, exception or case-specific order. Do not miss a court setting based on a third-party page.",
  },
  {
    id: "health",
    group: "Safety & health",
    title: "Medical needs, medication & urgent safety",
    text: "For someone in custody, notify detention staff immediately about an urgent medical problem, withdrawal, suicide risk, assault or threats. Family can call the detention center and ask for the shift supervisor or medical staff, giving the name/SO number, specific concern and when it began. Ask how to send a medication list or prescriber details. Do not bring or mail medication without facility instructions. This is a suggested contact checklist, not a verified jail clinical protocol.",
    phone: "432-335-3060",
    source: SHERIFF,
    label: "Official detention contact",
    detail:
      "For emergencies outside custody call 911. A website form is not monitored for emergencies. Do not wait on a complaint response for immediate danger; alert facility staff and the person’s lawyer. Do not enter medical records into this public site.",
  },
  {
    id: "complaint",
    group: "Safety & health",
    title: "Jail-condition concerns & complaints",
    text: "For non-emergency concerns, ask about the facility’s grievance process and keep copies, dates and responses. Texas Commission on Jail Standards provides a county-jail complaint/inquiry form. A complaint is not an emergency response, a criminal appeal or a substitute for legal advice; ask counsel about any filing deadlines.",
    phone: "512-463-5505",
    source: "https://www.tcjs.state.tx.us/jail-complaints-inquiries/",
    label: "TCJS county-jail complaint form",
    detail:
      "Write down what happened, when, who was notified and any response. Share sensitive details only through the appropriate official or attorney channel. The hub does not collect or submit complaints for you.",
  },
  {
    id: "property",
    group: "First steps",
    title: "Property, clothing & release pickup",
    text: "The jail FAQ describes inmate-approved property releases, administration approval for some specific items, restrictions on clothing, and a property-release form. Call before bringing court clothing or attempting pickup. Ask what ID, signatures and authorization are required. Release time and transportation arrangements must be confirmed directly.",
    phone: "432-335-3060",
    source: DETENTION,
    label: "Official property-release & clothing FAQ",
  },
  {
    id: "civil",
    group: "After release & family",
    title: "Civil legal aid for the person or family",
    text: "Legal Aid of NorthWest Texas’s Odessa office serves Ector County and lists general civil intake, including family, housing, public-benefits and record-clearing matters. Call to ask about eligibility and availability; assistance is not guaranteed. This civil resource is not listed here as an appointed criminal-defense service.",
    phone: "432-332-1207",
    source: "https://legalaidtx.org/locations/odessa/",
    label: "Legal Aid · Odessa office",
    detail:
      "The provider lists 620 North Grant Ave., Suite 410, Odessa, TX 79761, and telephone intake Monday–Friday, 8 a.m.–5 p.m. Confirm current intake and appointments; do not rely on old clinic dates.",
  },
  {
    id: "crisis",
    group: "After release & family",
    title: "Mental-health crisis support",
    text: "PermiaCare lists a 24/7 crisis-intervention and suicide-prevention hotline: 1-844-420-3964. Call for community crisis assessment/referral guidance. Access and eligibility depend on the situation. This is not a direct line to jail medical staff, and a community hotline cannot promise access to a person in custody.",
    phone: "1-844-420-3964",
    source: "https://www.permiacare.org/crisis-emergency-services/",
    label: "PermiaCare · crisis services",
    detail:
      "Inside the jail, alert facility staff immediately. For an immediate emergency outside custody, call 911. PermiaCare says urgent medical needs should be addressed before crisis assessment.",
  },
  {
    id: "reentry",
    group: "After release & family",
    title: "Food, housing, benefits & reentry referrals",
    text: "Call 2-1-1 Texas or 877-541-7905 and ask for resources serving the person’s ZIP code. Search food pantries, housing/shelter, transportation, benefits, employment and reentry support. The directory includes ex-offender/inmate-support categories; individual providers decide eligibility, availability and fees.",
    phone: "877-541-7905",
    source: "https://www.211texas.org/",
    label: "2-1-1 Texas · find local help",
    detail:
      "Plan the first night after release: safe destination, ride, prescriptions/medical follow-up and required reporting appointments. These are planning prompts—not confirmation that a shelter bed, ride or benefit is available.",
  },
];

function JailHelp() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");
  const groups = ["All", ...new Set(resources.map((r) => r.group))];
  const shown = resources.filter(
    (r) =>
      (category === "All" || r.group === category) &&
      `${r.title} ${r.text} ${r.group}`.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div className="stack jail-resource-hub">
      <header className="tools-heading">
        <div className="eyebrow">ECTOR COUNTY, TEXAS / PEOPLE IN CUSTODY & FAMILIES</div>
        <h1>
          One place to start.
          <br />
          Help for the next step.
        </h1>
        <p>
          Jail contacts, visits, communication, legal help and getting home. Free to use. No account
          or purchase required.
        </p>
      </header>
      <section className="jail-urgent" aria-labelledby="urgent-heading">
        <h2 id="urgent-heading">Need help right now?</h2>
        <p>
          <strong>In custody:</strong> alert detention staff immediately for medical distress,
          suicide risk, assault or threats. Family: call the detention center and ask for a
          supervisor/medical staff. <strong>Emergency outside custody:</strong> call 911. This
          website does not monitor emergencies.
        </p>
        <div className="row">
          <a className="btn btn-amber" href="tel:4323353060">
            Jail · 432-335-3060
          </a>
          <a className="btn" href="tel:911">
            Emergency · 911
          </a>
        </div>
      </section>
      <section className="panel">
        <h2>Before you travel, mail or pay</h2>
        <p>
          The county FAQ contains older vendor references and inconsistent visit wording. September
          29, 2026 minutes approve a new communications, commissary and mail agreement. We could not
          confirm the operational changeover.{" "}
          <strong>Call the jail for current vendors, addresses, fees and visit rules.</strong>
        </p>
        <div className="row">
          <a href={DETENTION} target="_blank" rel="noreferrer">
            County jail FAQ →
          </a>
          <a href={CHANGE} target="_blank" rel="noreferrer">
            2026 provider agreement →
          </a>
        </div>
        <p className="muted">
          Facility street location: 2500 S U.S. Highway 385, Odessa. Do not use the street address
          as ordinary-mail instructions. Source check: January 1, 2027. Not affiliated with the
          jail.
        </p>
      </section>
      <div className="jail-quick" onClick={() => { setQuery(""); setCategory("All"); }}>
        <a href="#locate">Find someone →</a>
        <a href="#visit">Visit →</a>
        <a href="#lawyer">Ask for a lawyer →</a>
        <a href="#health">Medical or safety concern →</a>
      </div>
      <label className="tools-search">
        Search resources
        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setCategory("All");
          }}
          placeholder="Mail, medication, bond, food…"
        />
      </label>
      <nav className="row" aria-label="Resource topics">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            className={category === g ? "btn btn-amber btn-sm" : "btn btn-sm"}
            aria-pressed={category === g}
            onClick={() => {
              setCategory(g);
              setQuery("");
            }}
          >
            {g}
          </button>
        ))}
        <button
          type="button"
          className="btn btn-sm"
          onClick={() => {
            setCategory("All");
            setQuery("");
            window.setTimeout(() => window.print(), 0);
          }}
        >
          Print all resources
        </button>
      </nav>
      <p role="status" className="muted">
        {shown.length} resources · phone numbers may require an outside caller; jail phone access
        varies.
      </p>
      <div className="jail-resource-grid">
        {shown.map((r) => (
          <article className="panel jail-resource" id={r.id} key={r.id}>
            <div className="eyebrow">{r.group}</div>
            <h2>{r.title}</h2>
            <p>{r.text}</p>
            <div className="row">
              {r.phone && (
                <a className="btn btn-sm" href={`tel:${r.phone}`}>
                  Call {r.phone}
                </a>
              )}
              <a href={r.source} target="_blank" rel="noreferrer">
                {r.label} →
              </a>
            </div>
            {r.extra && (
              <p>
                <a href={r.extra} target="_blank" rel="noreferrer">
                  {r.extraLabel} →
                </a>
              </p>
            )}
            {r.detail && (
              <details>
                <summary>What to know before you act</summary>
                <p>{r.detail}</p>
              </details>
            )}
          </article>
        ))}
      </div>
      {!shown.length && (
        <button
          type="button"
          className="btn"
          onClick={() => {
            setQuery("");
            setCategory("All");
          }}
        >
          No matches—show all resources
        </button>
      )}
      <section className="panel">
        <h2>Keep a simple call checklist</h2>
        <p>
          Have the booked name and SO number if known. Ask who you spoke with, what action is
          needed, where to send it and when to follow up. Keep this privately—do not put medical,
          identity or case details into this website.
        </p>
        <div className="row">
          <Link to="/judges">Court contacts →</Link>
          <Link to="/jaildays">Jail Days Counter →</Link>
          <Link to="/tools" search={{ tool: "bond-cost" }}>
            Bond cost tool →
          </Link>
          <Link to="/tools" search={{ tool: "setoff" }}>
            Parole / FI decoder →
          </Link>
        </div>
        <p className="muted">
          Educational tools do not determine release, eligibility or deadlines in a specific case.
          This is a starting directory, not every available service or legal advice. No provider is
          guaranteed, paid placement is not used here, and official instructions can change.
        </p>
      </section>
    </div>
  );
}
