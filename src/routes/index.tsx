import { useRef } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { seo } from "@/lib/seo";
import Crosshair from "@/components/Crosshair";
import FallingText from "@/components/FallingText";
import Folder from "@/components/Folder";
import PaperCrumple from "@/components/PaperCrumple";
import { GapStage } from "@/components/nfm/gap-tools";
import { RecentArrests } from "@/components/nfm/recent-arrests";
import { ToolStage } from "@/components/nfm/tool-stage";
import { getRecentArrests } from "@/lib/nfm/arrests-fn";
import { MISSIONS, skuById } from "@/lib/nfm/catalog";
import { fmtDate, mondayAfter20, todayIso } from "@/lib/nfm/dates";
import { deadlineOf, useNfm } from "@/lib/nfm/state";

const GAP = new Set(["evict5", "family-knock", "probate30"]);

export const Route = createFileRoute("/")({
  head: () => seo('/','Texas Pro Se Court Tools & Manuals — UNREPRESENTED','Texas pro se deadline clocks, seized-asset and bodycam tools, jail-days counter, plea board, and Law Outlaw manuals by Dustin Anthony Travis, published by Never Fold Media.'),
  loader: () => getRecentArrests(),
  component: StartPage,
});

const INFO_TOOLS = [
  { title: "Name Search", short: "Name", description: "Find a case", to: "/name" },
  { title: "Seized Assets", short: "Seized", description: "They took it?", to: "/seized" },
  { title: "Cost Calculator", short: "Cost", description: "What it costs", to: "/cost" },
  { title: "Bodycam", short: "Bodycam", description: "Save the video", to: "/bodycam" },
  { title: "Jail Days", short: "Jail Days", description: "Count the days", to: "/jaildays" },
  { title: "Plea Board", short: "Plea", description: "Compare offers", to: "/plea" },
] as const;

function StartPage() {
  const arrests = Route.useLoaderData();
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const nfm = useNfm();
  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  const flagship = skuById("TX-01");
  const inside = skuById("TX-07");

  return (
    <div className="stack">
      <header className="lead">
        <div className="eyebrow">Never Fold Media · Texas · not a law firm</div>
        <h1 className="hero-title display">What happened?</h1>
        <div ref={heroRef} style={{ height: 148, position: "relative", margin: "-6px 0 -2px" }} aria-label="The system counts on you being confused. Read the playbook before your court date.">
          <Crosshair containerRef={heroRef} color="#B81D24" targetEffect="lock" thickness={1} opacity={0.85} smoothing={0.35} showCoordinates />
          <FallingText
            text="The system counts on you being confused. Read the playbook before your court date."
            highlightWords={["confused", "playbook"]}
            trigger="click"
            fontSize="clamp(1.25rem, 4vw, 2rem)"
            gravity={1}
            restoreDelay={2}
            accentColor="#B81D24"
          />
        </div>
        <p className="muted" style={{ margin: "2px 0 8px", fontSize: 13 }}>Tap the words to scatter them.</p>
        <p>
          Pick the fight. The date is free. The manual is how you walk in ready. A prepared person
          with one case is more work than a court-appointed lawyer moving forty pleas.
        </p>
      </header>

      <section aria-label="Pick your info" style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "18px 0 20px" }}>
        <Folder
          label="PICK YOUR INFO"
          color="#B81D24"
          variant="matte"
          mode="flap"
          zoomOnClick={false}
          size={1.2}
          items={INFO_TOOLS.map(({ short, description }) => ({ title: short, description }))}
          onItemClick={(_item, index) => navigate({ to: INFO_TOOLS[index].to })}
        />
        <div>
          <p className="muted" style={{ textAlign: "center" }}>Tap the folder, then tap a paper — or use these links:</p>
          <nav aria-label="Info tools" className="row" style={{ justifyContent: "center", flexWrap: "wrap" }}>
            {INFO_TOOLS.map((t) => <Link key={t.to} className="btn btn-sm" to={t.to}>{t.title}</Link>)}
          </nav>
        </div>
      </section>

      <section aria-label="Crumple the court notice" style={{ padding: "0 0 24px" }}>
        <PaperCrumple
          src="/court-paper.svg"
          alt="UNREPRESENTED court notice — hold to crumple"
          width={320}
          height={400}
          sceneHeight={420}
          releaseBehavior="creased"
          crumpleAmount={0.85}
          paperColor="#f2efe9"
          draggable
          returnToOrigin
        />
      </section>

      <div className="missions" id="fights">
        {MISSIONS.map((m, i) => {
          const sku = skuById(m.sku);
          const on = mission?.id === m.id;
          return (
            <button
              key={m.id}
              type="button"
              className={on ? `mission on ${m.edge}` : `mission ${m.edge}`}
              onClick={() => nfm.armMission(m.id, todayIso())}
            >
              <span className="code">{String(i + 1).padStart(2, "0")}</span>
              <span>
                <span className="display" style={{ fontSize: 34, display: "block" }}>
                  {m.title}
                </span>
                <span className="muted" style={{ fontSize: 13 }}>
                  {m.line}
                </span>
              </span>
              <span className="badge">{sku ? `$${sku.price}` : ""}</span>
            </button>
          );
        })}
      </div>

      {nfm.ready && mission ? <Lane /> : null}

      <section className="deck-2">
        <article className="panel edge-crimson">
          <div className="t-lbl">Inside</div>
          <h2 className="display" style={{ fontSize: 30, margin: "4px 0" }}>In the bunk.</h2>
          <p className="muted">
            {inside?.title}. Paperback, mailed by the publisher to the jail or prison. Not from a relative.
          </p>
          {inside && (inside.live && inside.url ? (
            <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.addSku(inside.id)}>Add · ${inside.price}</button>
          ) : <span className="btn btn-sm" aria-disabled="true">Coming soon · ${inside.price}</span>)}
        </article>
        <article className="panel edge-amber">
          <div className="t-lbl">Outside</div>
          <h2 className="display" style={{ fontSize: 30, margin: "4px 0" }}>Tonight, on a phone.</h2>
          <p className="muted">
            {flagship?.title}. For the person who can still buy, run the clock, and order the inside copy.
          </p>
          {flagship && (flagship.live && flagship.url ? (
            <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.addSku(flagship.id)}>Add · ${flagship.price}</button>
          ) : <Link className="btn btn-amber btn-sm" to="/store">See live books</Link>)}
        </article>
      </section>

      <RecentArrests feed={arrests} />

      <section className="panel">
        <div className="eyebrow">Why the books exist</div>
        <p>
          Justice is not the product. Speed is. Pleas in, fees out. The other side already has the paper.
          These manuals hand it back so you can fight the case, beat the date, and make the hearing.
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>
          If a lawyer will actually fight, hand them the book. If the one you were given is walking you to
          a plea, the book is how you go in yourself. Nothing here says hide, lie, or break the law.
        </p>
      </section>

      <nav className="jump">
        <Link to="/inside">Prison, parole, revocation</Link>
        <Link to="/family">Family desk</Link>
        <Link to="/intel">Courthouses</Link>
        <Link to="/tools" search={{ tool: "art17151" }}>Clocks and tickets</Link>
        <Link to="/portal">Run your paper</Link>
        <Link to="/records">Ranges</Link>
        <Link to="/drones">Drone logs</Link>
        <Link to="/records" search={{ view: "FORFEITURE" }}>
          Seizures
        </Link>
        <Link to="/audits">Cop audits</Link>
      </nav>
    </div>
  );
}

