import { createFileRoute } from "@tanstack/react-router";
import { SourceLink } from "@/components/nfm/source-link";
import {
  DRONE_PROGRAM_NOTES,
  DRONE_REPORT_LAW,
  DRONE_TIMELINE,
  FLOCK_PORTAL,
  PIA_TEMPLATE,
  RECORDS_CONTACTS,
} from "@/lib/nfm/drone-data";

export const Route = createFileRoute("/drones")({
  head: () => ({ meta: [{ title: "Drone Logs | Never Fold" }] }),
  component: DronesPage,
});

function DronesPage() {
  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Odessa · Ector County · public records</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Drone logs
        </h1>
        <p>
          No public drone flight log or transparency portal was found for Odessa PD, the Ector County
          Sheriff’s Office, ECISD PD, UTPB PD, or DPS in the Midland/Odessa area. What is published is
          evidence that the programs exist, plus purchasing records. Flight-level logs would have to
          come from a Public Information Act request, or from the report required by state law if an
          agency posts one.
        </p>
      </div>

      <section className="stack" aria-labelledby="drone-timeline">
        <h2 id="drone-timeline" className="display" style={{ fontSize: 32, margin: 0 }}>
          Program timeline
        </h2>
        {DRONE_TIMELINE.map((item) => (
          <article key={`${item.when}-${item.title}`} className="panel">
            <div className="eyebrow">{item.when}</div>
            <h3 className="display" style={{ fontSize: 26, margin: "4px 0" }}>
              {item.title}
            </h3>
            <p>{item.detail}</p>
            <p className="muted" style={{ marginBottom: 0 }}>
              Source: <SourceLink href={item.source}>{item.sourceLabel}</SourceLink>
            </p>
          </article>
        ))}
        {DRONE_PROGRAM_NOTES.map((item) => (
          <article key={item.title} className="panel">
            <div className="eyebrow">{item.when}</div>
            <h3 className="display" style={{ fontSize: 26, margin: "4px 0" }}>
              {item.title}
            </h3>
            <p>{item.detail}</p>
            <p className="muted" style={{ marginBottom: 0 }}>
              Source: <SourceLink href={item.source}>{item.sourceLabel}</SourceLink>
            </p>
          </article>
        ))}
      </section>

      <section className="panel" aria-labelledby="drone-report">
        <div className="eyebrow">Texas Government Code §423.008</div>
        <h2 id="drone-report" className="display" style={{ fontSize: 32, margin: "4px 0" }}>
          Sheriff’s drone report
        </h2>
        <p>
          Between January 1 and January 15 of each odd-numbered year, a county or municipal law
          enforcement agency in a county or city over 150,000 people that flew drones in the preceding
          24 months must post a report. The report covers uses, investigations aided, other operations,
          information collected on people or places that were not the subject of an operation, and
          total costs.{" "}
          <SourceLink href={DRONE_REPORT_LAW}>Government Code §423.008</SourceLink>
        </p>
        <p>
          Ector County had 165,171 people in the 2020 census, so ECSO falls under this rule. Odessa
          had 114,428, so OPD is probably not required to post. The current window is January 1–15,
          2027. As of the January 1, 2027 check, no posted report was found on the{" "}
          <SourceLink href="https://www.ectorcountytx.gov/220/Sheriff">Sheriff’s page</SourceLink> or
          the{" "}
          <SourceLink href="https://www.ectorcountytx.gov/page/ector.PIO">
            county public-information page
          </SourceLink>
          . The county site search loads with JavaScript, so that search was not complete.
        </p>
      </section>

      <section className="panel" aria-labelledby="drone-pia">
        <div className="eyebrow">Public Information Act · draft only</div>
        <h2 id="drone-pia" className="display" style={{ fontSize: 32, margin: "4px 0" }}>
          Request template
        </h2>
        <p className="muted">This wording has not been sent. Fill in the agency and dates yourself.</p>
        <p>{PIA_TEMPLATE}</p>
      </section>

      <section className="stack" aria-labelledby="drone-contacts">
        <h2 id="drone-contacts" className="display" style={{ fontSize: 32, margin: 0 }}>
          Records contacts
        </h2>
        {RECORDS_CONTACTS.map((contact) => (
          <article key={contact.agency} className="panel">
            <h3 className="display" style={{ fontSize: 26, margin: "0 0 6px" }}>
              {contact.agency}
            </h3>
            <p>{contact.detail}</p>
            <div className="row">
              {contact.links.map((link) => (
                <a key={link.href} className="btn btn-sm" href={link.href} target="_blank" rel="noreferrer">
                  {link.label}
                </a>
              ))}
            </div>
          </article>
        ))}
      </section>

      <section className="panel" aria-labelledby="flock-related">
        <div className="eyebrow">Related · license-plate readers, not drones</div>
        <h2 id="flock-related" className="display" style={{ fontSize: 32, margin: "4px 0" }}>
          Flock transparency portal
        </h2>
        <p>
          The Odessa TX PD Flock portal is a related surveillance-transparency item. It is not a drone
          log. Last updated {FLOCK_PORTAL.updated}. Data retention {FLOCK_PORTAL.retention}. Total
          cameras {FLOCK_PORTAL.cameras}. Vehicles detected in the last 30 days {FLOCK_PORTAL.vehicles}.
          Searches {FLOCK_PORTAL.searches}. Hotlists alerted on: {FLOCK_PORTAL.hotlists}. Hotlist hits{" "}
          {FLOCK_PORTAL.hits}.
        </p>
        <a className="btn btn-sm" href={FLOCK_PORTAL.url} target="_blank" rel="noreferrer">
          Open the Flock portal
        </a>
      </section>
    </div>
  );
}
