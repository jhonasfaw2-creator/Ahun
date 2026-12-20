import { getLocale, getTranslations } from "next-intl/server";
import type { SourceChip } from "@/stories/queries";

/**
 * The spread line is Ahun's signature: one dot per outlet, placed where that
 * outlet published. The yellow dot with the ring is whoever reported it first.
 * The line ends at "now", so a short line means the story just broke and a
 * gap before the tick means nobody has added anything for a while.
 */
const MIN_SPAN_MS = 30 * 60 * 1000;

export interface SpreadLayout {
  dots: Array<{ name: string; at: number; x: number; first: boolean }>;
  /** Percent positions. */
  lastDotX: number;
  nowX: number;
}

export function layoutSpread(points: Array<Pick<SourceChip, "name" | "at">>, now: number): SpreadLayout {
  const sorted = points.slice().sort((a, b) => a.at - b.at);
  const first = sorted[0]?.at ?? now;
  const span = Math.max(now - first, MIN_SPAN_MS);
  const left = 3;
  const right = 97;
  const n = sorted.length;
  const gap = Math.min(3.6, n > 1 ? (right - left) / (n - 1) : 3.6);

  const dots: SpreadLayout["dots"] = [];
  let prev = left - gap;
  sorted.forEach((p, i) => {
    const natural = left + ((p.at - first) / span) * (right - left);
    const x = Math.min(Math.max(natural, prev + gap), right);
    prev = x;
    dots.push({ name: p.name, at: p.at, x, first: i === 0 });
  });
  const lastDotX = dots.length ? dots[dots.length - 1].x : left;
  const nowX = Math.max(left + ((now - first) / span) * (right - left), lastDotX);
  return { dots, lastDotX, nowX };
}

function clock(ms: number, tz: string, locale: string): string {
  return new Intl.DateTimeFormat(locale, { timeZone: tz, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(ms));
}

export async function SpreadLine({ points, now, tz, className = "" }: { points: Array<Pick<SourceChip, "name" | "at">>; now: number; tz: string; className?: string }) {
  if (!points.length) return null;
  const t = await getTranslations("Spread");
  const tu = await getTranslations("Units");
  const locale = await getLocale();
  const clockLocale = locale === "am" ? "am" : "en-GB";
  const { dots, lastDotX, nowX } = layoutSpread(points, now);
  const first = dots[0];
  const label =
    dots.length === 1
      ? t("single", { name: first.name })
      : t("many", { outlets: tu("outlet", { count: dots.length }), name: first.name, time: clock(first.at, tz, clockLocale) });

  return (
    <svg role="img" aria-label={label} width="100%" height="22" className={`block overflow-visible ${className}`}>
      <title>{label}</title>
      {/* Quiet stretch between the last report and now. */}
      <line x1={`${lastDotX}%`} x2={`${nowX}%`} y1="11" y2="11" stroke="var(--line-strong)" strokeWidth="2" strokeDasharray="1 5" strokeLinecap="round" />
      {/* The spread itself. */}
      <line x1={`${dots[0].x}%`} x2={`${lastDotX}%`} y1="11" y2="11" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      {/* Now. */}
      <line x1={`${nowX}%`} x2={`${nowX}%`} y1="5" y2="17" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      {dots.map((d, i) =>
        d.first ? (
          <circle key={i} cx={`${d.x}%`} cy="11" r="5.5" fill="var(--sun)" stroke="var(--ink)" strokeWidth="2">
            <title>{t("dotFirst", { name: d.name, time: clock(d.at, tz, clockLocale) })}</title>
          </circle>
        ) : (
          <circle key={i} cx={`${d.x}%`} cy="11" r="3.5" fill="var(--ink)" stroke="var(--paper)" strokeWidth="1.5">
            <title>{t("dot", { name: d.name, time: clock(d.at, tz, clockLocale) })}</title>
          </circle>
        ),
      )}
    </svg>
  );
}
