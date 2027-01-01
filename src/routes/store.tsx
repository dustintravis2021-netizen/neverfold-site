import { pageSeo } from "@/lib/nfm/seo";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MEMBERSHIPS, SKUS, type Sku } from "@/lib/nfm/catalog";
import { ROOMS, type ShelfRoom } from "@/lib/nfm/shelf";
import { useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/store")({
  head: () => pageSeo("/store"),
  component: StorePage,
});

const FILTERS = ROOMS;

function StorePage() {
  const nfm = useNfm();
  const [filter, setFilter] = useState<ShelfRoom | "ALL">("ALL");
  const list = SKUS.filter((s) => filter === "ALL" || s.room === filter);

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Never Fold / Books by Dustin Anthony Travis</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          Read it. Question it. Work the paper.
        </h1>
        <p className="muted">
          These are books with an argument: examine the pressure behind the process, learn the
          language, and stop letting unanswered questions disappear. For people inside, families
          outside, and readers willing to look past the headline. Browse by state or subject; check
          each listing for its scope and availability. Pack discounts are 10% for two books, 15% for
          three, and 25% for five. Free tools remain available without a purchase. The books are
          commentary and education, not case-specific legal advice or a promise of a result.
        </p>
      </div>
      <div>
        <p className="eyebrow">Memberships</p>
        <h2 className="display" style={{ fontSize: 32 }}>
          Docket Watch &amp; War Room
        </h2>
        <div className="sku-grid">
          {MEMBERSHIPS.map((m) => (
            <article
              key={m.id}
              className="panel"
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              <div className="between">
                <span className="badge badge-amber">{m.id}</span>
                <span className="display" style={{ fontSize: 28, color: "var(--color-amber)" }}>
                  {"$"}
                  {m.price}/{m.period}
                </span>
              </div>
              <strong>{m.title}</strong>
              <div className="muted">{m.desc}</div>
              <div className="row" style={{ marginTop: "auto" }}>
                <a className="btn btn-amber btn-sm" href={m.url} target="_blank" rel="noreferrer">
                  Join — {"$"}
                  {m.price}/mo
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="muted">
          Available titles open Gumroad for checkout. Check the product listing for format, delivery
          and purchase terms. Titles marked Coming soon are not available to buy.
        </p>
      </div>
      <div className="chips">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            type="button"
            className={filter === f.id ? "btn btn-amber btn-sm" : "btn btn-sm"}
            onClick={() => setFilter(f.id)}
          >
            {f.id === "ALL" ? `All ${SKUS.length}` : f.label}
          </button>
        ))}
      </div>
      <div className="sku-grid">
        {list.map((s) => (
          <SkuCard
            key={s.id}
            sku={s}
            inPack={nfm.pack.some((p) => p.id === s.id)}
            onAdd={() => nfm.addSku(s.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SkuCard({ sku, inPack, onAdd }: { sku: Sku; inPack: boolean; onAdd: () => void }) {
  return (
    <article className="panel" style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      <div className="between">
        <span
          className={
            sku.type === "BUNDLE"
              ? "badge badge-amber"
              : sku.type === "DATA"
                ? "badge badge-olive"
                : "badge"
          }
        >
          {sku.id} · {sku.tag}
        </span>
        <span className="display" style={{ fontSize: 28, color: "var(--color-amber)" }}>
          ${sku.price}
        </span>
      </div>
      <strong>{sku.title}</strong>
      <div className="muted">{sku.desc}</div>
      <div className="row" style={{ marginTop: "auto" }}>
        {sku.live && sku.url ? (
          <>
            <button type="button" className="btn btn-amber btn-sm" onClick={onAdd}>
              {inPack ? "In pack" : "+ Pack"}
            </button>
            <a className="btn btn-sm" href={sku.url} target="_blank" rel="noreferrer">
              Buy
            </a>
          </>
        ) : (
          <span className="btn btn-sm" aria-disabled="true">
            Coming soon
          </span>
        )}
      </div>
    </article>
  );
}
