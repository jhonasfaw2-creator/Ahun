import type { SourceKind, SourceType } from "@/packs/catalog";
import { parseFeed, NotAFeedError, type ParsedFeed } from "@/ingest/parse";
import { FetchError, safeFetch } from "@/ingest/safe-fetch";
import { hostOf } from "@/lib/text";

export interface Discovered {
  kind: SourceKind;
  /** The feed address that will be stored. */
  url: string;
  name: string;
  siteUrl?: string;
  type: SourceType;
  preview: { count: number; latestTitle?: string };
}

export type DiscoveryErrorCode = "empty" | "scheme" | "bad_url" | "youtube" | "no_feed" | "unreadable" | "unreachable";

export class DiscoveryError extends Error {
  constructor(
    public code: DiscoveryErrorCode,
    message: string,
    public fetchCode?: string,
    public status?: number,
  ) {
    super(message);
    this.name = "DiscoveryError";
  }
}

export const HN_FRONT = "https://hn.algolia.com/api/v1/search?tags=front_page&hitsPerPage=60";
const COMMON_PATHS = ["/feed", "/feed/", "/rss", "/rss.xml", "/feed.xml", "/atom.xml", "/index.xml", "/rss/"];

// ---------------------------------------------------------------------------
// Step 1: decide, without any network access, what kind of link this is.
// ---------------------------------------------------------------------------

export type Plan =
  | { plan: "feed"; kind: SourceKind; url: string; type: SourceType; label: string }
  | { plan: "youtube-lookup"; pageUrl: string }
  | { plan: "hackernews" }
  | { plan: "mastodon"; origin: string; path: string }
  | { plan: "generic"; url: string };

export function planDiscovery(input: string): Plan {
  const trimmed = input.trim();
  if (!trimmed) throw new DiscoveryError("empty", "Paste a link to a website, feed, YouTube channel or subreddit.");

  const sub = trimmed.match(/^\/?r\/([A-Za-z0-9_]{2,21})\/?$/);
  if (sub) return { plan: "feed", kind: "reddit", url: `https://www.reddit.com/r/${sub[1]}/top/.rss?t=day`, type: "community", label: `r/${sub[1]}` };

  if (/^[a-z][a-z0-9+.-]*:\/\//i.test(trimmed) && !/^https?:\/\//i.test(trimmed)) {
    throw new DiscoveryError("scheme", "Only http and https links are supported.");
  }
  let url: URL;
  try {
    url = new URL(/^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`);
  } catch {
    throw new DiscoveryError("bad_url", "That does not look like a link.");
  }
  if (!/^https?:$/.test(url.protocol)) throw new DiscoveryError("scheme", "Only http and https links are supported.");
  const host = url.hostname.toLowerCase().replace(/^(www|m)\./, "");

  if (host === "youtube.com" || host === "youtu.be") {
    if (url.pathname === "/feeds/videos.xml") return { plan: "feed", kind: "youtube", url: url.toString(), type: "video", label: "this YouTube feed" };
    const list = url.searchParams.get("list");
    if (list) return { plan: "feed", kind: "youtube", url: `https://www.youtube.com/feeds/videos.xml?playlist_id=${encodeURIComponent(list)}`, type: "video", label: "this YouTube playlist" };
    const channel = url.pathname.match(/^\/channel\/(UC[\w-]{22})/)?.[1];
    if (channel) return { plan: "feed", kind: "youtube", url: `https://www.youtube.com/feeds/videos.xml?channel_id=${channel}`, type: "video", label: "this YouTube channel" };
    return { plan: "youtube-lookup", pageUrl: url.toString() };
  }

  if (host === "reddit.com" || host === "old.reddit.com") {
    const name = url.pathname.match(/^\/r\/([A-Za-z0-9_]+)/)?.[1];
    if (name) return { plan: "feed", kind: "reddit", url: `https://www.reddit.com/r/${name}/top/.rss?t=day`, type: "community", label: `r/${name}` };
  }

  if (host === "news.ycombinator.com") return { plan: "hackernews" };

  if (host === "bsky.app") {
    const handle = url.pathname.match(/^\/profile\/([^/]+)/)?.[1];
    if (handle) return { plan: "feed", kind: "rss", url: `https://bsky.app/profile/${handle}/rss`, type: "community", label: `@${handle} on Bluesky` };
  }

  if (/^\/@[\w.]+\/?$/.test(url.pathname)) return { plan: "mastodon", origin: url.origin, path: url.pathname.replace(/\/$/, "") };

  if (host === "t.me" || host === "telegram.me") {
    const handle = url.pathname.replace(/^\//, "").replace(/\/.*$/, "");
    if (handle) return { plan: "feed", kind: "telegram", url: `https://t.me/s/${handle}`, type: "public", label: `@${handle} on Telegram` };
  }

  return { plan: "generic", url: url.toString() };
}

// ---------------------------------------------------------------------------
// Step 2: fetch and validate.
// ---------------------------------------------------------------------------

function describe(parsed: ParsedFeed): Discovered["preview"] {
  const latest = parsed.items.slice().sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0))[0];
  return { count: parsed.items.length, latestTitle: latest?.title };
}

async function tryFeed(url: string): Promise<{ parsed: ParsedFeed; finalUrl: string } | null> {
  try {
    const res = await safeFetch(url);
    return { parsed: parseFeed(res.body), finalUrl: res.finalUrl };
  } catch (err) {
    if (err instanceof NotAFeedError) return null;
    if (err instanceof FetchError && (err.code === "http" || err.code === "too_large")) return null;
    throw err;
  }
}

