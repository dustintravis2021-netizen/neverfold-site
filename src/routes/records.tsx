import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { BLOTTER, BLOTTER_PAGE, blotterIsSex, type BlotterDay } from "@/lib/nfm/blotter";
import { FORFEITURES, ROLL, isQuarantined, type RollKind } from "@/lib/nfm/wire";

type View = "ROLL" | "SEX" | "BLOTTER" | "FORFEITURE";
type RecordsSearch = { view?: View; kind?: RollKind };

export const Route = createFileRoute("/records")({
  head: ({ match }) => pageSeo("/records", match.search),
  validateSearch: (search: Record<string, unknown>): RecordsSearch => ({
    view:
      search.view === "ROLL" ||
      search.view === "SEX" ||
      search.view === "BLOTTER" ||
      search.view === "FORFEITURE"
        ? search.view
        : undefined,
    kind: search.kind === "INDICTMENT" || search.kind === "DISPOSITION" ? search.kind : undefined,
  }),
  component: NamesPage,
});

const REGISTRY = "https://publicsite.dps.texas.gov/SexOffenderRegistry";

function NamesPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const view = search.view ?? "ROLL";
  const kind = search.kind ?? "ALL";
  const setView = (next: View) => {
    void navigate({ search: { view: next } });
  };
  const sexCount = ROLL.filter((r) => isQuarantined(r.detail)).length;

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Ector County & Odessa · published records</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          {view === "BLOTTER"
            ? "Daily blotter"
            : view === "SEX"
              ? "Sex offenses"
              : view === "FORFEITURE"
                ? "Civil forfeitures"
                : kind === "DISPOSITION"
                  ? "Felony dispositions"
                  : "Felony records"}
        </h1>
        {view === "ROLL" ? (
          kind === "DISPOSITION" ? (
            <p>
              Published first- and second-degree felony dispositions from Ector County, with case
              outcomes and source links as printed by the Odessa American. A disposition is what the
              court did; an indictment alone is not a conviction.
            </p>
          ) : (
            <p>
              First- and second-degree felony indictments and dispositions, printed with the name
              the Odessa American used. An indictment is an accusation. Every person on that list is
              presumed innocent until a court says otherwise.
            </p>
          )
        ) : null}
        {view === "SEX" ? (
          <p>
            These names were in the same public felony lists. They are not blacked out here. An
            indictment is still an accusation. A disposition is what the court did. This page does
            not write a defense for any of them.
          </p>
        ) : null}
        {view === "BLOTTER" ? (
          <p>
            Browse the Odessa police blotter files loaded here, organized by date. The city PDFs
            do not print suspect or victim names. Each day links back to its original PDF;
            this page is not a live incident feed or a complete police history.
          </p>
        ) : null}
        {view === "FORFEITURE" ? (
          <p>
            These are civil asset forfeiture actions filed by the DA's office, printed by the Odessa
            American under “Civil forfeiture actions (DA's Office).” They are not criminal charges.
            The name and amount are copied as the paper published them.
          </p>
        ) : null}
      </div>

      <p className="muted record-coverage">
        {view === "BLOTTER"
          ? `${BLOTTER.length} loaded blotter files · latest file: ${BLOTTER[0]?.label ?? "none loaded"}. Not a live feed.`
          : view === "FORFEITURE"
            ? `${FORFEITURES.length} published civil forfeiture entries. See each card for its edition date and source.`
            : `${ROLL.length} loaded felony entries. This is a publication archive, not a complete or current court docket.`}
      </p>

      <div className="row">
        <button
          type="button"
          className={view === "ROLL" ? "btn btn-amber btn-sm" : "btn btn-sm"}
          aria-pressed={view === "ROLL"}
          onClick={() => setView("ROLL")}
        >
          Felony roll {ROLL.length}
        </button>
        <button
          type="button"
          className={view === "SEX" ? "btn btn-crimson btn-sm" : "btn btn-sm"}
          aria-pressed={view === "SEX"}
          onClick={() => setView("SEX")}
        >
          Sex offenses {sexCount}
        </button>
        <button
          type="button"
          className={view === "BLOTTER" ? "btn btn-amber btn-sm" : "btn btn-sm"}
          aria-pressed={view === "BLOTTER"}
          onClick={() => setView("BLOTTER")}
        >
          Blotter
        </button>
        <button
          type="button"
          className={view === "FORFEITURE" ? "btn btn-amber btn-sm" : "btn btn-sm"}
          aria-pressed={view === "FORFEITURE"}
          onClick={() => setView("FORFEITURE")}
        >
          Forfeitures {FORFEITURES.length}
        </button>
      </div>

      {view === "ROLL" ? <RollView /> : null}
      {view === "SEX" ? <SexView /> : null}
      {view === "BLOTTER" ? <BlotterView /> : null}
      {view === "FORFEITURE" ? <ForfeitureView /> : null}
    </div>
  );
}

