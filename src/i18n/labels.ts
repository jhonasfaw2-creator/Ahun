import en from "../../messages/en.json";
import am from "../../messages/am.json";
import type { Locale } from "@/i18n/config";
import { countryName, typeLabel } from "@/lib/format";
import { timeAgo } from "@/lib/time";

const CATALOG = { en, am } as const;

export const TOPIC_IDS = ["world", "politics", "business", "technology", "ai", "cybersecurity", "dev", "science", "sports", "ethiopia"] as const;

export type TopicId = (typeof TOPIC_IDS)[number];

export function isTopicId(id: string): id is TopicId {
  return (TOPIC_IDS as readonly string[]).includes(id);
}

export function topicName(locale: Locale, id: string, fallback: string): string {
  if (!isTopicId(id)) return fallback;
  return CATALOG[locale].TopicNames[id].name;
}

export function topicDescription(locale: Locale, id: string, fallback: string): string {
  if (!isTopicId(id)) return fallback;
  return CATALOG[locale].TopicNames[id].description;
}

export function countryLabel(locale: Locale, code: string | null): string | null {
  if (!code) return null;
  const label = (CATALOG[locale].Countries as Record<string, string>)[code.toUpperCase()];
  return label ?? countryName(code);
}

export function sourceTypeLabel(locale: Locale, type: string): string {
  return (CATALOG[locale].SourceTypes as Record<string, string>)[type] ?? typeLabel(type);
}

/** "United Kingdom, public broadcaster", in the requested interface language. */
export function sourceLabel(locale: Locale, source: { country: string | null; type: string }): string {
  return [countryLabel(locale, source.country), sourceTypeLabel(locale, source.type)].filter(Boolean).join(", ");
}

/** "just now" / "3h ago", with the wording from the message catalog. */
export function agoLabel(locale: Locale, ms: number, now: number): string {
  const value = timeAgo(ms, now);
  const time = CATALOG[locale].Time;
  return value === "now" ? time.justNow : time.ago.replace("{time}", value);
}

export function languageLabel(locale: Locale, code: string): string {
  return (CATALOG[locale].Language as Record<string, string>)[code] ?? code;
}
