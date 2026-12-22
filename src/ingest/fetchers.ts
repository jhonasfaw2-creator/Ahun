import type { Source } from "@/db/schema";
import { parseFeed, NotAFeedError, type RawItem } from "@/ingest/parse";
import { safeFetch } from "@/ingest/safe-fetch";
import { hostOf, isHttpUrl } from "@/lib/text";

export interface FetchedSource {
  notModified: boolean;
  items: RawItem[];
  etag?: string | null;
  lastModified?: string | null;
  title?: string;
}

const MAX_ITEMS_PER_FEED = 60;

function sourceConfig(source: Pick<Source, "config">): Record<string, unknown> {
  try {
    return JSON.parse(source.config) as Record<string, unknown>;
  } catch {
    return {};
  }
}

/** Hacker News front page through the Algolia API (one request instead of sixty). */
async function fetchHackerNews(source: Source): Promise<FetchedSource> {
  const res = await safeFetch(source.url, { headers: { accept: "application/json" } });
  let json: { hits?: Array<Record<string, unknown>> };
  try {
    json = JSON.parse(res.body) as typeof json;
  } catch {
    throw new NotAFeedError("Hacker News returned something that is not JSON");
  }
  const minPoints = Number(sourceConfig(source).minPoints ?? 0);
  const items: RawItem[] = [];
  for (const hit of json.hits ?? []) {
    const id = String(hit.objectID ?? "");
    const title = String(hit.title ?? hit.story_title ?? "");
    const points = Number(hit.points ?? 0);
    if (!id || !title || points < minPoints) continue;
    const comments = Number(hit.num_comments ?? 0);
    const discussion = `https://news.ycombinator.com/item?id=${id}`;
    const url = typeof hit.url === "string" && isHttpUrl(hit.url) ? hit.url : discussion;
    items.push({
      guid: id,
      url,
      title,
      summary: `${points} points and ${comments} comments on Hacker News.`,
      author: typeof hit.author === "string" ? hit.author : undefined,
      publishedAt: Number(hit.created_at_i) ? Number(hit.created_at_i) * 1000 : undefined,
      points,
      commentsUrl: discussion,
    });
  }
  return { notModified: false, items: items.slice(0, MAX_ITEMS_PER_FEED) };
}

/** GDELT global news feed fetcher. pulls the GDELT event/API RSS list. */
async function fetchGDELT(source: Source): Promise<FetchedSource> {
  const url = "https://api.gdeltproject.org/api/v2/doc/doc?queries=THEME:news&mode=Artlist&lang=en-US&format=rss";
  const res = await safeFetch(url, { headers: { accept: "application/rss+xml" } });
  if (res.notModified) return { notModified: true, items: [] };
  const parsed = parseFeed(res.body);
  const items: RawItem[] = (parsed.items ?? [])
    .slice()
    .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0))
    .slice(0, MAX_ITEMS_PER_FEED);
  return { notModified: false, items, etag: res.etag, lastModified: res.lastModified, title: parsed.title };
}

/** Telegram public channel posts fetcher. pulls the Telegram post HTML and extracts the linked article. */
async function fetchTelegram(source: Source): Promise<FetchedSource> {
  const url = source.url;
  const res = await safeFetch(url, { headers: { "accept-language": "en" } });
  if (res.notModified) return { notModified: true, items: [] };
  const html = res.body;
  const items: RawItem[] = [];
  // Extract article URLs from <a> tags in the post body
  const matches = html.match(/<a[^>]+href=["']([^"']+)["'][^>]*>([^<]+)<\/a>/gi) || [];
  for (const m of matches) {
    const linkMatch = m.match(/href=["']([^"']+)["']/);
    const titleMatch = m.match(/>([^<]+)</);
    if (linkMatch && titleMatch) {
      const link = linkMatch[1];
      if (isHttpUrl(link)) {
        const guid = (crypto.randomUUID() ?? `telegram-${Date.now()}-${Math.random().toString(36).slice(2)}`);
  items.push({
          guid,
          url: link,
          title: titleMatch[1],
          summary: "",
          author: undefined,
          imageUrl: undefined,
          isVideo: false,
          points: 0,
          publishedAt: Date.now(),
          commentsUrl: undefined,
        });
      }
    }
  }
  return { notModified: false, items: items.slice(0, MAX_ITEMS_PER_FEED) };
}

/** Bluesky feed fetcher. pulls posts from a Bluesky profile/rss feed. */
async function fetchBluesky(source: Source): Promise<FetchedSource> {
  const url = source.url;
  const res = await safeFetch(url, { headers: { "accept": "application/rss+xml" } });
  if (res.notModified) return { notModified: true, items: [] };
  const parsed = parseFeed(res.body);
  const items: RawItem[] = (parsed.items ?? [])
    .slice()
    .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0))
    .slice(0, MAX_ITEMS_PER_FEED);
  return { notModified: false, items, etag: res.etag, lastModified: res.lastModified, title: parsed.title };
}

/** Mastodon feed fetcher. pulls posts from a Mastodon instance timeline. */
async function fetchMastodon(source: Source): Promise<FetchedSource> {
  const url = source.url;
  const res = await safeFetch(url, { headers: { "accept": "application/rss+xml" } });
  if (res.notModified) return { notModified: true, items: [] };
  const parsed = parseFeed(res.body);
  const items: RawItem[] = (parsed.items ?? [])
    .slice()
    .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0))
    .slice(0, MAX_ITEMS_PER_FEED);
  return { notModified: false, items, etag: res.etag, lastModified: res.lastModified, title: parsed.title };
}

/** Reddit posts usually link to an article; use that link so it clusters with the real story. */
function redditPostProcess(items: RawItem[]): RawItem[] {
  return items.map((item) => {
    const m = item.html?.match(/<a[^>]+href=["']([^"']+)["'][^>]*>\s*\[link\]\s*<\/a>/i);
    const external = m?.[1]?.replace(/&amp;/g, "&");
    if (external && isHttpUrl(external) && !/(^|\.)reddit\.com$|(^|\.)redd\.it$/i.test(hostOf(external))) {
      return { ...item, url: external, commentsUrl: item.url };
    }
    return { ...item, commentsUrl: item.url };
  });
}

export async function fetchSource(source: Source): Promise<FetchedSource> {
  if (source.kind === "hackernews") return fetchHackerNews(source);
  if (source.kind === "gdelt") return fetchGDELT(source);
  if (source.kind === "telegram") return fetchTelegram(source);
  if (source.kind === "bluesky") return fetchBluesky(source);
  if (source.kind === "mastodon") return fetchMastodon(source);

  const headers: Record<string, string> = {};
  if (source.etag) headers["if-none-match"] = source.etag;
  if (source.lastModified) headers["if-modified-since"] = source.lastModified;

  const res = await safeFetch(source.url, { headers });
  if (res.notModified) return { notModified: true, items: [] };

  const parsed = parseFeed(res.body);
  let items = parsed.items
    .slice()
    .sort((a, b) => (b.publishedAt ?? 0) - (a.publishedAt ?? 0))
    .slice(0, MAX_ITEMS_PER_FEED);
  if (source.kind === "reddit") items = redditPostProcess(items);

  return { notModified: false, items, etag: res.etag, lastModified: res.lastModified, title: parsed.title };
}