/** Find <link rel="alternate" type="application/rss+xml"> style tags in a page. */
export function findAlternateFeeds(html: string, base: string): string[] {
  const found: string[] = [];
  for (const tag of html.match(/<link\b[^>]*>/gi) ?? []) {
    const attr = (name: string) => tag.match(new RegExp(`${name}\\s*=\\s*["']([^"']+)["']`, "i"))?.[1] ?? "";
    const rel = attr("rel").toLowerCase();
    const type = attr("type").toLowerCase();
    const href = attr("href");
    if (!href || !rel.split(/\s+/).includes("alternate")) continue;
    if (!/(rss|atom|feed\+json|json)/.test(type)) continue;
    try {
      found.push(new URL(href.replace(/&amp;/g, "&"), base).toString());
    } catch {
      /* ignore bad hrefs */
    }
  }
  // Prefer Atom/RSS over JSON feeds, keep page order otherwise.
  return found.sort((a, b) => Number(/json/i.test(a)) - Number(/json/i.test(b)));
}

async function youtubeChannelId(pageUrl: string): Promise<string> {
  const res = await safeFetch(pageUrl, {
    maxBytes: 2 * 1024 * 1024,
    headers: { "accept-language": "en-US,en;q=0.9", cookie: "CONSENT=YES+1; SOCS=CAI" },
  });
  const m =
    res.body.match(/"channelId":"(UC[\w-]{22})"/) ??
    res.body.match(/"externalId":"(UC[\w-]{22})"/) ??
    res.body.match(/youtube\.com\/channel\/(UC[\w-]{22})/) ??
    res.body.match(/channel_id=(UC[\w-]{22})/);
  if (!m) throw new DiscoveryError("youtube", "Could not find that YouTube channel. Paste a channel link that contains /channel/UC… instead.");
  return m[1];
}

async function validated(kind: SourceKind, url: string, type: SourceType, label: string): Promise<Discovered> {
  const found = await tryFeed(url);
  if (!found) throw new DiscoveryError("unreadable", `Could not read a feed for ${label}.`);
  return { kind, url, name: found.parsed.title || label, siteUrl: found.parsed.siteUrl, type, preview: describe(found.parsed) };
}

/**
 * Turn whatever the user pasted (a website, a feed, a YouTube channel, a subreddit, a Bluesky
 * profile ...) into a working feed address, and check that it parses.
 */
export async function discoverSource(input: string): Promise<Discovered> {
  const plan = planDiscovery(input);

  switch (plan.plan) {
    case "feed":
      return validated(plan.kind, plan.url, plan.type, plan.label);

    case "youtube-lookup": {
      const id = await youtubeChannelId(plan.pageUrl);
      return validated("youtube", `https://www.youtube.com/feeds/videos.xml?channel_id=${id}`, "video", "this YouTube channel");
    }

    case "hackernews": {
      const res = await safeFetch(HN_FRONT, { headers: { accept: "application/json" } });
      const count = (JSON.parse(res.body) as { hits?: unknown[] }).hits?.length ?? 0;
      return { kind: "hackernews", url: HN_FRONT, name: "Hacker News", siteUrl: "https://news.ycombinator.com", type: "community", preview: { count } };
    }

    case "mastodon": {
      const feedUrl = `${plan.origin}${plan.path}.rss`;
      const found = await tryFeed(feedUrl).catch(() => null);
      if (found) {
        return { kind: "rss", url: feedUrl, name: found.parsed.title || plan.path.slice(1), siteUrl: `${plan.origin}${plan.path}`, type: "community", preview: describe(found.parsed) };
      }
      return discoverGeneric(`${plan.origin}${plan.path}`);
    }

    case "generic":
      return discoverGeneric(plan.url);
  }
}

async function discoverGeneric(url: string): Promise<Discovered> {
  let page: Awaited<ReturnType<typeof safeFetch>>;
  try {
    page = await safeFetch(url);
  } catch (err) {
    if (err instanceof FetchError) throw new DiscoveryError("unreachable", `Could not open that address: ${err.message}.`, err.code, err.status);
    throw err;
  }

  // The address might already be a feed.
  try {
    const parsed = parseFeed(page.body);
    return { kind: "rss", url: page.finalUrl, name: parsed.title || hostOf(page.finalUrl), siteUrl: parsed.siteUrl, type: "independent", preview: describe(parsed) };
  } catch (err) {
    if (!(err instanceof NotAFeedError)) throw err;
  }

  // Otherwise look for <link rel=alternate>, then for the usual paths.
  const candidates = [...findAlternateFeeds(page.body, page.finalUrl), ...COMMON_PATHS.map((p) => new URL(p, page.finalUrl).toString())];
  for (const candidate of [...new Set(candidates)].slice(0, 10)) {
    const found = await tryFeed(candidate).catch(() => null);
    if (found) {
      return {
        kind: "rss",
        url: found.finalUrl,
        name: found.parsed.title || hostOf(found.finalUrl),
        siteUrl: found.parsed.siteUrl ?? page.finalUrl,
        type: "independent",
        preview: describe(found.parsed),
      };
    }
  }
  throw new DiscoveryError("no_feed", "No feed found on that page. Try the link to its RSS or Atom feed.");
}
