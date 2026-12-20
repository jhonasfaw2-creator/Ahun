import { describe, expect, it } from "vitest";
import { layoutSpread } from "@/components/spread-line";
import { ago, countryName, plural, safeNext, sourceLabel, typeLabel } from "@/lib/format";

const H = 3_600_000;

describe("layoutSpread", () => {
  const now = 100 * H;

  it("puts the first outlet leftmost and orders the rest by time", async () => {
    const l = layoutSpread(
      [
        { name: "C", at: now - 1 * H },
        { name: "A", at: now - 6 * H },
        { name: "B", at: now - 3 * H },
      ],
      now,
    );
    expect(l.dots.map((d) => d.name)).toEqual(["A", "B", "C"]);
    expect(l.dots[0].first).toBe(true);
    expect(l.dots.filter((d) => d.first)).toHaveLength(1);
    expect(l.dots[0].x).toBeCloseTo(3);
    expect(l.dots[1].x).toBeGreaterThan(l.dots[0].x);
    expect(l.dots[2].x).toBeGreaterThan(l.dots[1].x);
  });

  it("keeps dots apart when several outlets publish in the same minute", async () => {
    const l = layoutSpread(Array.from({ length: 6 }, (_, i) => ({ name: `O${i}`, at: now - 5 * H })), now);
    for (let i = 1; i < l.dots.length; i++) expect(l.dots[i].x - l.dots[i - 1].x).toBeGreaterThanOrEqual(3.5);
  });

  it("never lets dots leave the line, even with many outlets", async () => {
    const l = layoutSpread(Array.from({ length: 60 }, (_, i) => ({ name: `O${i}`, at: now - 10 * H + i })), now);
    for (const d of l.dots) {
      expect(d.x).toBeGreaterThanOrEqual(3 - 1e-9);
      expect(d.x).toBeLessThanOrEqual(97 + 1e-9);
    }
    expect(l.nowX).toBeGreaterThanOrEqual(l.lastDotX);
  });

  it("ends the line at now, so a fresh story has a short line", async () => {
    const fresh = layoutSpread([{ name: "A", at: now - 5 * 60_000 }], now);
    expect(fresh.nowX).toBeLessThan(25);
    const old = layoutSpread([{ name: "A", at: now - 10 * H }, { name: "B", at: now - 9 * H }], now);
    expect(old.nowX).toBeCloseTo(97);
    expect(old.lastDotX).toBeLessThan(old.nowX);
  });

  it("handles a single outlet and no outlets", async () => {
    expect(layoutSpread([{ name: "A", at: now }], now).dots).toHaveLength(1);
    expect(layoutSpread([], now).dots).toHaveLength(0);
  });
});

describe("format helpers", () => {
  it("formats relative time and plurals", async () => {
    expect(ago(1000, 1000)).toBe("just now");
    expect(ago(0, 3 * H)).toBe("3h ago");
    expect(plural(1, "story", "stories")).toBe("1 story");
    expect(plural(3, "outlet")).toBe("3 outlets");
  });

  it("describes sources by country and type only", async () => {
    expect(countryName("GB")).toBe("United Kingdom");
    expect(countryName(null)).toBeNull();
    expect(typeLabel("public")).toBe("public broadcaster");
    expect(sourceLabel({ country: "ET", type: "independent" })).toBe("Ethiopia, independent");
    expect(sourceLabel({ country: null, type: "blog" })).toBe("blog");
  });

  it("only follows local paths after sign-in", async () => {
    expect(safeNext("/story/4?x=1")).toBe("/story/4?x=1");
    for (const bad of ["//evil.example", "https://evil.example", "/\\evil", "", null, undefined, "evil"]) expect(safeNext(bad)).toBe("/");
  });
});
