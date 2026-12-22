/** Wikipedia most-read pages per country API.
 *  Endpoint: https://wikipedia.org/api/rest/v1/analytics/per-country/daily/TODAY
 *  Returns pageview counts for all Wikipedia pages in a country.
 */

export interface WikipediaPageview {
  page: string;
  accesses: number;
  timestamp: string;
}

/** Fetch Wikipedia most-read pages for a given country code (ISO 3166-1 alpha-2). */
export async function fetchWikipediaMostRead(countryCode: string): Promise<WikipediaPageview[]> {
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "2");
  const date = `${yyyy}${mm}${dd}`;

  const url = `https://wikipedia.org/api/rest/v1/analytics/per-country/daily/${date}`;

  const res = await fetch(url, {
    headers: { "Accept": "application/json" },
  });

  if (!res.ok) {
    console.warn(`[ahun] Wikipedia most-read fetch failed for ${countryCode}: ${res.status}`);
    return [];
  }

  const data = await res.json();
  // Data structure: { "Afghanistan": [ { "page": "Afghanistan", "accesses": 123, "timestamp": "2026-12-22" } ], ... }
  const countryKey = countryCode.toLowerCase();
  const pages = data[countryKey] || [];

  return pages.map((p: { page: string; accesses: number; timestamp: string }) => ({
    page: p.page,
    accesses: p.accesses,
    timestamp: p.timestamp,
  }));
}

export function wikipediaPageTitleToTrendScore(pages: WikipediaPageview[], topN: number = 10): Array<{ title: string; accesses: number }> {
  // Sort by accesses descending and take top N
  const sorted = pages.sort((a, b) => b.accesses - a.accesses).slice(0, topN);
  // Convert page titles (underscore-separated) to readable titles
  return sorted.map((p) => ({
    title: p.page.replace(/_/g, " "),
    accesses: p.accesses,
  }));
}