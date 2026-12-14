import http from "node:http";
import type { AddressInfo } from "node:net";

export interface FeedItem {
  title: string;
  link: string;
  date?: Date | string;
  desc?: string;
  guid?: string;
  image?: string;
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export function rss(title: string, items: FeedItem[]): string {
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:media="http://search.yahoo.com/mrss/" xmlns:dc="http://purl.org/dc/elements/1.1/" xmlns:content="http://purl.org/rss/1.0/modules/content/">
<channel><title>${esc(title)}</title><link>https://example.com/</link>
${items
  .map(
    (i) => `<item>
<title>${esc(i.title)}</title>
<link>${esc(i.link)}</link>
<guid isPermaLink="false">${esc(i.guid ?? i.link)}</guid>
${i.date ? `<pubDate>${new Date(i.date).toUTCString()}</pubDate>` : ""}
<description><![CDATA[${i.desc ?? ""}]]></description>
${i.image ? `<media:thumbnail url="${esc(i.image)}"/>` : ""}
</item>`,
  )
  .join("\n")}
</channel></rss>`;
}

export function atom(title: string, items: FeedItem[]): string {
  return `<?xml version="1.0" encoding="utf-8"?>
<feed xmlns="http://www.w3.org/2005/Atom"><title>${esc(title)}</title><link href="https://example.com/" rel="alternate"/>
${items
  .map(
    (i) => `<entry><title>${esc(i.title)}</title><link rel="alternate" href="${esc(i.link)}"/><id>${esc(i.guid ?? i.link)}</id>
${i.date ? `<updated>${new Date(i.date).toISOString()}</updated>` : ""}<summary>${esc(i.desc ?? "")}</summary></entry>`,
  )
  .join("\n")}
</feed>`;
}

type Handler = (req: http.IncomingMessage, res: http.ServerResponse) => void;

export interface TestServer {
  url: string;
  hits: Map<string, number>;
  close: () => Promise<void>;
}

/** A throwaway HTTP server. Routes map a path to a body string or a handler. */
export async function startServer(routes: Record<string, string | Handler>, contentTypes: Record<string, string> = {}): Promise<TestServer> {
  const hits = new Map<string, number>();
  const server = http.createServer((req, res) => {
    const path = (req.url ?? "/").split("?")[0];
    hits.set(path, (hits.get(path) ?? 0) + 1);
    const route = routes[path];
    if (route === undefined) {
      res.writeHead(404).end("not found");
      return;
    }
    if (typeof route === "function") return route(req, res);
    const type = contentTypes[path] ?? (route.trimStart().startsWith("<?xml") || route.includes("<rss") ? "application/xml" : route.startsWith("{") ? "application/json" : "text/html");
    res.writeHead(200, { "content-type": type }).end(route);
  });
  await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve));
  const { port } = server.address() as AddressInfo;
  return {
    url: `http://127.0.0.1:${port}`,
    hits,
    close: () => new Promise<void>((resolve) => server.close(() => resolve())),
  };
}

export const hoursAgo = (h: number, now = Date.now()) => new Date(now - h * 3_600_000);
