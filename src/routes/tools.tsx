import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute, Link } from "@tanstack/react-router";
import { ToolStage } from "@/components/nfm/tool-stage";
import { TOOLS } from "@/lib/nfm/catalog";
import { HEARING_SCRIPTS, PAROLE_CODES, TRAFFIC } from "@/lib/nfm/shelf";

export const Route = createFileRoute("/tools")({
  head: () => pageSeo("/tools"),
  validateSearch: (search: Record<string, unknown>) => {
    const tool = typeof search.tool === "string" ? search.tool : "rights-card";
    return { tool: TOOLS.some((t) => t.id === tool) ? tool : "rights-card" };
  },
  component: ToolsPage,
});

function ToolsPage() {
  const { tool } = Route.useSearch();
  const navigate = Route.useNavigate();
  const open = tool;
  const groups = [...new Set(TOOLS.map((t) => t.group))];
  const active = TOOLS.find((t) => t.id === open) ?? TOOLS[0];
  const openTool = (id: string) => {
    void navigate({ search: { tool: id } });
  };

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Free tools · choose what you need</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          A little help with the paperwork.
        </h1>
        <p className="muted">
          Choose a subject, then a tool. Have your notice or court order nearby so you can enter
          the dates as written. These are starting points for organizing questions, not a
          substitute for checking the rules that apply to your case.
        </p>
      </div>

      <div className="chips" role="group" aria-label="Tool subjects">
        {groups.map((g) => (
          <button
            key={g}
            type="button"
            className={active.group === g ? "btn btn-amber btn-sm" : "btn btn-sm"}
            aria-pressed={active.group === g}
            onClick={() => {
              const first = TOOLS.find((t) => t.group === g);
              if (first) openTool(first.id);
            }}
          >
            {g}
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
              aria-pressed={open === t.id}
              onClick={() => openTool(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      <ToolStage key={open} toolId={open} />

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
        <section className="panel">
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
        </section>
      )}
    </div>
  );
}
