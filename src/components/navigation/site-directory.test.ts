import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { SITE_DIRECTORY } from "./site-directory.ts";

describe("shared folder directory", () => {
  it("has eight nonempty uniquely named categories with real local destinations", () => {
    assert.equal(SITE_DIRECTORY.length, 8);
    assert.equal(new Set(SITE_DIRECTORY.map((group) => group.id)).size, 8);
    for (const group of SITE_DIRECTORY) {
      assert.ok(group.children.length > 0 && group.children.length <= 6);
      assert.equal(new Set(group.children.map((link) => link.value)).size, group.children.length);
      for (const link of group.children) {
        const url = new URL(link.value, "https://example.org");
        assert.ok(link.value.startsWith("/"));
        const route = url.pathname === "/" ? "index" : url.pathname.slice(1);
        assert.ok(
          existsSync(`src/routes/${route}.tsx`) || existsSync(`public${url.pathname}`),
          link.value,
        );
        if (url.hash && url.pathname.endsWith(".html"))
          assert.ok(
            readFileSync(`public${url.pathname}`, "utf8").includes(`id="${url.hash.slice(1)}"`),
          );
      }
    }
  });
  it("exposes every registered free tool and never links an unknown tool", () => {
    const catalog = readFileSync("src/lib/nfm/catalog.ts", "utf8");
    const block = catalog.slice(
      catalog.indexOf("export const TOOLS"),
      catalog.indexOf("export function skuById"),
    );
    const registered = [...block.matchAll(/id: "([^"]+)"/g)].map((match) => match[1]);
    const linked = SITE_DIRECTORY.flatMap((group) => group.children)
      .map((link) => new URL(link.value, "https://example.org").searchParams.get("tool"))
      .filter(Boolean);
    for (const tool of registered) assert.ok(linked.includes(tool), `Missing tool: ${tool}`);
    for (const tool of linked) assert.ok(registered.includes(tool!), `Unknown tool: ${tool}`);
  });
});
