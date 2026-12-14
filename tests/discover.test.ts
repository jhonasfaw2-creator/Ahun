import { afterEach, describe, expect, it } from "vitest";
import { DiscoveryError, discoverSource, findAlternateFeeds, planDiscovery } from "@/ingest/discover";
import { atom, rss, startServer, type TestServer } from "./helpers";

describe("planDiscovery", () => {
  it("recognises subreddits in several forms", () => {
    for (const input of ["r/technology", "/r/technology/", "https://www.reddit.com/r/technology/comments/abc/x", "https://old.reddit.com/r/technology"]) {
      expect(planDiscovery(input)).toMatchObject({ plan: "feed", kind: "reddit", url: "https://www.reddit.com/r/technology/top/.rss?t=day" });
    }
  });
  it("recognises YouTube channel ids, playlists, feeds and handles", () => {
    expect(planDiscovery("https://www.youtube.com/channel/UCsBjURrPoezykLs9EqgamOA")).toMatchObject({
      plan: "feed",
      kind: "youtube",
      url: "https://www.youtube.com/feeds/videos.xml?channel_id=UCsBjURrPoezykLs9EqgamOA",
    });
    expect(planDiscovery("https://www.youtube.com/playlist?list=PL123")).toMatchObject({ plan: "feed", url: "https://www.youtube.com/feeds/videos.xml?playlist_id=PL123" });
    expect(planDiscovery("youtube.com/feeds/videos.xml?channel_id=UCsBjURrPoezykLs9EqgamOA")).toMatchObject({ plan: "feed", kind: "youtube" });
    expect(planDiscovery("https://www.youtube.com/@Fireship")).toMatchObject({ plan: "youtube-lookup" });
  });
  it("recognises Hacker News, Bluesky and Mastodon profiles", () => {
    expect(planDiscovery("https://news.ycombinator.com/")).toEqual({ plan: "hackernews" });
    expect(planDiscovery("https://bsky.app/profile/someone.bsky.social")).toMatchObject({ plan: "feed", url: "https://bsky.app/profile/someone.bsky.social/rss" });
    expect(planDiscovery("https://mastodon.social/@gargron")).toMatchObject({ plan: "mastodon", path: "/@gargron" });
  });
  it("treats everything else as a website, adding https when missing", () => {
    expect(planDiscovery("example.com/blog")).toEqual({ plan: "generic", url: "https://example.com/blog" });
  });
  it("rejects empty input and unsupported schemes", () => {
    expect(() => planDiscovery("   ")).toThrow(DiscoveryError);
    expect(() => planDiscovery("ftp://example.com")).toThrow(DiscoveryError);
  });
});

describe("findAlternateFeeds", () => {
  it("resolves relative hrefs, ignores stylesheets and prefers RSS/Atom over JSON", () => {
    const html = `<head>
      <link rel="stylesheet" href="/a.css">
      <link rel="alternate" type="application/feed+json" href="/feed.json">
      <link rel="alternate" type="application/atom+xml" title="Atom" href="/atom.xml?x=1&amp;y=2">
      <link href="/comments.xml" type="application/rss+xml" rel="alternate">
    </head>`;
    expect(findAlternateFeeds(html, "https://site.test/blog/")).toEqual([
      "https://site.test/atom.xml?x=1&y=2",
      "https://site.test/comments.xml",
      "https://site.test/feed.json",
    ]);
  });
});

describe("discoverSource against a local site", () => {
  let server: TestServer;
  afterEach(async () => server.close());

  it("accepts a feed address directly", async () => {
    server = await startServer({ "/feed": rss("Direct Feed", [{ title: "Hello world", link: "https://x.test/1", date: new Date() }]) });
    const d = await discoverSource(`${server.url}/feed`);
    expect(d).toMatchObject({ kind: "rss", name: "Direct Feed", url: `${server.url}/feed`, preview: { count: 1, latestTitle: "Hello world" } });
  });

  it("finds the feed advertised in a page's <link rel=alternate>", async () => {
    server = await startServer({
      "/": `<html><head><title>Blog</title><link rel="alternate" type="application/atom+xml" href="/posts.atom"></head><body>hi</body></html>`,
      "/posts.atom": atom("Blog Posts", [{ title: "Post one", link: "https://blog.test/1", date: new Date() }]),
    });
    const d = await discoverSource(server.url);
    expect(d.url).toBe(`${server.url}/posts.atom`);
    expect(d.name).toBe("Blog Posts");
  });

  it("falls back to common feed paths", async () => {
    server = await startServer({
      "/": "<html><body>no link tag here</body></html>",
      "/feed.xml": rss("Hidden Feed", [{ title: "Found me", link: "https://x.test/2", date: new Date() }]),
    });
    expect((await discoverSource(server.url)).url).toBe(`${server.url}/feed.xml`);
  });

  it("explains when there is no feed", async () => {
    server = await startServer({ "/": "<html><body>nothing</body></html>" });
    await expect(discoverSource(server.url)).rejects.toThrow(/No feed found/);
  });

  it("explains when the address cannot be opened", async () => {
    server = await startServer({});
    await expect(discoverSource(`${server.url}/missing`)).rejects.toThrow(/Could not open that address/);
  });
});
