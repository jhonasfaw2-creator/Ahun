/** Time helpers. Everything is stored as UTC milliseconds and formatted in the user's time zone. */

export function isValidTimeZone(tz: string): boolean {
  try {
    new Intl.DateTimeFormat("en", { timeZone: tz });
    return true;
  } catch {
    return false;
  }
}

function safeTz(tz: string): string {
  return isValidTimeZone(tz) ? tz : "UTC";
}

/** "2026-12-12" in the given time zone. */
export function localDate(ms: number, tz: string): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: safeTz(tz), year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(ms));
}

/** Minutes since local midnight. */
export function localMinutes(ms: number, tz: string): number {
  const parts = new Intl.DateTimeFormat("en-GB", { timeZone: safeTz(tz), hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date(ms));
  const h = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const m = Number(parts.find((p) => p.type === "minute")?.value ?? 0);
  return h * 60 + m;
}

export function parseClock(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

/** "Saturday, 12 December" */
export function longDay(ms: number, tz: string, locale = "en-GB"): string {
  return new Intl.DateTimeFormat(locale, { timeZone: safeTz(tz), weekday: "long", day: "numeric", month: "long" }).format(new Date(ms));
}

/** "12 Dec, 14:05" */
export function shortStamp(ms: number, tz: string, locale = "en-GB"): string {
  return new Intl.DateTimeFormat(locale, { timeZone: safeTz(tz), day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(ms));
}

/** "now", "5m", "3h", "2d", "3w" */
export function timeAgo(ms: number, now = Date.now()): string {
  const s = Math.max(0, Math.round((now - ms) / 1000));
  if (s < 60) return "now";
  const m = Math.round(s / 60);
  if (m < 60) return `${m}m`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h}h`;
  const d = Math.round(h / 24);
  if (d < 14) return `${d}d`;
  return `${Math.round(d / 7)}w`;
}

/** Consecutive days with a post, ending today (or yesterday if nothing was posted yet today). */
export function postStreak(postedAt: number[], now: number, tz: string): number {
  const days = new Set(postedAt.map((t) => localDate(t, tz)));
  const dayMs = 24 * 60 * 60 * 1000;
  let cursor = now;
  if (!days.has(localDate(cursor, tz))) cursor -= dayMs;
  let streak = 0;
  while (days.has(localDate(cursor, tz))) {
    streak += 1;
    cursor -= dayMs;
  }
  return streak;
}
