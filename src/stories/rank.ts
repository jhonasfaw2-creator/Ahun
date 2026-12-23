const HOUR = 60 * 60 * 1000;

export interface RankInput {
  firstAt: number;
  lastAt: number;
  coverage: number;
  maxPoints: number;
  /** Trend boost: 1.0 = no boost, >1.0 = trending, <1.0 = fading */
  trendBoost?: number;
  /** Rising velocity: 0 = not rising, 1+ = gaining new outlets within 10-min windows */
  risingVelocity?: number;
  /** Rising at: timestamp when story started rising (ms since epoch), null if not rising */
  risingAt?: number;
  /** Story language code (ISO 639-1), e.g. "en", "am", "und" */
  language?: string;
  /** Source country code (ISO 3166-1 alpha-2), e.g. "US", "ET", null if unknown */
  country?: string;
}

/** User's locale for language/country matching */
export interface UserLocale {
  language: string; // ISO 639-1, e.g. "en" or "am"
  country: string | null; // ISO 3166-1 alpha-2, e.g. "ET" or null
}

/** 1 for something that just happened, 0.5 after one half-life. Updates keep a story alive a little longer. */
export function freshness(s: Pick<RankInput, "firstAt" | "lastAt">, now: number, halfLifeHours = 14): number {
  const ageFirst = Math.max(0, now - s.firstAt) / HOUR;
  const ageLast = Math.max(0, now - s.lastAt) / HOUR;
  return 0.5 ** ((0.6 * ageFirst + 0.4 * ageLast) / halfLifeHours);
}

/**
 * Velocity boost: stories gaining new outlets quickly get a boost.
 * risingVelocity of 1 means at least one new outlet within 10 minutes.
 * Higher values indicate faster rising.
 */
export function velocityBoost(now: number, risingVelocity?: number, risingAt?: number): number {
  if (risingVelocity == null || risingVelocity <= 0) return 1.0;
  // If rising within the last 10 minutes, give a boost
  const tenMinMs = 10 * 60 * 1000;
  const ageSinceRising = now - (risingAt ?? now);
  const isRecentlyRising = ageSinceRising >= 0 && ageSinceRising <= tenMinMs;
  // Base boost for rising, decay over the 10-min window
  const base = isRecentlyRising ? 1.5 : 1.1;
  return Math.min(base, 2.0);
}

/**
 * Language boost: stories in the user's language get a boost.
 * Prefers user's interface language when story language is unknown.
 * @param language Story language code (ISO 639-1), optional if relying on userLocale only
 * @param userLocale User's locale { language, country }
 */
export function languageBoost(language?: string, userLocale?: UserLocale): number {
  // Use user's language if story language is not available
  const storyLang = language ?? userLocale?.language ?? "en";
  // Boost if story language matches user's interface language
  const match = storyLang.toLowerCase() === userLocale?.language?.toLowerCase();
  return match ? 1.2 : 1.0;
}

/**
 * Country boost: stories from the user's country or relevant countries get a boost.
 * Prefers user's country when story country is unknown.
 * @param country Story country code (ISO 3166-1 alpha-2), optional if relying on userLocale only
 * @param userLocale User's locale { language, country }
 */
export function countryBoost(country?: string, userLocale?: UserLocale): number {
  // Use user's country if story country is not available
  const storyCountry = country ?? userLocale?.country ?? null;
  if (!storyCountry) return 1.0;
  // Boost if story country matches user's country
  const match = storyCountry.toUpperCase() === userLocale?.country?.toUpperCase();
  return match ? 1.15 : 1.0;
}

/**
 * Base importance of a story:
 *  - coverage: more (and more trusted) outlets covering it means it matters more, with diminishing returns
 *  - engagement: Hacker News points, on a log scale
 *  - freshness: exponential decay
 *  - trend: trending stories get a boost
 *  - velocity: stories rising quickly get a boost
 *  - language: stories in the user's language get a boost
 *  - country: stories from the user's country get a boost
 */
export function baseScore(s: RankInput, trendBoost: number, now: number, userLocale?: UserLocale): number {
  const effectiveBoost = trendBoost ?? 1.0;
  const velocity = velocityBoost(now, s.risingVelocity, s.risingAt);
  const langBoost = languageBoost(s.language, userLocale);
  const countryBoostVal = countryBoost(s.country, userLocale);

  const coverageTerm = 1 + 1.2 * Math.log(Math.max(1, s.coverage));
  const engagementTerm = 0.8 * Math.log10(1 + Math.max(0, s.maxPoints));
  const freshnessTerm = freshness({ firstAt: s.firstAt, lastAt: s.lastAt }, now);

  return (coverageTerm + engagementTerm) * effectiveBoost * velocity * langBoost * countryBoostVal * freshnessTerm;
}

/** Default trend boost when no trend data is available. */
export const DEFAULT_TREND_BOOST = 1.0;