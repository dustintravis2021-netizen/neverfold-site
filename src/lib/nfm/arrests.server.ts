/** Server-only News Flash fetch. One upstream request per revalidation window. */

import {
  ARREST_LIMIT,
  NEWSFLASH_RSS,
  NEWSFLASH_UA,
  parseNewsflashRss,
  withSnapshotExcerpts,
  type ArrestFeed,
} from "./arrests";
import { ARREST_SNAPSHOT } from "./arrests-snapshot";

const REVALIDATE_MS = 3 * 60 * 60 * 1000;

let cache: { at: number; feed: ArrestFeed } | null = null;
let inflight: Promise<ArrestFeed> | null = null;

function snapshotFeed(): ArrestFeed {
  return {
    ...ARREST_SNAPSHOT,
    items: ARREST_SNAPSHOT.items.slice(0, ARREST_LIMIT),
  };
}

async function fetchLiveFeed(): Promise<ArrestFeed> {
  const response = await fetch(NEWSFLASH_RSS, {
    headers: {
      Accept: "application/rss+xml, application/xml, text/xml",
      "User-Agent": NEWSFLASH_UA,
    },
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) {
    throw new Error(`News Flash RSS returned ${response.status}`);
  }
  const xml = await response.text();
  const parsed = withSnapshotExcerpts(parseNewsflashRss(xml), ARREST_SNAPSHOT.items).slice(
    0,
    ARREST_LIMIT,
  );
  if (parsed.length === 0) {
    throw new Error("News Flash RSS had no public-safety items");
  }
  return {
    source: "live",
    fetchedAt: new Date().toISOString(),
    items: parsed,
  };
}

export async function loadRecentArrests(): Promise<ArrestFeed> {
  const now = Date.now();
  if (cache && now - cache.at < REVALIDATE_MS) return cache.feed;
  if (inflight) return inflight;

  inflight = (async () => {
    try {
      const feed = await fetchLiveFeed();
      cache = { at: Date.now(), feed };
      return feed;
    } catch {
      const feed = snapshotFeed();
      cache = { at: Date.now(), feed };
      return feed;
    } finally {
      inflight = null;
    }
  })();

  return inflight;
}
