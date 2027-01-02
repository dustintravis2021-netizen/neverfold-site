import { SourceLink } from "@/components/nfm/source-link";
import {
  AG_FORFEITURE_REPORT,
  CHAPTER_59,
  CITY_ACFR,
  CITY_DRUG_FUND,
  COMMISSIONERS_ITEM,
  COMPTROLLER_NOTE,
  CONTRABAND_2025,
  COUNTY_FUNDS,
  DOJ_FY2026,
  DOJ_SHARING,
  SEIZURE_NEWS,
} from "@/lib/nfm/seizure-data";

export function SeizureFunds() {
  return (
    <section className="stack" aria-labelledby="seizure-funds">
      <h2 id="seizure-funds" className="display" style={{ fontSize: 32, margin: 0 }}>
        Forfeiture funds and seizures
      </h2>
      <p>
        The filings above are civil actions. The figures below are fund totals, news reports, and
        traffic-stop contraband counts. They are not a substitute for those civil filings.
      </p>

      <article className="panel">
        <div className="eyebrow">DOJ equitable sharing · Ector County Sheriff’s Office</div>
        {DOJ_SHARING.map((row) => (
          <p key={row.year}>
            {row.year}: {row.agency}, cash {row.cash}, sales proceeds {row.sales}, total {row.total}.{" "}
            {row.note}{" "}
            <SourceLink href={row.source}>Texas workbook</SourceLink>
            {" · "}
            <SourceLink href={row.index}>DOJ index</SourceLink>
          </p>
        ))}
        <p className="muted" style={{ marginBottom: 0 }}>
          The FY2026 DOJ page was not published as of the January 1, 2027 check.{" "}
          <SourceLink href={DOJ_FY2026}>FY2026 page</SourceLink>
        </p>
      </article>

      <article className="panel">
        <div className="eyebrow">City of Odessa · Drug Forfeiture Fund</div>
        <p>{CITY_DRUG_FUND.page}.</p>
        {CITY_DRUG_FUND.rows.map(([label, value]) => (
          <p key={label}>
            {label}: {value}
          </p>
        ))}
        <p className="muted">
          Source: <SourceLink href={CITY_DRUG_FUND.source}>Adopted budget book</SourceLink>
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>
          The city ACFR for the year ending September 30, 2025 notes that federal and state forfeiture
          funds spent for police training, supplies, and materials are in the Other Special Revenue
          Fund. Its “Fines and forfeitures” lines mix court fines with forfeitures.{" "}
          <SourceLink href={CITY_ACFR}>City ACFR</SourceLink>
        </p>
      </article>

      <article className="panel">
        <div className="eyebrow">Ector County · {COUNTY_FUNDS.year}</div>
        {COUNTY_FUNDS.rows.map((row) => (
          <p key={row.fund}>
            <strong>{row.fund}.</strong> {row.detail}
          </p>
        ))}
        <p className="muted" style={{ marginBottom: 0 }}>
          Source: <SourceLink href={COUNTY_FUNDS.source}>County ACFR</SourceLink>
        </p>
      </article>

      <article className="panel">
        <div className="eyebrow">Commissioners Court · January 7, 2027</div>
        <p>{COMMISSIONERS_ITEM.detail}</p>
        <p className="muted" style={{ marginBottom: 0 }}>
          Source: <SourceLink href={COMMISSIONERS_ITEM.source}>Agenda</SourceLink>
        </p>
      </article>

      <article className="panel">
        <div className="eyebrow">Texas AG · statewide only</div>
        <p>{AG_FORFEITURE_REPORT.detail}</p>
        <p className="muted">
          <SourceLink href={AG_FORFEITURE_REPORT.source}>2025 report</SourceLink>
          {" · "}
          <SourceLink href={AG_FORFEITURE_REPORT.earlier}>Earlier reports</SourceLink>
        </p>
        <p>{CHAPTER_59.detail}</p>
        <p className="muted" style={{ marginBottom: 0 }}>
          <SourceLink href={CHAPTER_59.forms}>AG forms and reports</SourceLink>
          {" · "}
          <SourceLink href={CHAPTER_59.portal}>Reporting system login</SourceLink>
        </p>
      </article>

      <article className="panel">
        <div className="eyebrow">Seizure news</div>
        {SEIZURE_NEWS.map((item) => (
          <div key={item.source}>
            <p>
              <strong>
                {item.when}. {item.title}.
              </strong>{" "}
              {item.detail} <span className="muted">{item.scope}.</span>
            </p>
            <p className="muted">
              Source: <SourceLink href={item.source}>Odessa American</SourceLink>
            </p>
          </div>
        ))}
      </article>

      <article className="panel">
        <div className="eyebrow">TCOLE · 2025 traffic-stop contraband</div>
        <p>{CONTRABAND_2025.note}</p>
        {CONTRABAND_2025.rows.map((row) => (
          <p key={row.agency}>
            {row.agency}: drugs {row.drugs}, currency {row.currency}, weapons {row.weapons}.
          </p>
        ))}
        <p className="muted" style={{ marginBottom: 0 }}>
          Source: <SourceLink href={CONTRABAND_2025.source}>2025 workbook</SourceLink>
          {" · "}
          <SourceLink href={CONTRABAND_2025.index}>TCOLE reports</SourceLink>
        </p>
      </article>

      <article className="panel">
        <div className="eyebrow">Related policy</div>
        <p>{COMPTROLLER_NOTE.detail}</p>
        <p className="muted" style={{ marginBottom: 0 }}>
          Source: <SourceLink href={COMPTROLLER_NOTE.source}>Texas Comptroller</SourceLink>
        </p>
      </article>
    </section>
  );
}
