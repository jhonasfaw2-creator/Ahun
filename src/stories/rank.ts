const HOUR = 60 * 60 * 1000;

export interface RankInput {
  firstAt: number;
  lastAt: number;
  coverage: number;
  maxPoints: number;
}

export const HALF_LIFE_HOURS = 14;

/** 1 for something that just happened, 0.5 after one half-life. Updates keep a story alive a little longer. */
export function freshness(s: Pick<RankInput, "firstAt" | "lastAt">, now: number, halfLifeHours = HALF_LIFE_HOURS): number {
  const ageFirst = Math.max(0, now - s.firstAt) / HOUR;
  const ageLast = Math.max(0, now - s.lastAt) / HOUR;
  return 0.5 ** ((0.6 * ageFirst + 0.4 * ageLast) / halfLifeHours);
}

/**
 * Base importance of a story:
 *  - coverage: more (and more trusted) outlets covering it means it matters more, with diminishing returns
 *  - engagement: Hacker News points, on a log scale
 *  - freshness: exponential decay
 */
export function baseScore(s: RankInput, now: number): number {
  const coverageTerm = 1 + 1.2 * Math.log(Math.max(1, s.coverage));
  const engagementTerm = 0.8 * Math.log10(1 + Math.max(0, s.maxPoints));
  return (coverageTerm + engagementTerm) * freshness(s, now);
}
