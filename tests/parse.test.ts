import { describe, expect, it } from "vitest";
import { NotAFeedError, parseFeed } from "@/ingest/parse";
import { atom, rss } from "./helpers";

describe("parseFeed", () => {
  it("parses RSS 2.0 with CDATA, thumbnails and dates", () => {
    const feed = parseFeed(
      rss("Example News", [
        { title: "First story", link: "https://example.com/1", date: "2026-12-01T10:00:00Z", desc: "<p>Hello <b>there</b></p>", image: "https://img.example.com/1.jpg" },
        { title: "Second story", link: "https://example.com/2", date: "2026-12-01T09:00:00Z", desc: '<p><img src="https://img.example.com/2.png"/> body</p>' },
      ]),
    );
    expect(feed.title).toBe("Example News");
    expect(feed.siteUrl).toBe("https://example.com/");
    expect(feed.items).toHaveLength(2);
    expect(feed.items[0]).toMatchObject({ title: "First story", url: "https://example.com/1", imageUrl: "https://img.example.com/1.jpg", publishedAt: Date.parse("2026-12-01T10:00:00Z") });
    expect(feed.items[1].imageUrl).toBe("https://img.example.com/2.png");
  });

  it("parses Atom with alternate links", () => {
    const feed = parseFeed(atom("Atom Blog", [{ title: "Post", link: "https://blog.example.com/p", date: "2026-12-02T08:00:00Z", desc: "Summary" }]));
    expect(feed.title).toBe("Atom Blog");
    expect(feed.items[0]).toMatchObject({ url: "https://blog.example.com/p", guid: "https://blog.example.com/p", summary: "Summary" });
  });

  it("parses a YouTube channel feed", () => {
    const body = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
 <title>Some Channel</title>
 <entry>
  <id>yt:video:dQw4w9WgXcQ</id><yt:videoId>dQw4w9WgXcQ</yt:videoId>
  <title>A video title</title>
  <link rel="alternate" href="https://www.youtube.com/watch?v=dQw4w9WgXcQ"/>
  <published>2026-12-03T12:00:00+00:00</published>
  <media:group><media:title>A video title</media:title><media:thumbnail url="https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg" width="480" height="360"/><media:description>What this video is about.</media:description></media:group>
 </entry>
</feed>`;
    const item = parseFeed(body).items[0];
    expect(item.isVideo).toBe(true);
    expect(item.url).toBe("https://www.youtube.com/watch?v=dQw4w9WgXcQ");
    expect(item.imageUrl).toBe("https://i.ytimg.com/vi/dQw4w9WgXcQ/hqdefault.jpg");
    expect(item.summary).toBe("What this video is about.");
  });

  it("parses RSS 1.0 (RDF)", () => {
    const body = `<?xml version="1.0"?><rdf:RDF xmlns:rdf="http://www.w3.org/1999/02/22-rdf-syntax-ns#" xmlns="http://purl.org/rss/1.0/" xmlns:dc="http://purl.org/dc/elements/1.1/">
      <channel><title>RDF Feed</title><link>https://rdf.example.org/</link></channel>
      <item><title>RDF item</title><link>https://rdf.example.org/a</link><description>desc</description><dc:date>2026-12-04T00:00:00Z</dc:date></item></rdf:RDF>`;
    const feed = parseFeed(body);
    expect(feed.title).toBe("RDF Feed");
    expect(feed.items[0]).toMatchObject({ title: "RDF item", url: "https://rdf.example.org/a", publishedAt: Date.parse("2026-12-04T00:00:00Z") });
  });

  it("parses JSON Feed", () => {
    const body = JSON.stringify({
      version: "https://jsonfeed.org/version/1.1",
      title: "JSON Blog",
      home_page_url: "https://json.example.com",
      items: [{ id: "1", url: "https://json.example.com/1", title: "Hello JSON", summary: "s", date_published: "2026-12-05T00:00:00Z", authors: [{ name: "Ada" }] }],
    });
    const feed = parseFeed(body);
    expect(feed.title).toBe("JSON Blog");
    expect(feed.items[0]).toMatchObject({ title: "Hello JSON", author: "Ada" });
  });

  it("skips entries without a title or a valid link", () => {
    const feed = parseFeed(rss("X", [{ title: "", link: "https://e.com/1" }, { title: "No link", link: "not a url" }, { title: "Good", link: "https://e.com/3" }]));
    expect(feed.items.map((i) => i.title)).toEqual(["Good"]);
  });

  it("rejects HTML pages and garbage", () => {
    expect(() => parseFeed("<!DOCTYPE html><html><body>hi</body></html>")).toThrow(NotAFeedError);
    expect(() => parseFeed("just some text")).toThrow(NotAFeedError);
    expect(() => parseFeed('{"hello": "world"}')).toThrow(NotAFeedError);
  });
});
