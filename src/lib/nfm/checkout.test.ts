import assert from "node:assert/strict";
import test from "node:test";
import type { Sku } from "./catalog";
import { checkoutUrl, productCode, restorePack } from "./checkout.ts";

const a: Sku = {
  id: "A",
  title: "A",
  type: "SINGLE",
  tag: "TX",
  live: true,
  price: 29,
  url: "https://neverfoldmedia.gumroad.com/l/tx-a",
};
const b: Sku = { ...a, id: "B", price: 39.99, url: "https://neverfoldmedia.gumroad.com/l/tx-b" };

test("checkout carries selected products in order using custom URL username", () => {
  const url = new URL(checkoutUrl([a, b])!);
  assert.equal(url.origin + url.pathname, "https://gumroad.com/checkout");
  assert.equal(url.searchParams.get("username"), "neverfoldmedia");
  assert.deepEqual(url.searchParams.getAll("product"), ["tx-a", "tx-b"]);
  assert.equal(url.searchParams.has("price"), false);
  assert.equal(url.searchParams.has("code"), false);
  assert.equal(url.searchParams.has("clear_cart"), false);
});
test("empty, duplicate, oversized and unavailable carts cannot check out", () => {
  assert.equal(checkoutUrl([]), null);
  assert.equal(checkoutUrl([a, a]), null);
  assert.equal(checkoutUrl([{ ...a, live: false }]), null);
  assert.equal(checkoutUrl(Array.from({ length: 51 }, (_, i) => ({ ...a, id: String(i) }))), null);
});
test("product links must belong to the expected Gumroad seller", () => {
  for (const url of [
    "http://neverfoldmedia.gumroad.com/l/test",
    "https://evil.example/l/test",
    "https://neverfoldmedia.gumroad.com/",
    "javascript:alert(1)",
    "bad",
  ])
    assert.equal(productCode({ ...a, url }), null);
  assert.equal(
    productCode({ ...a, url: "https://neverfoldmedia.gumroad.com/l/tx-a?utm_source=site" }),
    "tx-a",
  );
});
test("restoration deduplicates, drops unavailable/unknown and uses current catalog price/url", () => {
  assert.deepEqual(
    restorePack(
      [
        { id: "A", price: 1, url: "https://evil.example" },
        { id: "A" },
        { id: "missing" },
        { id: "B" },
      ],
      [a, b],
    ),
    [a, b],
  );
  assert.deepEqual(restorePack([{ id: "A" }], [{ ...a, live: false }]), []);
  for (const value of [null, {}, "bad", [null, 5, {}, { id: 3 }]])
    assert.deepEqual(restorePack(value, [a]), []);
});
