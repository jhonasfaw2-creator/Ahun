import { describe, expect, it } from "vitest";
import { canonicalizeUrl, cleanSummary, decodeEntities, stripHtml, stripSourceSuffix, titleTokens, truncate } from "@/lib/text";

describe("canonicalizeUrl", () => {
  it("drops tracking params, fragments, www and trailing slashes", () => {
    expect(canonicalizeUrl("https://www.Example.com/a/b/?utm_source=x&id=2&fbclid=zz#frag")).toBe("example.com/a/b?id=2");
  });
  it("treats http and https, amp and mobile hosts as the same article", () => {
    const a = canonicalizeUrl("http://example.com/story/1");
    expect(canonicalizeUrl("https://m.example.com/story/1/")).toBe(a);
    expect(canonicalizeUrl("https://example.com/story/1/amp")).toBe(a);
  });
  it("keeps meaningful query params in a stable order", () => {
    expect(canonicalizeUrl("https://x.com/watch?v=abc&t=5")).toBe(canonicalizeUrl("https://x.com/watch?t=5&v=abc"));
    expect(canonicalizeUrl("https://x.com/watch?v=abc")).not.toBe(canonicalizeUrl("https://x.com/watch?v=def"));
  });
});

describe("html helpers", () => {
  it("decodes named, decimal and hex entities", () => {
    expect(decodeEntities("Tom &amp; Jerry&#8217;s &#x2014; &hellip;")).toBe("Tom & Jerry’s — …");
  });
  it("leaves unknown entities alone", () => {
    expect(decodeEntities("&unknownthing; &#99999999;")).toBe("&unknownthing; &#99999999;");
  });
  it("strips tags, scripts and double-escaped markup", () => {
    expect(stripHtml("<p>Hello <b>world</b></p><script>alert(1)</script>")).toBe("Hello world");
    expect(stripHtml("&amp;lt;p&amp;gt;Escaped twice&amp;lt;/p&amp;gt;")).toBe("Escaped twice");
  });
  it("removes WordPress boilerplate and duplicate titles from summaries", () => {
    expect(cleanSummary("<p>Short intro.</p><p>The post Big news appeared first on Blog.</p>", "Big news")).toBe("Short intro.");
    expect(cleanSummary("Big news", "Big news")).toBe("");
  });
  it("truncates at a word boundary", () => {
    expect(truncate("one two three four five six seven", 20)).toBe("one two three four…");
    expect(truncate("short", 20)).toBe("short");
  });
});

describe("stripSourceSuffix", () => {
  it("removes a trailing outlet name", () => {
    expect(stripSourceSuffix("Parliament passes the new energy bill - BBC News")).toBe("Parliament passes the new energy bill");
    expect(stripSourceSuffix("Parliament passes the new energy bill | The Guardian")).toBe("Parliament passes the new energy bill");
  });
  it("keeps long trailing clauses and hyphenated words", () => {
    const t = "Wi-Fi 7 routers are finally here and they are fast";
    expect(stripSourceSuffix(t)).toBe(t);
    const u = "Minister resigns - after weeks of mounting pressure over the scandal";
    expect(stripSourceSuffix(u)).toBe(u);
  });
});

describe("titleTokens", () => {
  it("marks entities, stems plurals, drops stopwords and outlet suffixes", () => {
    const t = titleTokens("Apple unveils new M5 chips for the Mac - The Verge");
    expect(t).toContain("^m5");
    expect(t).toContain("^mac");
    expect(t).toContain("chip");
    expect(t).not.toContain("new");
    expect(t).not.toContain("the");
    expect(t).not.toContain("verge");
  });
  it("does not treat every word of a Title Case headline as an entity", () => {
    const t = titleTokens("Senate Passes Sweeping Climate Bill After Long Debate");
    expect(t.filter((x) => x.startsWith("^")).length).toBe(0);
  });
  it("ignores bare years", () => {
    expect(titleTokens("Budget for 2026 approved")).not.toContain("2026");
    expect(titleTokens("Budget for 2026 approved")).not.toContain("^2026");
  });
  it("handles non-latin scripts", () => {
    expect(titleTokens("የኢትዮጵያ ኢኮኖሚ ዕድገት አሳየ").length).toBeGreaterThan(2);
  });
});
