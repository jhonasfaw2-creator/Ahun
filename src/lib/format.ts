import { timeAgo } from "@/lib/time";

export const ago = (ms: number, now: number): string => {
  const t = timeAgo(ms, now);
  return t === "now" ? "just now" : `${t} ago`;
};

export const plural = (n: number, one: string, many = `${one}s`): string => `${n} ${n === 1 ? one : many}`;

const TYPE_LABELS: Record<string, string> = {
  wire: "news agency",
  public: "public broadcaster",
  state: "state-funded",
  government: "government",
  independent: "independent",
  blog: "blog",
  community: "community",
  video: "video channel",
};

export const typeLabel = (type: string): string => TYPE_LABELS[type] ?? type;

let regionNames: Intl.DisplayNames | null = null;
export function countryName(code: string | null): string | null {
  if (!code) return null;
  try {
    regionNames ??= new Intl.DisplayNames(["en"], { type: "region" });
    return regionNames.of(code.toUpperCase()) ?? code;
  } catch {
    return code;
  }
}

/** "United Kingdom, public broadcaster". Country and type only, never a political label. */
export function sourceLabel(s: { country: string | null; type: string }): string {
  return [countryName(s.country), typeLabel(s.type)].filter(Boolean).join(", ");
}

export function clock(ms: number, tz: string, locale = "en-GB"): string {
  return new Intl.DateTimeFormat(locale, { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(ms));
}

export function dayMonth(ms: number, tz: string, locale = "en-GB"): string {
  return new Intl.DateTimeFormat(locale, { timeZone: tz, day: "numeric", month: "short" }).format(new Date(ms));
}

export function safeNext(next: string | null | undefined): string {
  if (!next || !next.startsWith("/") || next.startsWith("//") || next.startsWith("/\\")) return "/";
  return next;
}
