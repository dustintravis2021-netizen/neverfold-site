import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { skuById } from "@/lib/nfm/catalog";
import { analyzeCase, fileToText, type Workup } from "@/lib/nfm/portal";
import { useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/portal")({ component: PortalPage });

const SAMPLE = `Offense report, Ector County. Arrest date March 2, 2026. Charged with driving while intoxicated, misdemeanor. Bond $1500 surety, fee nonrefundable. DIC-24 served March 2, 2026. Next court date April 14, 2026. No body cam in the file. No witness list. No intoxilyzer certificate. Complaint attached. Lawyer is court-appointed and said the plea will be fine.`;

function PortalPage() {
  const nfm = useNfm();
  const sku = skuById("PORTAL-01");
  const open = Boolean(sku?.url) && nfm.pack.some((p) => p.id === "PORTAL-01");
  const [text, setText] = useState("");
  const [note, setNote] = useState("");
  const [work, setWork] = useState<Workup | null>(null);

  async function onFile(file: File | undefined) {
    if (!file) return;
    setNote("");
    if (file.size > 15_000_000) {
      setNote("That file is over 15MB. Pull the first pages, or paste the text.");
      return;
    }
    const pulled = await fileToText(file);
    if (pulled.replace(/\s/g, "").length < 40) {
      setNote("This looks like a scan. The words are a picture, not text. Type what the paper says, or paste it.");
      return;
    }
    setText(pulled.slice(0, 12000));
    setWork(analyzeCase(pulled));
  }

  function run(source: string) {
    setNote("");
    setWork(analyzeCase(source));
  }

  return (
    <div className="stack">
      <section className="panel panel-accent">
        <div className="eyebrow">Case portal · ${sku?.price} a matter · stays on this phone</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Put the paper in. Get the three ways out.
        </h1>
        <p>
          Upload the discovery PDF or describe the situation. You get the dates, the paper that is missing,
          the ways this kind of file usually ends, and a workup of court-appointed against a lawyer you pay
          against pro se. It is a field worksheet from the manuals. It is not a prediction, not a lawyer, and
          not your verdict.
        </p>
        <p className="muted" style={{ marginBottom: 0 }}>
          The file is read on your phone. It is not uploaded to us. Do not put a minor's name in the box.
          Sex-offense matters get no workup. An indictment is an accusation.
        </p>
      </section>

      <section className="panel stack">
        <label className="field-label" htmlFor="situation">
          Describe it, or drop the PDF below
        </label>
        <textarea
          id="situation"
          rows={7}
          value={text}
          placeholder="Charge, county, dates on the paper, what the lawyer said, what you were asked to sign."
          onChange={(e) => setText(e.target.value)}
        />
        <input
          type="file"
          accept="application/pdf,.pdf,text/plain,.txt"
          onChange={(e) => void onFile(e.target.files?.[0])}
        />
        {note ? <p className="muted">{note}</p> : null}
        <div className="row">
          <button type="button" className="btn btn-amber" onClick={() => run(text)} disabled={text.trim().length < 20}>
            Run this paper
          </button>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setText(SAMPLE);
              run(SAMPLE);
            }}
          >
            Load a sample DWI
          </button>
        </div>
      </section>

      {work?.quarantined ? (
        <section className="panel edge-crimson">
          <div className="eyebrow">Name stays public</div>
          <h2 className="display" style={{ fontSize: 36, margin: "4px 0" }}>
            No script on this.
          </h2>
          <p style={{ marginBottom: 0 }}>
            The name is not hidden. If it is on a public indictment or disposition, it stays on the Names
            page with the charge. This portal will not build a plan, a script, or a comparison for a sex
            offense. If you are charged, get a lawyer.
          </p>
        </section>
      ) : null}

      {work && !work.quarantined ? <Result work={work} open={open} /> : null}
    </div>
  );
}

