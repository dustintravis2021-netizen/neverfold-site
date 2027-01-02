import { createFileRoute } from "@tanstack/react-router";
import { AuditVideoCard } from "@/components/nfm/audit-video";
import { SourceLink } from "@/components/nfm/source-link";
import {
  AUDIT_LOCATIONS,
  AUDIT_VIDEOS,
  CUSTODIAL_DEATHS,
  JAIL_POPULATION,
  NO_COMPLAINT_STATS,
  OIS_DATABASE,
  OIS_RELEASE,
  TCOLE_2024,
  TCOLE_2025,
  TCJS_NOTICE,
  TCJS_PAST,
} from "@/lib/nfm/audit-data";

export const Route = createFileRoute("/audits")({
  head: () => ({ meta: [{ title: "Cop Audits | Never Fold" }] }),
  component: AuditsPage,
});

function AuditsPage() {
  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Ector County · oversight and public footage</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Cop audits
        </h1>
        <p>
          Official oversight records and citizen audit videos are listed separately. The videos are
          the creators’ own footage and opinion. They are not official findings.
        </p>
      </div>

      <section className="stack" aria-labelledby="official-oversight">
        <h2 id="official-oversight" className="display" style={{ fontSize: 36, margin: 0 }}>
          Official oversight
        </h2>

        <article className="panel">
          <div className="eyebrow">TCOLE · 2025 motor-vehicle stops</div>
          <p>
            Source:{" "}
            <SourceLink href={TCOLE_2025.source}>2025 racial profiling workbook</SourceLink> and the{" "}
            <SourceLink href={TCOLE_2025.index}>TCOLE reports page</SourceLink>.
          </p>
          {TCOLE_2025.rows.map((row) => (
            <p key={row.agency}>
              <strong>{row.agency}:</strong> {row.stops} stops
              {row.detail ? `. ${row.detail}` : "."}
            </p>
          ))}
        </article>

        <article className="panel">
          <div className="eyebrow">TCOLE · 2024 motor-vehicle stops</div>
          <p>
            Source: <SourceLink href={TCOLE_2024.source}>2024 racial profiling workbook</SourceLink>.
          </p>
          {TCOLE_2024.rows.map((row) => (
            <p key={row.agency}>
              <strong>{row.agency}:</strong> {row.stops} stops.
            </p>
          ))}
          <p className="muted">{TCOLE_2024.exempt}</p>
        </article>

        <article className="panel">
          <div className="eyebrow">TCJS · jail standards</div>
          <h3 className="display" style={{ fontSize: 26, margin: "4px 0" }}>
            Non-compliance notice, November 4, 2026
          </h3>
          <p>{TCJS_NOTICE.detail}</p>
          <p>
            <SourceLink href={TCJS_NOTICE.pdf}>Notice PDF</SourceLink>
            {" · "}
            <SourceLink href={TCJS_NOTICE.list}>Non-compliant jails list</SourceLink>
            {" · "}
            <SourceLink href={TCJS_NOTICE.news}>First Alert 7</SourceLink>
          </p>
          <p>{TCJS_PAST.detail}</p>
          <p className="muted">
            Source: <SourceLink href={TCJS_PAST.source}>Texas Jail Project archive</SourceLink>
          </p>
          <p>{JAIL_POPULATION.detail}</p>
          <p className="muted" style={{ marginBottom: 0 }}>
            Source: <SourceLink href={JAIL_POPULATION.source}>TCJS population report</SourceLink>
          </p>
        </article>

        <article className="panel">
          <div className="eyebrow">Texas Attorney General · custodial deaths</div>
          <p>{CUSTODIAL_DEATHS.detail}</p>
          <p className="muted" style={{ marginBottom: 0 }}>
            Counts only. Names of the deceased are not listed here. Sources:{" "}
            <SourceLink href={CUSTODIAL_DEATHS.dataset}>Custodial Deaths Report</SourceLink>
            {" · "}
            <SourceLink href={CUSTODIAL_DEATHS.api}>Ector County rows</SourceLink>
          </p>
        </article>

        <article className="panel">
          <div className="eyebrow">Officer-involved shooting</div>
          <p>{OIS_RELEASE.detail}</p>
          <p>
            Source: <SourceLink href={OIS_RELEASE.source}>City of Odessa release</SourceLink>
          </p>
          <p className="muted" style={{ marginBottom: 0 }}>
            The AG officer-involved shooting database loads its table with JavaScript, so rows were
            not copied here.{" "}
            <SourceLink href={OIS_DATABASE}>AG OIS reports</SourceLink>
          </p>
        </article>

        <article className="panel">
          <div className="eyebrow">Not published</div>
          <p>
            No published OPD annual complaint or use-of-force statistics were found. Those figures
            would take a records request.
          </p>
          {NO_COMPLAINT_STATS.map((item) => (
            <p key={item.href}>
              <SourceLink href={item.href}>{item.label}</SourceLink>: {item.detail}
            </p>
          ))}
        </article>
      </section>

      <section className="stack" aria-labelledby="citizen-audits">
        <h2 id="citizen-audits" className="display" style={{ fontSize: 36, margin: 0 }}>
          Citizen audit videos
        </h2>
        <p>
          These 17 videos belong to their creators. This site links to them and loads a YouTube
          player only after you choose to. It does not rehost the files. Each video is the creator’s
          footage and opinion, not an official audit.
        </p>
        {AUDIT_LOCATIONS.map((location) => (
          <div key={location} className="stack">
            <h3 className="display" style={{ fontSize: 28, margin: 0 }}>
              {location}
            </h3>
            {AUDIT_VIDEOS.filter((video) => video.location === location).map((video) => (
              <AuditVideoCard key={video.id} video={video} />
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