function RollView() {
  const [q, setQ] = useState("");
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const kind = search.kind ?? "ALL";
  const setKind = (next: "ALL" | RollKind) => {
    void navigate({ search: { view: "ROLL", kind: next === "ALL" ? undefined : next } });
  };
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return ROLL.filter((r) => {
      if (kind !== "ALL" && r.kind !== kind) return false;
      if (!needle) return true;
      return `${r.name} ${r.detail}`.toLowerCase().includes(needle);
    });
  }, [q, kind]);

  return (
    <>
      <div className="row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a name"
          aria-label="Search a name"
        />
        {(["ALL", "INDICTMENT", "DISPOSITION"] as const).map((k) => (
          <button
            key={k}
            type="button"
            className={kind === k ? "btn btn-amber btn-sm" : "btn btn-sm"}
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
          >
            {k === "ALL" ? "All" : k === "INDICTMENT" ? "Indictments" : "Dispositions"}
          </button>
        ))}
      </div>
      <div className="stack">
        {rows.map((r) => {
          const sex = isQuarantined(r.detail);
          return (
            <article
              key={`${r.edition}-${r.kind}-${r.name}`}
              className={sex ? "panel edge-crimson" : "panel"}
            >
              <div className="between">
                <span
                  className={r.kind === "DISPOSITION" ? "badge badge-olive" : "badge badge-amber"}
                >
                  {r.kind}
                </span>
                <span className="mono muted" style={{ fontSize: 11 }}>
                  {r.edition}
                </span>
              </div>
              <h2 className="display" style={{ fontSize: 32, margin: "6px 0 4px" }}>
                {r.name}
              </h2>
              <p style={{ margin: 0 }}>{r.detail}</p>
              <div className="row" style={{ marginTop: 8 }}>
                {sex ? (
                  <span className="badge badge-crimson">Sex offense · name printed</span>
                ) : null}
                <a className="btn btn-sm" href={r.source} target="_blank" rel="noreferrer">
                  Odessa American
                </a>
              </div>
            </article>
          );
        })}
        {rows.length === 0 ? <p className="muted">No name matches.</p> : null}
      </div>
    </>
  );
}

function SexView() {
  const rows = ROLL.filter((r) => isQuarantined(r.detail));
  return (
    <div className="stack">
      <section className="panel edge-crimson">
        <div className="eyebrow">State list · not our list</div>
        <p style={{ marginTop: 0 }}>
          Texas already publishes who has to register. Search the DPS public sex offender registry.
          Home addresses live there, on the state's site, not copied onto this one.
        </p>
        <a className="btn btn-crimson btn-sm" href={REGISTRY} target="_blank" rel="noreferrer">
          Open the Texas registry
        </a>
      </section>
      {rows.map((r) => (
        <article key={`${r.edition}-${r.kind}-${r.name}`} className="panel edge-crimson">
          <div className="between">
            <span className={r.kind === "DISPOSITION" ? "badge badge-olive" : "badge badge-amber"}>
              {r.kind}
            </span>
            <span className="mono muted" style={{ fontSize: 11 }}>
              {r.edition}
            </span>
          </div>
          <h2 className="display" style={{ fontSize: 34, margin: "6px 0 4px" }}>
            {r.name}
          </h2>
          <p style={{ margin: 0 }}>{r.detail}</p>
          <div className="row" style={{ marginTop: 8 }}>
            <a className="btn btn-sm" href={r.source} target="_blank" rel="noreferrer">
              Odessa American
            </a>
          </div>
        </article>
      ))}
    </div>
  );
}

