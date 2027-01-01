import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { MEMBERSHIPS, SKUS, type Sku } from "@/lib/nfm/catalog";
import { ROOMS, type ShelfRoom } from "@/lib/nfm/shelf";
import { useNfm } from "@/lib/nfm/state";

export const Route = createFileRoute("/store")({ component: StorePage });

const FILTERS = ROOMS;

function StorePage() {
  const nfm = useNfm();
  const [filter, setFilter] = useState<ShelfRoom | "ALL">("ALL");
  const list = SKUS.filter((s) => filter === "ALL" || s.room === filter);

  return (
    <div className="stack">
      <div>
        <div className="eyebrow">Bookstore · non-UPL · non-FCRA</div>
        <h1 className="display" style={{ fontSize: "clamp(40px, 10vw, 64px)", margin: 0 }}>
          The shelf
        </h1>
        <p className="muted">
          Inside edition for the person in custody. Texas manuals for the fight. California,
          Florida, and New York for the rest of the country. Vaults are the editable motions.
          Available titles can be added to your cart; Gumroad confirms the final price and any valid
          offers.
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
          Live titles below check out on Gumroad. Titles marked Coming soon are not on sale yet — no
          dead buy buttons.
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
            ready={nfm.ready}
            inPack={nfm.pack.some((p) => p.id === s.id)}
            onAdd={() => nfm.addSku(s.id)}
          />
        ))}
      </div>
    </div>
  );
}

function SkuCard({
  sku,
  ready,
  inPack,
  onAdd,
}: {
  sku: Sku;
  ready: boolean;
  inPack: boolean;
  onAdd: () => void;
}) {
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
            <button
              type="button"
              className="btn btn-amber btn-sm"
              disabled={!ready}
              onClick={onAdd}
            >
              {inPack ? "In cart" : "Add to cart"}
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
