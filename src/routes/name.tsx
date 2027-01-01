import { RecordContext } from "@/components/nfm/record-context";
import { Link, createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { Guardrail } from "@/components/nfm/dropin-ui";
import { BLOTTER } from "@/lib/nfm/blotter";
import { ROLL, isQuarantined, type RollLine } from "@/lib/nfm/wire";

export const Route = createFileRoute("/name")({
  validateSearch: (search: Record<string, unknown>) => ({
    q: typeof search.q === "string" ? search.q : "",
  }),
  head: () => ({
    meta: [
      { title: "Name Page — UNREPRESENTED" },
      {
        name: "description",
        content:
          "Search a name across the public felony roll: indictment to disposition, one timeline. Presumed innocent.",
      },
    ],
  }),
  component: NamePage,
});

type Person = { name: string; lines: RollLine[] };

function groupPeople(): Person[] {
  const map = new Map<string, RollLine[]>();
  for (const r of ROLL) {
    const arr = map.get(r.name) ?? [];
    arr.push(r);
    map.set(r.name, arr);
  }
  return [...map.entries()]
    .map(([name, lines]) => ({
      name,
      lines: lines.sort((a, b) => Date.parse(a.edition) - Date.parse(b.edition)),
    }))
    .sort((a, b) => a.name.localeCompare(b.name));
}

function NamePage() {
  const { q } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [input, setInput] = useState(q);
  const needle = q.trim().toLowerCase();

  const people = useMemo(() => {
    const all = groupPeople();
    if (!needle) return all;
    return all.filter(
      (p) =>
        p.name.toLowerCase().includes(needle) ||
        p.lines.some((l) => l.detail.toLowerCase().includes(needle)),
    );
  }, [needle]);

  const blotterHits = useMemo(() => {
    if (!needle) return [];
    return BLOTTER.flatMap((day) =>
      day.hits
        .filter((h) =>
          `${h.num} ${h.where} ${h.offenses.join(" ")}`.toLowerCase().includes(needle),
        )
        .map((h) => ({ day, hit: h })),
    ).slice(0, 25);
  }, [needle]);

  const submit = () => void navigate({ search: { q: input.trim() } });

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Name page · arrest → indictment → bond → disposition</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          One name. Whole timeline.
        </h1>
        <p>
          Mugshot sites stop at the arrest. Courts bury the outcome. This page closes the loop with
          the public felony roll already on this site — indictment and disposition on one timeline,
          source linked on every line. The city blotter prints no names, so blotter matches below
          are by street, offense, or incident number only. If the paper has no name, we do not
          invent one.
        </p>
        <Guardrail extra="Same name does not prove same person. A correction/takedown path is in the footer." />
      </div>

      <div className="row">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && submit()}
          placeholder="Search a name, charge, street, or incident #"
          aria-label="Search a name"
          style={{ flex: "1 1 260px" }}
        />
        <button type="button" className="btn btn-amber" onClick={submit}>
          Search
        </button>
        {q ? (
          <button
            type="button"
            className="btn"
            onClick={() => {
              setInput("");
              void navigate({ search: { q: "" } });
            }}
          >
            Clear
          </button>
        ) : null}
      </div>

      <p className="muted" style={{ margin: 0 }}>
        {people.length} name{people.length === 1 ? "" : "s"} on the public roll
        {q ? ` matching “${q}”` : ""} · {ROLL.length} roll lines · {BLOTTER.length} blotter days
      </p>

      <div className="stack">
        {people.map((p) => (
          <PersonCard key={p.name} person={p} />
        ))}
        {people.length === 0 ? (
          <section className="panel">
            <strong>No name on the public roll matches.</strong>
            <p className="muted">
              That means not in the editions loaded here — not that no case exists. Check the{" "}
              <Link to="/records">full roll and blotter</Link>, then the county clerk / district
              clerk docket for the live record.
            </p>
          </section>
        ) : null}
      </div>

      {needle && blotterHits.length > 0 ? (
        <div className="stack">
          <h2 className="display" style={{ fontSize: 32, margin: 0 }}>
            Blotter matches (no names in city file)
          </h2>
          {blotterHits.map(({ day, hit }) => (
            <article key={hit.num} className="panel">
              <div className="between">
                <span className="mono" style={{ fontSize: 12 }}>{hit.num}</span>
                <span className="mono muted" style={{ fontSize: 11 }}>{hit.when}</span>
              </div>
              <h3 className="display" style={{ fontSize: 24, margin: "6px 0 4px" }}>
                {hit.where || "Location not on the line"}
              </h3>
              <p style={{ margin: 0 }}>{hit.offenses.join(" · ")}</p>
              <div className="row" style={{ marginTop: 8 }}>
                <a className="btn btn-sm" href={day.source} target="_blank" rel="noreferrer">
                  {day.label} PDF
                </a>
              </div>
            </article>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function PersonCard({ person }: { person: Person }) {
  const hasIndictment = person.lines.some((l) => l.kind === "INDICTMENT");
  const hasDisposition = person.lines.some((l) => l.kind === "DISPOSITION");
  const stages: Array<{ label: string; state: string; cls: string }> = [
    { label: "Arrest / booking", state: "Not in public roll yet", cls: "badge" },
    {
      label: "Indictment",
      state: hasIndictment ? "On the roll" : "Not in loaded editions",
      cls: hasIndictment ? "badge badge-amber" : "badge",
    },
    { label: "Bond", state: "Not in public roll yet", cls: "badge" },
    {
      label: "Disposition",
      state: hasDisposition ? "Outcome printed" : "No outcome printed yet",
      cls: hasDisposition ? "badge badge-olive" : "badge",
    },
  ];
  return (
    <article className="panel">
      <div className="between">
        <span className="badge badge-amber">Public roll</span>
        <span className="mono muted" style={{ fontSize: 11 }}>
          {person.lines.length} line{person.lines.length === 1 ? "" : "s"}
        </span>
      </div>
      <h2 className="display" style={{ fontSize: 34, margin: "6px 0 4px" }}>
        {person.name}
      </h2>
      <div className="row" style={{ margin: "8px 0" }}>
        {stages.map((s, i) => (
          <span key={s.label} className="row" style={{ gap: 6 }}>
            <span className={s.cls}>
              {s.label}: {s.state}
            </span>
            {i < stages.length - 1 ? <span className="muted">→</span> : null}
          </span>
        ))}
      </div>
      <div className="stack" style={{ gap: 10 }}>
        {person.lines.map((l) => (
          <div
            key={`${l.edition}-${l.kind}-${l.detail}`}
            className={isQuarantined(l.detail) ? "panel edge-crimson" : "panel"}
          >
            <div className="between">
              <span className={l.kind === "DISPOSITION" ? "badge badge-olive" : "badge badge-amber"}>
                {l.kind}
              </span>
              <span className="mono muted" style={{ fontSize: 11 }}>{l.edition}</span>
            </div>
            <RecordContext row={l} />
            <p style={{ margin: "6px 0" }}>{l.detail}</p>
            <a className="btn btn-sm" href={l.source} target="_blank" rel="noreferrer">
              Source: Odessa American
            </a>
          </div>
        ))}
      </div>
      <p className="muted" style={{ marginBottom: 0 }}>
        An indictment is an accusation, not a conviction. If a disposition, dismissal, acquittal,
        expunction, or nondisclosure order exists and is not shown, send the paper through the
        footer Correction button and it gets added or removed.
      </p>
    </article>
  );
}
