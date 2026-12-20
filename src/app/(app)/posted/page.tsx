import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { getDb } from "@/db/client";
import { EmptyState, PageHeader } from "@/components/page-header";
import { topicName } from "@/i18n/labels";
import { cfg } from "@/lib/env";
import { dayMonth } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { localDate, postStreak } from "@/lib/time";
import { getPosted } from "@/stories/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("posted") };
}

const DAY = 24 * 60 * 60 * 1000;

export default async function PostedPage() {
  const user = await requireUser();
  const t = await getTranslations("PostedPage");
  const tu = await getTranslations("Units");
  const locale = await getLocale();
  const dateLocale = locale === "am" ? "am" : "en-GB";
  const now = Date.now();
  const { tz } = cfg();
  const posted = await getPosted(getDb(), user.id, now);
  const postedDays = new Set(posted.map((p) => localDate(p.postedAt, tz)));
  const streak = postStreak(
    posted.map((p) => p.postedAt),
    now,
    tz,
  );
  const days = Array.from({ length: 28 }, (_, i) => {
    const at = now - (27 - i) * DAY;
    return { key: localDate(at, tz), at, done: postedDays.has(localDate(at, tz)) };
  });
  const last28 = days.filter((d) => d.done).length;
  const todayDone = postedDays.has(localDate(now, tz));

  return (
    <>
      <PageHeader title={t("title")}>
        {streak > 0
          ? t("streak", { days: tu("day", { count: streak }), continue: todayDone ? "" : t("keepGoing") })
          : t("streakNone")}
      </PageHeader>

      <section aria-label={t("last28Label")} className="mt-2">
        <ul className="flex flex-wrap gap-2" aria-label={t("last28Aria", { count: last28 })}>
          {days.map((d, i) => (
            <li key={d.key}>
              <span
                title={`${dayMonth(d.at, tz, dateLocale)}${d.done ? t("posted") : ""}`}
                className={`block h-[1.15rem] w-[1.15rem] rounded-full border-2 border-ink ${d.done ? "bg-sun" : "bg-paper"} ${i === 27 ? "outline outline-2 outline-offset-2 outline-ink/30" : ""}`}
              />
              <span className="sr-only">
                {dayMonth(d.at, tz, dateLocale)}: {d.done ? t("legendPosted") : t("legendNot")}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-mute">{last28 === 0 ? t("noPosts") : t("daysWithPost", { days: tu("day", { count: last28 }) })}</p>
      </section>

      {posted.length === 0 ? (
        <EmptyState title={t("emptyTitle")} action={<Link href="/" className="btn btn-quiet">{t("pickStory")}</Link>}>
          {t("emptyBody")}
        </EmptyState>
      ) : (
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {posted.map((p) => (
            <li key={p.id} className="relative py-5">
              <p className="num text-sm text-mute">{dayMonth(p.postedAt, tz, dateLocale)}</p>
              <h2 className="mt-0.5 text-[1.2rem] font-bold leading-snug tracking-[-0.01em]">
                <Link href={`/story/${p.id}`} className="after:absolute after:inset-0 after:content-['']">
                  {p.headline}
                </Link>
              </h2>
              <p className="mt-1 text-[0.9rem] text-mute">{topicName(locale, p.topicId, p.topicName)}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
