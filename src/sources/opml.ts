import { XMLParser } from "fast-xml-parser";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { sources, topics, userSources, userTopics } from "@/db/schema";
import { cleanTitle, isHttpUrl } from "@/lib/text";

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** Export every source, grouped by topic, as OPML 2.0. */
export async function buildOpml(db: Db, now = new Date()): Promise<string> {
  const allTopics = await db.select().from(topics).orderBy(topics.position);
  const allSources = await db.select().from(sources).orderBy(sources.id);
  const groups = allTopics
    .map((t) => {
      const list = allSources.filter((s) => s.topicId === t.id);
      if (!list.length) return "";
      const lines = list.map((s) => {
        const attrs = [`type="rss"`, `text="${esc(s.name)}"`, `title="${esc(s.name)}"`, `xmlUrl="${esc(s.url)}"`];
        if (s.siteUrl) attrs.push(`htmlUrl="${esc(s.siteUrl)}"`);
        return `      <outline ${attrs.join(" ")}/>`;
      });
      return `    <outline text="${esc(t.name)}" title="${esc(t.name)}">\n${lines.join("\n")}\n    </outline>`;
    })
    .filter(Boolean);
  return `<?xml version="1.0" encoding="UTF-8"?>
<opml version="2.0">
  <head>
    <title>Ahun sources</title>
    <dateCreated>${now.toUTCString()}</dateCreated>
  </head>
  <body>
${groups.join("\n")}
  </body>
</opml>
`;
}

export interface OpmlEntry {
  title: string;
  xmlUrl: string;
  htmlUrl?: string;
}

const parser = new XMLParser({
  ignoreAttributes: false,
  attributeNamePrefix: "@_",
  parseAttributeValue: false,
  isArray: (name) => name === "outline",
});

/** Collect every outline that has an xmlUrl, however deeply nested. */
export function parseOpml(text: string): OpmlEntry[] {
  let doc: { opml?: { body?: { outline?: unknown[] } } };
  try {
    doc = parser.parse(text) as typeof doc;
  } catch {
    throw new Error("That file is not valid OPML.");
  }
  if (!doc.opml?.body) throw new Error("That file is not valid OPML.");

  const out: OpmlEntry[] = [];
  const walk = (nodes: unknown[] | undefined) => {
    for (const n of nodes ?? []) {
      const o = n as Record<string, unknown>;
      const xmlUrl = typeof o["@_xmlUrl"] === "string" ? (o["@_xmlUrl"] as string) : "";
      if (xmlUrl && isHttpUrl(xmlUrl)) {
        const title = cleanTitle(String(o["@_title"] ?? o["@_text"] ?? xmlUrl));
        out.push({ title, xmlUrl, htmlUrl: typeof o["@_htmlUrl"] === "string" ? (o["@_htmlUrl"] as string) : undefined });
      }
      if (Array.isArray(o.outline)) walk(o.outline);
    }
  };
  walk(doc.opml.body.outline);
  return out.slice(0, 500);
}

export interface ImportResult {
  added: number;
  skipped: number;
  sourceIds: number[];
}

/** Add every feed in an OPML file to one topic for this user. Existing URLs are skipped. */
export async function importOpml(db: Db, userId: string, text: string, topicId: string, now = Date.now()): Promise<ImportResult> {
  const entries = parseOpml(text);
  const result: ImportResult = { added: 0, skipped: 0, sourceIds: [] };
  const [topic] = await db.select().from(topics).where(eq(topics.id, topicId)).limit(1);
  if (!topic) throw new Error("Unknown topic.");

  await db.transaction(async (tx) => {
    for (const e of entries) {
      const host = new URL(e.xmlUrl).hostname;
      const kind = /youtube\.com$/i.test(host) && e.xmlUrl.includes("/feeds/videos.xml") ? "youtube" : /reddit\.com$/i.test(host) ? "reddit" : "rss";
      const [row] = await tx
        .insert(sources)
        .values({
          topicId,
          kind,
          name: e.title.slice(0, 120),
          url: e.xmlUrl,
          siteUrl: e.htmlUrl && isHttpUrl(e.htmlUrl) ? e.htmlUrl : null,
          type: kind === "youtube" ? "video" : kind === "reddit" ? "community" : "independent",
          addedBy: userId,
          createdAt: now,
        })
        .onConflictDoNothing()
        .returning({ id: sources.id });
      if (row) {
        result.added += 1;
        result.sourceIds.push(row.id);
        await tx.insert(userSources).values({ userId, sourceId: row.id, enabled: true, weight: 1 }).onConflictDoNothing();
      } else {
        result.skipped += 1;
      }
    }
    if (result.added) {
      await tx
        .insert(userTopics)
        .values({ userId, topicId, enabled: true, boost: 1 })
        .onConflictDoUpdate({ target: [userTopics.userId, userTopics.topicId], set: { enabled: true } });
    }
  });
  return result;
}
