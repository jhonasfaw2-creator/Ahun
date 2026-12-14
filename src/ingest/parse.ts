import { XMLParser } from "fast-xml-parser";
import { firstImageUrl, isHttpUrl } from "@/lib/text";

export interface RawItem {
  guid: string;
  url: string;
  title: string;
  summary?: string;
  author?: string;
  imageUrl?: string;
  publishedAt?: number;
  isVideo?: boolean;
  points?: number;
  commentsUrl?: string;
  /** Original HTML, only used by source-specific post-processing. */
  html?: string;
}

export interface ParsedFeed {
  title: string;
  siteUrl?: string;
  items: RawItem[];
}

export class NotAFeedError extends Error {
  constructor(message = "This address is not an RSS, Atom or JSON feed") {
    super(message);
    this.name = "NotAFeedError";
  }
}

const ARRAY_TAGS = new Set(["item", "entry", "link", "category", "enclosure", "media:thumbnail", "media:content"]);

const xml = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  textNodeName: "#text",
  parseTagValue: false,
  parseAttributeValue: false,
  trimValues: true,
  processEntities: true,
  isArray: (name) => ARRAY_TAGS.has(name),
});

type Node = Record<string, unknown>;

/** Text of an XML node: handles plain strings, {#text}, arrays and numbers. */
function text(v: unknown): string {
  if (v == null) return "";
  if (typeof v === "string") return v.trim();
  if (typeof v === "number") return String(v);
  if (Array.isArray(v)) {
    for (const x of v) {
      const t = text(x);
      if (t) return t;
    }
    return "";
  }
  if (typeof v === "object") return text((v as Node)["#text"]);
  return "";
}

function attr(v: unknown, name: string): string {
  if (Array.isArray(v)) {
    for (const x of v) {
      const a = attr(x, name);
      if (a) return a;
    }
    return "";
  }
  if (v && typeof v === "object") return text((v as Node)[`@_${name}`]);
  return "";
}

/** Pick the human-facing link from RSS <link> text or Atom <link href rel> elements. */
function linkOf(v: unknown): string {
  const list = Array.isArray(v) ? v : [v];
  let fallback = "";
  for (const entry of list) {
    if (typeof entry === "string") {
      if (entry.trim()) return entry.trim();
      continue;
    }
    if (!entry || typeof entry !== "object") continue;
    const e = entry as Node;
    const href = text(e["@_href"]);
    const rel = text(e["@_rel"]);
    const t = text(e["#text"]);
    if (href && (!rel || rel === "alternate")) return href;
    if (href && !fallback && rel !== "self" && rel !== "replies" && rel !== "edit" && rel !== "enclosure") fallback = href;
    if (!href && t) return t;
  }
  return fallback;
}

function parseDate(...values: unknown[]): number | undefined {
  for (const v of values) {
    const s = text(v);
    if (!s) continue;
    const ms = Date.parse(s);
    if (Number.isFinite(ms)) return ms;
  }
  return undefined;
}

function authorOf(it: Node): string | undefined {
  const a = it["dc:creator"] ?? it.author ?? it["itunes:author"];
  if (a && typeof a === "object" && !Array.isArray(a)) return text((a as Node).name) || undefined;
  return text(a) || undefined;
}

function imageOf(it: Node, html: string): string | undefined {
  const thumb = attr(it["media:thumbnail"], "url") || attr((it["media:group"] as Node | undefined)?.["media:thumbnail"], "url");
  if (isHttpUrl(thumb)) return thumb;

  const contents = (it["media:content"] ?? (it["media:group"] as Node | undefined)?.["media:content"]) as unknown;
  for (const c of Array.isArray(contents) ? contents : contents ? [contents] : []) {
    const url = attr(c, "url");
    const medium = attr(c, "medium");
    const type = attr(c, "type");
    if (isHttpUrl(url) && (medium === "image" || type.startsWith("image/") || /\.(jpe?g|png|webp|gif)(\?|$)/i.test(url))) return url;
  }
  for (const enc of Array.isArray(it.enclosure) ? it.enclosure : []) {
    const url = attr(enc, "url");
    if (isHttpUrl(url) && attr(enc, "type").startsWith("image/")) return url;
  }
  const img = firstImageUrl(html);
  return isHttpUrl(img) ? img : undefined;
}

