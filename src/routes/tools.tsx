import { createFileRoute, Link } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import { useState } from "react";
import { GapStage } from "@/components/nfm/gap-tools";
import { ToolStage } from "@/components/nfm/tool-stage";
import { ParoleCalculators } from "@/components/nfm/parole-calculators";
import { ParoleDecoder } from "@/components/nfm/parole-decoder";
import { SetoffClock } from "@/components/nfm/setoff-clock";
import { TOOLS } from "@/lib/nfm/catalog";
import { HEARING_SCRIPTS, PAROLE_CODES, TRAFFIC } from "@/lib/nfm/shelf";
import { PAROLE_FY } from "@/lib/nfm/parole-rate";

const GAP = new Set(["evict5", "family-knock", "probate30"]);

export const Route = createFileRoute("/tools")({ head: () => seo('/tools','Free Texas Pro Se Tools — UNREPRESENTED','Free Texas deadline clocks: seized assets, bodycam deletion, jail days, court cost and plea comparison.'),
  validateSearch: (search: Record<string, unknown>) => {
    const tool = typeof search.tool === "string" ? search.tool : "rights-card";
    return { tool: TOOLS.some((t) => t.id === tool) ? tool : "rights-card" };
  },
  component: ToolsPage,
});

function ToolsPage() {
  const { tool } = Route.useSearch();
  const navigate = Route.useNavigate();
  const [open, setOpen] = useState(tool);
  const groups = [...new Set(TOOLS.map((t) => t.group))];
  const active = TOOLS.find((t) => t.id === open) ?? TOOLS[0];
  const openTool = (id: string) => {
    setOpen(id);
    void navigate({ search: { tool: id } });
  };

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Tool box · six steps, in order</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Use the one that matches the paper.
        </h1>
        <p className="muted">
          Stop, then the clock, then the money, then the paper, then the courtroom. Parole is last
          because the sentence has to exist first.
        </p>
      </div>

      <div className="chips" role="tablist" aria-label="Steps">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            className={active.group === g ? "btn btn-amber btn-sm" : "btn btn-sm"}
            onClick={() => {
              const first = TOOLS.find((t) => t.group === g);
              if (first) openTool(first.id);
            }}
          >
            {g.split(" · ")[0]}
          </button>
        ))}
      </div>

      <div>
        <div className="group-label">{active.group}</div>
        <div className="chips">
          {TOOLS.filter((t) => t.group === active.group).map((t) => (
            <button
              key={t.id}
              type="button"
              className={open === t.id ? "btn btn-amber btn-sm" : "btn btn-sm"}
              onClick={() => openTool(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {open === "setoff" ? (
        <SetoffClock />
      ) : GAP.has(open) ? (
        <GapStage key={open} toolId={open} />
      ) : (
        <ToolStage key={open} toolId={open} />
      )}

      {open === "parole" && (
        <>
          <ParoleDecoder />
          <ParoleCalculators />
        </>
      )}

      {active.group.startsWith("02") && (
        <section className="stack">
          <div className="eyebrow">If the paper is only a ticket</div>
          {TRAFFIC.map((t) => (
            <article key={t.id} className="panel">
              <div className="between">
                <strong>{t.label}</strong>
                <span className="badge badge-amber">{t.fine}</span>
              </div>
              <div className="muted">Insurance: {t.insurance}</div>
              <p style={{ margin: "6px 0 0" }}>{t.move}</p>
            </article>
          ))}
        </section>
      )}

      {active.group.startsWith("05") && (
        <section className="stack">
          <div className="eyebrow">Lines for the room</div>
          {HEARING_SCRIPTS.map(([title, line]) => (
            <article key={title} className="panel edge-amber">
              <div className="t-lbl">{title}</div>
              <p style={{ margin: "4px 0 0" }}>{line}</p>
            </article>
          ))}
        </section>
      )}

      {open === "parole" && (
        <section className="stack">
          <article className="panel edge-amber">
            <div className="eyebrow">Board approval rate · {PAROLE_FY.year}</div>
            <h2 className="display" style={{ fontSize: 48, margin: "4px 0" }}>{PAROLE_FY.rate}</h2>
            <p style={{ marginTop: 0 }}>
              {PAROLE_FY.approved.toLocaleString("en-US")} approved out of {PAROLE_FY.considered.toLocaleString("en-US")} guideline-scored cases. A score is not a promise. Level 1 was approved {PAROLE_FY.levels[0].rate} of the time. Level 7 was approved {PAROLE_FY.levels[6].rate}.
            </p>
            <div className="stack">
              {PAROLE_FY.levels.map((row) => (
                <div key={row.level} className="between">
                  <span className="mono">Level {row.level}</span>
                  <span>{row.rate} <span className="muted">board band {row.band}</span></span>
                </div>
              ))}
            </div>
            <p className="muted" style={{ marginBottom: 0 }}>
              {PAROLE_FY.note} Source:{" "}
              <a href={PAROLE_FY.source}>{PAROLE_FY.sourceLabel}</a>.
            </p>
          </article>
          <article className="panel">
            <div className="eyebrow">The letter, short</div>
            <div className="stack">
              {PAROLE_CODES.map(([code, line]) => (
                <div key={code}>
                  <strong className="mono">{code}</strong>
                  <span className="muted"> — {line}</span>
                </div>
              ))}
            </div>
            <p className="muted" style={{ marginBottom: 0 }}>
              Reasons, warrants, and the appeal clock are on the <Link to="/inside">inside desk</Link>.
            </p>
          </article>
        </section>
      )}
    </div>
  );
}