function Result({ work, open }: { work: Workup; open: boolean }) {
  const nfm = useNfm();
  const sku = skuById("PORTAL-01");

  return (
    <>
      <section className="panel stack">
        <div className="eyebrow">Read of the paper · free look</div>
        <div className="chips">
          {work.lanes.map((l) => (
            <span key={l} className="badge badge-amber">
              {l}
            </span>
          ))}
        </div>
        <div>
          <div className="t-lbl">Dates found</div>
          <p style={{ margin: "4px 0 0" }}>{work.dates.length ? work.dates.join(" · ") : "None. Type them in."}</p>
        </div>
        <div className="stack">
          {work.papers.map((p) => (
            <div key={p.name} className="between" style={{ gap: 12, alignItems: "flex-start" }}>
              <div>
                <strong>{p.name}</strong>
                <div className="muted">{p.why}</div>
              </div>
              <span className={p.status === "in the file" ? "badge badge-olive" : "badge badge-crimson"}>{p.status}</span>
            </div>
          ))}
        </div>
      </section>

      {open ? (
        <Paid work={work} />
      ) : (
        <section className="panel edge-amber stack">
          <div className="eyebrow">The rest is the portal</div>
          <h2 className="display" style={{ fontSize: 40, margin: 0 }}>
            ${sku?.price}
          </h2>
          <p>
            Ways this file usually ends. Court-appointed against a lawyer you pay against pro se. The
            gameplan in order. The manual that matches the lane. One matter. Yours stays on this phone.
          </p>
          <button type="button" className="btn btn-amber" disabled={!sku?.url} onClick={() => sku && nfm.addSku(sku.id)}>
            {sku?.url ? "Unlock this workup" : "Coming soon"}
          </button>
          <p className="mono muted" style={{ marginBottom: 0 }}>
            {sku?.url ? "Adding it to the pack opens it here. Checkout is Gumroad, same as the books." : "Not yet for sale. The free look above stays free."}
          </p>
        </section>
      )}
    </>
  );
}

function Paid({ work }: { work: Workup }) {
  const nfm = useNfm();
  return (
    <>
      <section className="stack">
        <div className="eyebrow">Ways this kind of file ends</div>
        {work.endings.map((e) => (
          <article key={e.title} className="panel">
            <h2 className="display" style={{ fontSize: 28, margin: "0 0 6px" }}>
              {e.title}
            </h2>
            <p style={{ margin: 0 }}>{e.what}</p>
          </article>
        ))}
      </section>

      <section className="stack">
        <div className="eyebrow">Three ways to work it</div>
        {work.paths.map((p) => (
          <article key={p.id} className={`panel ${p.id === "prose" ? "edge-amber" : ""}`}>
            <h2 className="display" style={{ fontSize: 30, margin: "0 0 8px" }}>
              {p.title}
            </h2>
            <p>
              <strong>Money. </strong>
              {p.money}
            </p>
            <p>
              <strong>Leverage. </strong>
              {p.leverage}
            </p>
            <p>
              <strong>How you lose it. </strong>
              {p.failure}
            </p>
            <ul>
              {p.moves.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <section className="panel edge-crimson stack">
        <div className="eyebrow">Gameplan</div>
        {work.gameplan.map((s) => (
          <div key={s.when}>
            <div className="t-lbl">{s.when}</div>
            <p style={{ margin: "4px 0 0" }}>{s.do}</p>
          </div>
        ))}
      </section>

      <section className="stack">
        <div className="eyebrow">Manuals that match this paper</div>
        {work.books.map((b) => {
          const sku = skuById(b.id);
          if (!sku) return null;
          return (
            <article key={b.id} className="panel between" style={{ gap: 12 }}>
              <div>
                <strong>
                  {sku.title} · ${sku.price}
                </strong>
                <div className="muted">{b.why}</div>
              </div>
              <button type="button" className="btn btn-amber btn-sm" onClick={() => nfm.addSku(sku.id)}>
                Add
              </button>
            </article>
          );
        })}
        <Link to="/store">The whole shelf</Link>
      </section>
    </>
  );
}
