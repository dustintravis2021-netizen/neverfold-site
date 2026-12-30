import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import { FACEBOOK_URL, PAGE_SEO, SITE_SCHEMA, SITE_URL, pageSeo } from "./seo.ts";

test("each public page has a distinct title, description and production canonical", () => {
  const titles = new Set<string>();
  for (const path of Object.keys(PAGE_SEO) as Array<keyof typeof PAGE_SEO>) {
    const head = pageSeo(path);
    const title = head.meta.find((meta) => "title" in meta)?.title;
    assert.ok(title);
    assert.ok(!titles.has(title));
    titles.add(title);
    assert.ok(head.meta.find((meta) => meta.name === "description")?.content);
    assert.equal(head.links[0].href, SITE_URL + path);
  }
});

test("record views have distinct canonical URLs and descriptive titles", () => {
  for (const view of ["BLOTTER", "FORFEITURE", "SEX"]) {
    const head = pageSeo("/records", { view });
    assert.equal(head.links[0].href, `${SITE_URL}/records?view=${view}`);
  }
  const dispositions = pageSeo("/records", { view: "ROLL", kind: "DISPOSITION" });
  assert.match(dispositions.meta[0].title!, /Felony Dispositions/);
  assert.equal(dispositions.links[0].href, `${SITE_URL}/records?view=ROLL&kind=DISPOSITION`);
  assert.notEqual(dispositions.links[0].href, pageSeo("/records").links[0].href);
});

test("canonical URLs ignore tracking, unknown values and personal search inputs", () => {
  assert.equal(pageSeo("/records", { view: "unknown", kind: "bad", utm_source: "fb" }).links[0].href, `${SITE_URL}/records`);
  assert.equal(pageSeo("/name", { q: "someone", utm_source: "fb" }).links[0].href, `${SITE_URL}/name`);
  assert.equal(pageSeo("/records", { view: "BLOTTER", kind: "DISPOSITION" }).links[0].href, `${SITE_URL}/records?view=BLOTTER`);
});

test("login stays out of search results without blocking crawlers from public pages", () => {
  assert.equal(pageSeo("/login").meta.find((m) => m.name === "robots")?.content, "noindex, follow");
  assert.match(pageSeo("/").meta.find((m) => m.name === "robots")?.content ?? "", /^index,/);
});

test("site structured data identifies only the supplied Facebook profile", () => {
  assert.equal(FACEBOOK_URL, "https://www.facebook.com/profile.php?id=61597934164824");
  assert.deepEqual(SITE_SCHEMA["@graph"][0].sameAs, [FACEBOOK_URL]);
  assert.equal(SITE_SCHEMA["@graph"][1].url, SITE_URL);
  assert.doesNotMatch(JSON.stringify(SITE_SCHEMA), /aggregateRating|review|LegalService/);
});

test("sitemap lists canonical public pages, excludes login and escapes query separators", () => {
  const xml = readFileSync(new URL("../../../public/sitemap.xml", import.meta.url), "utf8");
  const urls = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1].replaceAll("&amp;", "&"));
  assert.equal(new Set(urls).size, urls.length);
  for (const path of Object.keys(PAGE_SEO).filter((path) => path !== "/login")) {
    assert.ok(urls.includes(SITE_URL + path), path);
  }
  assert.ok(urls.includes(pageSeo("/records", { view: "BLOTTER" }).links[0].href));
  assert.ok(urls.includes(pageSeo("/records", { kind: "DISPOSITION" }).links[0].href));
  assert.ok(urls.every((url) => url.startsWith(SITE_URL) && !url.includes("/login")));
  assert.ok(xml.includes("&amp;kind=DISPOSITION"));
});

test("robots advertises the production sitemap", () => {
  const robots = readFileSync(new URL("../../../public/robots.txt", import.meta.url), "utf8");
  assert.ok(robots.includes(`Sitemap: ${SITE_URL}/sitemap.xml`));
  assert.ok(robots.includes("Allow: /"));
});
