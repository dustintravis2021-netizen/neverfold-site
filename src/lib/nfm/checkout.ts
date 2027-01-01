import type { Sku } from "./catalog";

export function productCode(sku: Sku): string | null {
  if (!sku.live || !sku.url) return null;
  try {
    const url = new URL(sku.url);
    if (url.protocol !== "https:" || url.hostname !== "neverfoldmedia.gumroad.com") return null;
    const match = /^\/l\/([a-zA-Z0-9_-]+)\/?$/.exec(url.pathname);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

/** Restore current catalog products, not stale prices or arbitrary URLs from browser storage. */
export function restorePack(value: unknown, catalog: readonly Sku[]): Sku[] {
  if (!Array.isArray(value)) return [];
  const ids = new Set<string>();
  const result: Sku[] = [];
  for (const item of value) {
    if (
      !item ||
      typeof item !== "object" ||
      !("id" in item) ||
      typeof item.id !== "string" ||
      ids.has(item.id)
    )
      continue;
    const sku = catalog.find((entry) => entry.id === item.id);
    if (!sku || !productCode(sku)) continue;
    ids.add(sku.id);
    result.push(sku);
  }
  return result;
}

/** Gumroad's documented multi-product checkout; no invented discounts or price overrides. */
export function checkoutUrl(pack: readonly Sku[]): string | null {
  if (!pack.length || pack.length > 50 || new Set(pack.map((s) => s.id)).size !== pack.length)
    return null;
  const codes = pack.map(productCode);
  if (codes.some((code) => !code)) return null;
  const url = new URL("https://gumroad.com/checkout");
  url.searchParams.set("username", "neverfoldmedia");
  for (const code of codes) url.searchParams.append("product", code!);
  return url.toString();
}
