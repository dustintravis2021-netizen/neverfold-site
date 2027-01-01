import assert from "node:assert/strict";
import test from "node:test";
import { PREPARATION, preparationText } from "./preparation.ts";

test("each situation offers three distinct preparation steps", () => {
  assert.deepEqual(Object.keys(PREPARATION).sort(), [
    "criminal",
    "debt",
    "dwi",
    "eviction",
    "family",
    "probate",
    "seized",
  ]);
  for (const preparation of Object.values(PREPARATION)) {
    assert.ok(preparation.intro.length > 0);
    assert.equal(preparation.items.length, 3);
    assert.equal(new Set(preparation.items).size, 3);
  }
});

test("download preserves checked and unchecked items in their original order", () => {
  const items = PREPARATION.dwi.items;
  const text = preparationText("DWI", items, [false, true, false]);
  assert.ok(text.includes("\nDWI\n"));
  assert.ok(text.includes(`[ ] ${items[0]}\n[x] ${items[1]}\n[ ] ${items[2]}`));
  assert.match(text, /not a filing, deadline confirmation or legal advice/);
});

test("an unmarked or completed card is never presented as a case-readiness result", () => {
  for (const checked of [[], [false, false, false], [true, true, true]]) {
    const text = preparationText("Family", PREPARATION.family.items, checked);
    assert.match(text, /does not mean your case is ready/);
    assert.equal(text.split("\n").filter((line) => /^\[[ x]\]/.test(line)).length, 3);
  }
});

test("special characters survive a downloadable text URI round trip", () => {
  const text = preparationText(
    "Questions & papers",
    ["Court's notice / original", "Dates? #1", "A + B"],
    [true],
  );
  assert.equal(decodeURIComponent(encodeURIComponent(text)), text);
  assert.ok(text.includes("[ ] A + B"));
});
