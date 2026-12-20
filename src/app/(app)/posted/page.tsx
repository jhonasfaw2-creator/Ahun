import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/db/client";
import { EmptyState, PageHeader } from "@/components/page-header";
import { cfg } from "@/lib/env";
import { dayMonth, plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { localDate, postStreak } from "@/lib/time";
import { getPosted } from "@/stories/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Posted" };

const DAY = 24 * 60 * 60 * 1000;

export default async function PostedPage() {
  const user = await requireUser();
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
      <PageHeader title="Posted">
        {streak > 0
          ? `You have posted ${plural(streak, "day")} in a row${todayDone ? "." : ". Post today to keep it going."}`
          : "Mark a story as posted after you publish it. Your streak builds from there."}
      </PageHeader>

      <section aria-label="Last 28 days" className="mt-2">
        <ul className="flex flex-wrap gap-2" aria-label={`${last28} of the last 28 days had a post`}>
          {days.map((d, i) => (
            <li key={d.key}>
              <span
                title={`${dayMonth(d.at, tz)}${d.done ? ", posted" : ""}`}
                className={`block h-[1.15rem] w-[1.15rem] rounded-full border-2 border-ink ${d.done ? "bg-sun" : "bg-paper"} ${i === 27 ? "outline outline-2 outline-offset-2 outline-ink/30" : ""}`}
              />
              <span className="sr-only">
                {dayMonth(d.at, tz)}: {d.done ? "posted" : "no post"}
              </span>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-mute">{last28 === 0 ? "No posts in the last 28 days." : `${plural(last28, "day")} with a post in the last 28 days.`}</p>
      </section>

      {posted.length === 0 ? (
        <EmptyState title="Nothing posted yet" action={<Link href="/" className="btn btn-quiet">Pick a story</Link>}>
          Open a story, write your angle, press Make a post, and mark it as posted when it is live.
        </EmptyState>
      ) : (
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {posted.map((p) => (
            <li key={p.id} className="relative py-5">
              <p className="num text-sm text-mute">{dayMonth(p.postedAt, tz)}</p>
              <h2 className="mt-0.5 text-[1.2rem] font-bold leading-snug tracking-[-0.01em]">
                <Link href={`/story/${p.id}`} className="after:absolute after:inset-0 after:content-['']">
                  {p.headline}
                </Link>
              </h2>
              <p className="mt-1 text-[0.9rem] text-mute">{p.topicName}</p>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
