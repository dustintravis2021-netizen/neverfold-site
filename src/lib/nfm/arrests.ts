/** City of Odessa News Flash items used by the homepage arrests section. */

export const NEWSFLASH_RSS = "https://www.odessa-tx.gov/RSSFeed.aspx?ModID=1&CID=All-newsflash.xml";

export const NEWSFLASH_UA = "NeverFoldSite/1.0 (public records reader; homepage arrests section)";

export const JAIL_SEARCH = "https://portal-txector.tylertech.cloud/JailSearch/default.aspx";

export const TEXAS_VINE = "https://www.vinelink.com/";

export const TEXAS_IVSS = "https://ivss-counties.tdcj.texas.gov/";

export const ARREST_LIMIT = 8;

export type ArrestItem = {
  aid: string;
  title: string;
  published: string;
  excerpt: string;
  detailUrl: string;
  guid: string;
};

export type ArrestFeed = {
  source: "live" | "snapshot";
  fetchedAt: string;
  items: ArrestItem[];
};

const INCLUDE =
  /arrest|charged|\bcharges?\b|police|\bOPD\b|robbery|shooting|investigation|warrant|burglar|theft|stolen|crash|officer|crime|\bDWI\b|drunk|drugged/i;

const EXCLUDE = /retire|water line|lost,\s*found/i;

export function isPublicSafetyTitle(title: string) {
  return INCLUDE.test(title) && !EXCLUDE.test(title);
}

export function detailUrlForAid(aid: string) {
  return `https://www.odessa-tx.gov/m/newsflash/Home/Detail/${aid}`;
}

export function aidFromNewsflash(link: string, guid: string) {
  const match = /(?:aid=|Detail\/)(\d+)/i.exec(`${link} ${guid}`);
  return match?.[1] ?? "";
}

function decodeXml(value: string) {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&amp;/g, "&")
    .trim();
}

function tag(block: string, name: string) {
  const match = new RegExp(`<${name}(?:\\s[^>]*)?>([\\s\\S]*?)</${name}>`, "i").exec(block);
  return match ? decodeXml(match[1]) : "";
}

export function parseNewsflashRss(xml: string): ArrestItem[] {
  const blocks = xml.match(/<item\b[\s\S]*?<\/item>/gi) ?? [];
  const items: ArrestItem[] = [];
  for (const block of blocks) {
    const title = tag(block, "title");
    const link = tag(block, "link");
    const guid = tag(block, "guid");
    const published = tag(block, "pubDate");
    const description = tag(block, "description");
    const aid = aidFromNewsflash(link, guid);
    if (!title || !aid || !isPublicSafetyTitle(title)) continue;
    items.push({
      aid,
      title,
      published,
      excerpt: description,
      detailUrl: detailUrlForAid(aid),
      guid,
    });
  }
  items.sort((a, b) => Date.parse(b.published) - Date.parse(a.published));
  return items;
}

export function withSnapshotExcerpts(items: ArrestItem[], snapshot: ArrestItem[]) {
  const byAid = new Map(snapshot.map((item) => [item.aid, item.excerpt]));
  return items.map((item) => ({
    ...item,
    excerpt: item.excerpt || byAid.get(item.aid) || "",
  }));
}

export function formatArrestDate(published: string) {
  const date = new Date(published);
  if (Number.isNaN(date.getTime())) return published;
  return date.toLocaleDateString("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "America/Chicago",
  });
}
