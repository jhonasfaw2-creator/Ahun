import { getTranslations } from "next-intl/server";

/** Your progress through today's feed: one dot per story, filled as you read, ending in the sun. */
export async function DayLine({ done, left }: { done: number; left: number }) {
  const t = await getTranslations("DayLine");
  const total = done + left;
  if (total === 0) return null;
  const MAX = 30;
  const n = Math.min(total, MAX);
  const filled = total > MAX ? Math.min(n - (left > 0 ? 1 : 0), Math.round((done / total) * n)) : done;
  const lit = left === 0;

  return (
    <div className="flex items-center gap-3" role="img" aria-label={t("aria", { done, left })}>
      <svg height="16" width="100%" className="min-w-0 flex-1 overflow-visible" aria-hidden="true">
        <line x1="0" x2="100%" y1="8" y2="8" stroke="var(--line-strong)" strokeWidth="2" strokeLinecap="round" />
        {Array.from({ length: n }, (_, i) => (
          <circle key={i} cx={`${n === 1 ? 4 : 1.5 + (i / (n - 1)) * 97}%`} cy="8" r="4.5" fill={i < filled ? "var(--ink)" : "var(--paper)"} stroke="var(--ink)" strokeWidth="2" />
        ))}
      </svg>
      <svg width="30" height="18" viewBox="0 0 30 18" aria-hidden="true" className="shrink-0">
        <path d="M5 16a10 10 0 0 1 20 0z" fill={lit ? "var(--sun)" : "var(--paper)"} stroke="var(--ink)" strokeWidth="2" strokeLinejoin="round" />
        <path d="M1 16h28" stroke="var(--ink)" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </div>
  );
}
