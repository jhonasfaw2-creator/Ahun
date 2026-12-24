import { describe, expect, it } from "vitest";
import { briefProgress, clampIndex, stepIndex, swipeIntent } from "@/brief/swipe";

const W = 360;

describe("clampIndex", () => {
  it("keeps the index inside the deck", () => {
    expect(clampIndex(-3, 4)).toBe(0);
    expect(clampIndex(9, 4)).toBe(3);
    expect(clampIndex(2, 4)).toBe(2);
  });
  it("rounds fractions and survives an empty deck", () => {
    expect(clampIndex(1.6, 4)).toBe(2);
    expect(clampIndex(3, 0)).toBe(0);
    expect(clampIndex(Number.NaN, 4)).toBe(0);
  });
});

describe("stepIndex", () => {
  it("moves one slide and stops at both ends", () => {
    expect(stepIndex(1, 1, 4)).toBe(2);
    expect(stepIndex(0, -1, 4)).toBe(0);
    expect(stepIndex(3, 1, 4)).toBe(3);
  });
});

describe("briefProgress", () => {
  it("counts from 1 and fills as you move", () => {
    expect(briefProgress(0, 4)).toEqual({ position: 1, total: 4, fraction: 0 });
    expect(briefProgress(3, 4)).toEqual({ position: 4, total: 4, fraction: 1 });
    expect(briefProgress(1, 4).fraction).toBeCloseTo(1 / 3);
  });
  it("treats a single card as finished and an empty deck as nothing", () => {
    expect(briefProgress(0, 1)).toEqual({ position: 1, total: 1, fraction: 1 });
    expect(briefProgress(0, 0)).toEqual({ position: 0, total: 0, fraction: 0 });
  });
});

describe("swipeIntent", () => {
  it("turns the page on a long horizontal drag", () => {
    expect(swipeIntent(-W * 0.3, 4, W)).toBe("next");
    expect(swipeIntent(W * 0.3, -4, W)).toBe("prev");
  });
  it("ignores wobbles and vertical scrolls", () => {
    expect(swipeIntent(-W * 0.1, 2, W)).toBeNull();
    expect(swipeIntent(-30, 90, W)).toBeNull();
    expect(swipeIntent(Number.NaN, 0, W)).toBeNull();
  });
  it("still turns on a short but decisive drag on a narrow screen", () => {
    expect(swipeIntent(-30, 0, 90)).toBe("next");
  });
  it("caps the distance needed on a wide screen", () => {
    expect(swipeIntent(-100, 0, 700)).toBe("next");
    expect(swipeIntent(-90, 0, 700)).toBeNull();
  });
});
