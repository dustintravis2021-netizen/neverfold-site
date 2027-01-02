import { GapStage } from "@/components/nfm/gap-tools";
import { QuickTools } from "@/components/nfm/quick-tools";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { ToolStage } from "@/components/nfm/tool-stage";
import { ParoleCalculators } from "@/components/nfm/parole-calculators";
import { ParoleDecoder } from "@/components/nfm/parole-decoder";
import { SetoffClock } from "@/components/nfm/setoff-clock";
import { TOOLS } from "@/lib/nfm/catalog";
import { HEARING_SCRIPTS, PAROLE_CODES, TRAFFIC } from "@/lib/nfm/shelf";
import { PAROLE_FY } from "@/lib/nfm/parole-rate";

export const Route = createFileRoute("/tools")({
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
  const [query, setQuery] = useState("");
  const groups = [...new Set(TOOLS.map((t) => t.group))];
  const active = TOOLS.find((t) => t.id === open) ?? TOOLS[0];
  const openTool = (id: string) => {
    void navigate({ search: { tool: id } });
  };

  return (
    <div className="stack tools-directory">
      <header className="tools-heading">
        <div className="eyebrow">FREE WORKING TOOLS / TEXAS</div>
        <h1>What do you need to do?</h1>
        <p>
          Find a deadline, prepare a letter, or understand a parole decision. Choose a tool below.
        </p>
      </header>
      <QuickTools />
      <div className="tools-feature">
        <div>
          <span className="eyebrow">PAROLE / FI CODES &amp; REVIEW DATES</span>
          <h2>Your FI decoder &amp; set-off clock</h2>
          <p>
            Decode the vote letter, check program timing and work through the next-review clock.
          </p>
        </div>
        <button type="button" className="btn btn-amber" onClick={() => openTool("setoff")}>
          Open parole dashboard →
        </button>
      </div>
      <label className="tools-search">
        Find a tool
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try parole, bond, DWI, letter…"
        />
      </label>
      <nav className="tools-category-grid" aria-label="Tools by purpose">
        {groups.map((group) => {
          const names: Record<string, string> = {
            "01": "Police stops & rights",
            "02": "Deadlines & response dates",
            "03": "Costs & charge rules",
            "04": "Letters & case documents",
            "05": "Prepare for court",
            "06": "Parole & after sentencing",
          };
          const title = names[group.slice(0, 2)] ?? group;
          const list = TOOLS.filter(
            (item) =>
              item.group === group &&
              `${item.label} ${title}`.toLowerCase().includes(query.toLowerCase().trim()),
          );
          return list.length ? (
            <section className="tool-category" key={group}>
              <h2>{title}</h2>
              {list.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  className={open === item.id ? "tool-choice selected" : "tool-choice"}
                  aria-pressed={open === item.id}
                  onClick={() => openTool(item.id)}
                >
                  {item.label}
                  <span aria-hidden="true">→</span>
                </button>
              ))}
            </section>
          ) : null;
        })}
      </nav>
      {query && (
        <button className="btn" type="button" onClick={() => setQuery("")}>
          Clear search / show all tools
        </button>
      )}
      <div className="selected-tool-heading">
        <div>
          <span className="eyebrow">SELECTED TOOL</span>
          <h2>{active.label}</h2>
        </div>
        <Link to="/tools" search={{ tool: open }}>
          Link to this tool →
        </Link>
      </div>
      {open === "setoff" ? (
        <SetoffClock />
      ) : ["evict5", "family-knock", "probate30"].includes(open) ? (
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
            <h2 className="display" style={{ fontSize: 48, margin: "4px 0" }}>
              {PAROLE_FY.rate}
            </h2>
            <p style={{ marginTop: 0 }}>
              {PAROLE_FY.approved.toLocaleString("en-US")} approved out of{" "}
              {PAROLE_FY.considered.toLocaleString("en-US")} guideline-scored cases. A score is not
              a promise. Level 1 was approved {PAROLE_FY.levels[0].rate} of the time. Level 7 was
              approved {PAROLE_FY.levels[6].rate}.
            </p>
            <div className="stack">
              {PAROLE_FY.levels.map((row) => (
                <div key={row.level} className="between">
                  <span className="mono">Level {row.level}</span>
                  <span>
                    {row.rate} <span className="muted">board band {row.band}</span>
                  </span>
                </div>
              ))}
            </div>
            <p className="muted" style={{ marginBottom: 0 }}>
              {PAROLE_FY.note} Source: <a href={PAROLE_FY.source}>{PAROLE_FY.sourceLabel}</a>.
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
              Reasons, warrants, and the appeal clock are on the{" "}
              <Link to="/inside">inside desk</Link>.
            </p>
          </article>
        </section>
      )}
    </div>
  );
}
