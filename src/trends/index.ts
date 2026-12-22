/** Trend signals integration for Ahun story ranking.
 *  Fetches Wikipedia most-read and Reddit rising posts,
 *  computes a trend boost factor that can be applied to story scores.
 */

import { fetchWikipediaMostRead, wikipediaPageTitleToTrendScore } from "./wikipedia";
import { fetchRedditRising, fetchRedditRisingMany, RedditPost } from "./reddit";

const TREND_BOOST_BASE = 1.0;      // no boost when nothing is trending
const TREND_BOOST_TRending = 1.5;  // story gets 50% boost when trending

/** Fetch Wikipedia most-read pages for a given country code (ISO 3166-1 alpha-2). */
export async function fetchTrendBoostForCountry(countryCode: string): Promise<number> {
  // Get Wikipedia most-read pages for the country
  const pages = await fetchWikipediaMostRead(countryCode);

  if (!pages.length) {
    return TREND_BOOST_BASE; // no data = no boost
  }

  // Get top 5 trending pages
  const topPages = wikipediaPageTitleToTrendScore(pages, 5);

  if (!topPages.length) {
    return TREND_BOOST_BASE;
  }

  // Compute boost based on relative access volume
  // If top page has significantly more views than normal, it's trending
  const topAccesses = topPages[0].accesses;
  const avgAccesses = topPages.reduce((sum, p) => sum + p.accesses, 0) / topPages.length;

  // Simple heuristic: if top page has > 1000 accesses, consider it trending
  if (topAccesses > 500) {
    const ratio = Math.min(topAccesses / avgAccesses, 2.0);
    return TREND_BOOST_BASE + (TREND_BOOST_TRending - TREND_BOOST_BASE) * Math.min((ratio - 1) / 1, 1);
  }

  return TREND_BOOST_BASE;
}

/** Fetch Reddit rising posts for relevant subreddits and compute a trend boost factor. */
export async function fetchTrendBoostFromReddit(): Promise<number> {
  const relevantSubreddits = ["worldnews", "news", "technology", "science", "todayilearned"];

  let totalScore = 0;
  let postCount = 0;

  for (const sub of relevantSubreddits) {
    try {
      const posts = await fetchRedditRising(sub, 3);

      for (const post of posts) {
        // Score weight: higher score + more awards = more trending
        const weight = (post.score ?? 0) + (post.total_awards ?? 0) * 10;
        totalScore += weight;
        postCount++;
      }
    } catch (err) {
      console.warn(`[ahun] Reddit rising fetch error for r/${sub}:`, err instanceof Error ? err.message : err);
    }
  }

  if (postCount === 0) {
    return TREND_BOOST_BASE;
  }

  const avgScore = totalScore / postCount;

  // Boost: if average score is above ~100, consider it trending
  if (avgScore > 50) {
    // Scale: 1.0 to 1.5 based on log of average score
    const logScore = Math.log10(1 + avgScore);
    const maxLog = Math.log10(1 + 10000); // ~9.2
    const ratio = Math.min(logScore / maxLog, 1);
    return TREND_BOOST_BASE + (TREND_BOOST_TRending - TREND_BOOST_BASE) * ratio;
  }

  return TREND_BOOST_BASE;
}

/** Compute the overall trend boost factor by combining Wikipedia and Reddit signals. */
export async function computeTrendBoost(): Promise<number> {
  // In a real implementation, this would use the user's locale/country.
  // For now, use a default or the first available signal.

  // Try Wikipedia for English-speaking countries
  const wikiBoost = await fetchTrendBoostForCountry("US");

  // Try Reddit trends
  const redditBoost = await fetchTrendBoostFromReddit();

  // Combine: weighted average (60% Wikipedia, 40% Reddit)
  const combined = (wikiBoost * 0.6 + redditBoost * 0.4);

  // Apply max boost cap
  return Math.max(TREND_BOOST_BASE, Math.min(combined, TREND_BOOST_TRending));
}

/** Default trend boost to use when trend fetching is disabled or failed. */
export const DEFAULT_TREND_BOOST = 1.0;