function ForfeitureView() {
  const [q, setQ] = useState("");
  const rows = useMemo(() => {
    const needle = q.trim().toLowerCase();
    if (!needle) return FORFEITURES;
    return FORFEITURES.filter((r) =>
      `${r.name} ${r.amount} ${r.edition}`.toLowerCase().includes(needle),
    );
  }, [q]);

  return (
    <>
      <div className="row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search a name or amount"
          aria-label="Search forfeitures"
        />
      </div>
      <div className="stack">
        {rows.map((r) => (
          <article key={`${r.edition}-${r.name}-${r.amount}`} className="panel">
            <div className="between">
              <span className="badge">Civil forfeiture · DA's Office</span>
              <span className="mono muted" style={{ fontSize: 11 }}>
                {r.edition}
              </span>
            </div>
            <h2 className="display" style={{ fontSize: 32, margin: "6px 0 4px" }}>
              {r.name}
            </h2>
            <p style={{ margin: 0 }}>{r.amount}</p>
            <div className="row" style={{ marginTop: 8 }}>
              <a className="btn btn-sm" href={r.source} target="_blank" rel="noreferrer">
                Odessa American
              </a>
            </div>
          </article>
        ))}
        {rows.length === 0 ? <p className="muted">No forfeiture matches.</p> : null}
      </div>
    </>
  );
}

function BlotterView() {
  const [day, setDay] = useState(BLOTTER[0]?.label ?? "");
  const [q, setQ] = useState("");
  const [sexOnly, setSexOnly] = useState(false);
  const current = BLOTTER.find((d) => d.label === day) ?? BLOTTER[0];
  const hits = useMemo(() => {
    if (!current) return [];
    const needle = q.trim().toLowerCase();
    return current.hits.filter((h) => {
      if (sexOnly && !blotterIsSex(h)) return false;
      if (!needle) return true;
      return `${h.num} ${h.where} ${h.offenses.join(" ")}`.toLowerCase().includes(needle);
    });
  }, [current, q, sexOnly]);

  if (!current) return null;

  return (
    <div className="stack">
      <div className="row">
        {BLOTTER.map((d) => (
          <button
            key={d.label}
            type="button"
            className={d.label === current.label ? "btn btn-amber btn-sm" : "btn btn-sm"}
            onClick={() => setDay(d.label)}
          >
            {shortDay(d)}
          </button>
        ))}
      </div>
      <div className="row">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Street, offense, or number"
          aria-label="Search the blotter"
        />
        <button
          type="button"
          className={sexOnly ? "btn btn-crimson btn-sm" : "btn btn-sm"}
          onClick={() => setSexOnly((v) => !v)}
        >
          {sexOnly ? "Sex offenses only" : "All offenses"}
        </button>
      </div>
      <p className="muted" style={{ margin: 0 }}>
        {current.label} · {hits.length} incident{hits.length === 1 ? "" : "s"} · city file has no
        names
      </p>
      <div className="row">
        <a className="btn btn-sm" href={current.source} target="_blank" rel="noreferrer">
          This day's PDF
        </a>
        <a className="btn btn-sm" href={BLOTTER_PAGE} target="_blank" rel="noreferrer">
          City blotter page
        </a>
      </div>
      {hits.map((h) => {
        const sex = blotterIsSex(h);
        return (
          <article key={h.num} className={sex ? "panel edge-crimson" : "panel"}>
            <div className="between">
              <span className="mono" style={{ fontSize: 12 }}>
                {h.num}
              </span>
              <span className="mono muted" style={{ fontSize: 11 }}>
                {h.when}
              </span>
            </div>
            <h2 className="display" style={{ fontSize: 26, margin: "6px 0 4px" }}>
              {h.where || "Location not on the line"}
            </h2>
            <p style={{ margin: 0 }}>{h.offenses.join(" · ") || "Offense line blank on the PDF"}</p>
            <div className="row" style={{ marginTop: 8 }}>
              {sex ? (
                <span className="badge badge-crimson">Sex offense · no name on this file</span>
              ) : null}
              {h.ages.length > 0 ? (
                <span className="badge">Age on blotter {h.ages.join(", ")}</span>
              ) : null}
            </div>
          </article>
        );
      })}
      {hits.length === 0 ? <p className="muted">Nothing in this file matches.</p> : null}
    </div>
  );
}

function shortDay(d: BlotterDay) {
  return d.label.replace(", 2026", "").replace("December ", "Dec ");
}