function Lane() {
  const nfm = useNfm();
  const mission = MISSIONS.find((m) => m.id === nfm.fight.mission);
  if (!mission) return null;
  const sku = skuById(mission.sku);
  const due = deadlineOf(nfm.fight);
  const f = nfm.fight;

  return (
    <section className={`panel ${mission.edge} stack`}>
      <div className="between">
        <div>
          <div className="eyebrow">{mission.kicker}</div>
          <h2 className="display" style={{ fontSize: "clamp(36px, 9vw, 56px)", margin: 0 }}>
            {mission.title}
          </h2>
        </div>
        <button type="button" className="btn btn-sm" onClick={nfm.clearMission}>
          Not this
        </button>
      </div>
      <p style={{ margin: 0 }}>{mission.line}</p>
      {sku && (
        <div className="panel edge-amber">
          <div className="t-lbl">{sku.id} · the manual</div>
          <strong>{sku.title}</strong>
          <div className="display" style={{ fontSize: 40, color: "var(--color-amber)" }}>
            ${sku.price}
          </div>
          <p className="muted" style={{ marginBottom: 8 }}>
            The clock below is free so you don't miss tonight. The book is the rest of the fight.
          </p>
          <div className="row">
            {sku.live && sku.url ? (
              <>
                <button type="button" className="btn btn-amber" onClick={() => nfm.addSku(sku.id)}>
                  Add to pack
                </button>
                <a className="btn" href={sku.url} target="_blank" rel="noreferrer">
                  Buy now
                </a>
              </>
            ) : (
              <span className="btn" aria-disabled="true">
                Coming soon
              </span>
            )}
          </div>
        </div>
      )}

      {mission.id === "debt" && (
        <div className="readout">
          <span className="t-lbl">Justice court · day 14 from service</span>
          <strong>{fmtDate(due)}</strong>
          <p style={{ margin: "8px 0 0" }}>
            JP debt claims generally answer by day 14 ({fmtDate(due)}). District and county court
            citations use the other date: 10:00 a.m. Monday, {fmtDate(mondayAfter20(f.servedDate))}.
            The paper you were handed says which courthouse.
          </p>
        </div>
      )}

      {mission.id !== "debt" &&
        mission.id !== "family" &&
        mission.id !== "eviction" &&
        mission.id !== "probate" &&
        due && (
          <div className="readout">
            <span className="t-lbl">{mission.clock}</span>
            <strong>{fmtDate(due)}</strong>
          </div>
        )}

      {mission.tools.map((id) =>
        GAP.has(id) ? <GapStage key={id} toolId={id} /> : <ToolStage key={id} toolId={id} />,
      )}

      {mission.id === "criminal" && (
        <p className="muted">
          After the bond number: the offense report, the video, and the names are in the discovery
          manual. That is the paper they hope you never request.
        </p>
      )}
      {mission.id === "family" && (
        <p className="mono muted">
          Educational. A CPS case and a custody case are not the same filing.{" "}
          <Link to="/family">The family desk has the jail rules and the book.</Link>
        </p>
      )}
    </section>
  );
}
