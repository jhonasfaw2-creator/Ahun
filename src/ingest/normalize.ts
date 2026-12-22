import type { Source } from "@/db/schema";
import type { RawItem } from "@/ingest/parse";
import { canonicalizeUrl, cleanSummary, cleanTitle, isHttpUrl, titleTokens, truncate } from "@/lib/text";

export const MAX_ITEM_AGE_MS = 14 * 24 * 60 * 60 * 1000;
const FUTURE_SLACK_MS = 10 * 60 * 1000;

export interface NewItemRow {
  sourceId: number;
  topicId: string;
  guid: string;
  url: string;
  canonicalUrl: string;
  commentsUrl: string | null;
  title: string;
  tokens: string;
  language: string;
  country: string | null; // ISO 3166-1 alpha-2, derived from source
  summary: string;
  author: string | null;
  imageUrl: string | null;
  isVideo: boolean;
  points: number;
  publishedAt: number;
  fetchedAt: number;
}

/** Turn a parsed feed entry into a database row, or null when it should be skipped. */
export function toItemRow(raw: RawItem, source: Pick<Source, "id" | "topicId" | "kind" | "country">, now: number): NewItemRow | null {
  const title = truncate(cleanTitle(raw.title), 300);
  if (title.length < 4 || !isHttpUrl(raw.url)) return null;

  let publishedAt = raw.publishedAt ?? now;
  if (!Number.isFinite(publishedAt)) publishedAt = now;
  if (publishedAt > now + FUTURE_SLACK_MS) publishedAt = now;
  if (publishedAt > now) publishedAt = now;
  if (now - publishedAt > MAX_ITEM_AGE_MS) return null;

  const isVideo = Boolean(raw.isVideo) || source.kind === "youtube";
  let summary = cleanSummary(raw.summary ?? "", title);
  if (isVideo) summary = truncate(summary, 280);

  return {
    sourceId: source.id,
    topicId: source.topicId,
    guid: (raw.guid || raw.url).slice(0, 500),
    url: raw.url,
    canonicalUrl: canonicalizeUrl(raw.url),
    commentsUrl: raw.commentsUrl && isHttpUrl(raw.commentsUrl) ? raw.commentsUrl : null,
    title,
    tokens: titleTokens(title).join(" "),
    language: "und", // filled by assignItemLanguages during ingest
    country: source.country,
    summary,
    author: raw.author ? truncate(cleanTitle(raw.author), 80) : null,
    imageUrl: raw.imageUrl && isHttpUrl(raw.imageUrl) ? raw.imageUrl : null,
    isVideo,
    points: Math.max(0, Math.round(raw.points ?? 0)),
    publishedAt,
    fetchedAt: now,
  };
}