function mapEntry(it: Node): RawItem | null {
  const title = text(it.title);
  const videoId = text(it["yt:videoId"]);
  let url = linkOf(it.link) || (videoId ? `https://www.youtube.com/watch?v=${videoId}` : "");
  const guid = text(it.guid) || text(it.id) || url;
  if (!url && isHttpUrl(guid)) url = guid;
  if (!title || !isHttpUrl(url)) return null;

  const group = (it["media:group"] as Node | undefined) ?? {};
  const html =
    text(it["content:encoded"]) || text(it.content) || text(it.description) || text(it.summary) || text(group["media:description"]) || text(it["media:description"]);
  const summary = text(it.description) || text(it.summary) || text(group["media:description"]) || text(it["content:encoded"]) || text(it.content);

  return {
    guid: guid || url,
    url,
    title,
    summary,
    author: authorOf(it),
    imageUrl: imageOf(it, html),
    publishedAt: parseDate(it.pubDate, it["dc:date"], it.published, it.updated, it.date),
    isVideo: Boolean(videoId),
    html,
  };
}

function mapJsonFeed(json: Node): ParsedFeed {
  const items: RawItem[] = [];
  for (const raw of (Array.isArray(json.items) ? json.items : []) as Node[]) {
    const url = text(raw.url) || text(raw.external_url);
    const title = text(raw.title) || text(raw.summary).slice(0, 120);
    if (!title || !isHttpUrl(url)) continue;
    const authors = (raw.authors as Node[] | undefined) ?? [];
    items.push({
      guid: text(raw.id) || url,
      url,
      title,
      summary: text(raw.summary) || text(raw.content_text) || text(raw.content_html),
      author: text(authors[0]?.name) || text((raw.author as Node | undefined)?.name) || undefined,
      imageUrl: isHttpUrl(text(raw.image)) ? text(raw.image) : undefined,
      publishedAt: parseDate(raw.date_published, raw.date_modified),
      html: text(raw.content_html),
    });
  }
  return { title: text(json.title), siteUrl: text(json.home_page_url) || undefined, items };
}

/** Parse RSS 2.0, RSS 1.0 (RDF), Atom or JSON Feed. Throws NotAFeedError for anything else. */
export function parseFeed(body: string): ParsedFeed {
  const head = body.trimStart().slice(0, 600).toLowerCase();
  if (head.startsWith("{")) {
    try {
      const json = JSON.parse(body) as Node;
      if (Array.isArray(json.items) && text(json.version).includes("jsonfeed")) return mapJsonFeed(json);
    } catch {
      /* fall through */
    }
    throw new NotAFeedError();
  }
  if (head.startsWith("<!doctype html") || head.includes("<html")) throw new NotAFeedError("That address is a web page, not a feed");

  let doc: Node;
  try {
    doc = xml.parse(body) as Node;
  } catch {
    throw new NotAFeedError("The feed could not be read (invalid XML)");
  }

  const rss = doc.rss as Node | undefined;
  const channel = (rss?.channel ?? undefined) as Node | undefined;
  const atom = doc.feed as Node | undefined;
  const rdf = doc["rdf:RDF"] as Node | undefined;

  let title = "";
  let siteUrl: string | undefined;
  let entries: Node[] = [];

  if (channel) {
    title = text(channel.title);
    siteUrl = linkOf(channel.link) || undefined;
    entries = (channel.item as Node[] | undefined) ?? [];
  } else if (atom) {
    title = text(atom.title);
    siteUrl = linkOf(atom.link) || undefined;
    entries = (atom.entry as Node[] | undefined) ?? [];
  } else if (rdf) {
    title = text((rdf.channel as Node | undefined)?.title);
    siteUrl = linkOf((rdf.channel as Node | undefined)?.link) || undefined;
    entries = (rdf.item as Node[] | undefined) ?? [];
  } else {
    throw new NotAFeedError();
  }

  const items = entries.map(mapEntry).filter((x): x is RawItem => x !== null);
  return { title, siteUrl, items };
}
