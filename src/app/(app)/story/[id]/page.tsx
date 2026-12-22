import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { notFound } from "next/navigation";
import { CreatorPanel } from "@/components/creator-panel";
import { Icon } from "@/components/icons";
import { StoryToolbar } from "@/components/story-shell";
import { getDb } from "@/db/client";
import { sourceLabel, topicName } from "@/i18n/labels";
import { aiConfigured, cfg } from "@/lib/env";
import { clock, dayMonth } from "@/lib/format";
import { currentUser, requireUser } from "@/lib/session";
import { localDate } from "@/lib/time";
import { SpreadLine } from "@/components/spread-line";
import type { Outline } from "@/creator/outline";
import { getStory } from "@/stories/queries";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const user = await currentUser();
  const id = Number((await params).id);
  const detail = user && Number.isInteger(id) ? await getStory(getDb(), user.id, id) : null;
  const t = await getTranslations("Meta");
  return { title: detail?.card.headline ?? t("story") };
}

function parseOutline(raw: string | null): Outline | null {
  if (!raw) return null;
  try {
    const o = JSON.parse(raw) as Partial<Outline>;
    if (Array.isArray(o.hooks) && Array.isArray(o.points) && Array.isArray(o.hashtags) && Array.isArray(o.sources) && typeof o.take === "string") return o as Outline;
  } catch {
    /* stored outline is unreadable: show none */
  }
  return null;
}

export default async function StoryPage({ params }: Params) {
  const user = await requireUser();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const now = Date.now();
  const { tz } = cfg();
  const t = await getTranslations("StoryPage");
  const tu = await getTranslations("Units");
  const tc = await getTranslations("Common");
  const locale = await getLocale();
  const dateLocale = locale === "am" ? "am" : "en-GB";
  const detail = await getStory(getDb(), user.id, id, now);
  if (!detail) notFound();

  const { card, items } = detail;
  const first = items[0];
  const summary = items.map((i) => i.summary).sort((a, b) => b.length - a.length)[0] ?? card.summary;
  const today = localDate(now, tz);
  const stamp = (ms: number) => (localDate(ms, tz) === today ? clock(ms, tz, dateLocale) : `${dayMonth(ms, tz, dateLocale)}, ${clock(ms, tz, dateLocale)}`);

  return (
    <article>
      <Link href="/" className="tool -ml-2.5">
        <Icon name="back" size={18} />
        {t("today")}
      </Link>

      {card.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={card.imageUrl} alt="" referrerPolicy="no-referrer" className="mt-3 aspect-[16/9] w-full rounded-2xl bg-line object-cover" />
      )}

      <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.07] tracking-[-0.03em] md:text-[2.5rem]">{card.headline}</h1>
      <p className="mt-3 text-mute">
        <span className="font-semibold text-ink">{topicName(locale, card.topicId, card.topicName)}.</span>
        {first && (
          <>
            {" "}
            {t("firstReportedBy", { source: first.source.name, time: stamp(first.publishedAt) })}{" "}
            {card.sourceCount > 1 ? t("outletsSoFar", { count: card.sourceCount }) : t("noOneElse")}
          </>
        )}
      </p>

      <div className="mt-4">
        <StoryToolbar id={card.id} saved={card.saved} read={card.read} />
      </div>

      {summary && <p className="mt-6 max-w-prose text-[1.1rem] leading-relaxed">{summary}</p>}

      <section aria-labelledby="coverage" className="mt-12">
        <h2 id="coverage" className="text-2xl font-extrabold tracking-tight">
          {t("whoCovered")}
        </h2>
        <p className="mt-1 text-mute">{t("coverageIntro")}</p>

        <ol className="mt-7 ml-[7px] border-l-2 border-line-strong">
          {items.map((item, i) => (
            <li key={item.id} className="relative pb-7 pl-6 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute rounded-full border-2 border-ink ${i === 0 ? "-left-[9px] top-1 h-4 w-4 bg-sun" : "-left-[6px] top-[7px] h-2.5 w-2.5 bg-ink"}`}
              />
              <p className="flex items-center gap-2 text-[0.9rem] font-semibold text-ink">
                {i === 0 && <span className="rounded-full bg-sun px-2 py-px text-[0.72rem] font-bold text-sun-ink">{t("first")}</span>}
                {stamp(item.publishedAt)}
              </p>
              <p className="text-[0.9rem] text-mute">
                <span className="font-semibold text-ink">{item.source.name}</span>
                {sourceLabel(locale, item.source) && <span>, {sourceLabel(locale, item.source)}</span>}
              </p>
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-start gap-1.5 text-[1.1rem] font-semibold leading-snug underline decoration-line-strong decoration-2 underline-offset-4 hover:decoration-ink"
              >
                <span>{item.title}</span>
                <Icon name="external" size={15} className="mt-1.5 shrink-0 text-mute" />
              </a>
              {(item.isVideo || item.commentsUrl || item.points > 0) && (
                <p className="mt-1 flex flex-wrap items-center gap-x-4 text-[0.88rem] text-mute">
                  {item.isVideo && (
                    <span className="inline-flex items-center gap-1">
                      <Icon name="play" size={11} filled />
                      {tc("video")}
                    </span>
                  )}
                  {item.points > 0 && <span className="num">{t("points", { points: item.points.toLocaleString(locale === "am" ? "am" : "en") })}</span>}
                  {item.commentsUrl && (
                    <a href={item.commentsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      {t("discussion")}
                    </a>
                  )}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <SpreadLine
        points={card.sources.map((s) => ({ name: s.name, at: s.at }))}
        now={now}
        tz={tz}
        className="mt-6"
      />

      {/* Coverage summary */}
      <div className="mt-6 grid grid-cols-2 gap-4 text-[0.84rem] text-mute">
        <div>
          <div className="font-semibold">{card.sourceCount} outlets</div>
          <div>{t("outletsSoFar", { count: card.sourceCount })}</div>
        </div>
        <div>
          <div className="font-span">{card.itemCount} items</div>
          <div>{t("storySpread", { count: card.itemCount })}</div>
        </div>
        <div>
          <div className="font-span">{card.firstAt ? new Intl.DateTimeFormat(dateLocale, { month: "short", day: "numeric" }).format(new Date(card.firstAt)) : "-"}</div>
          <div>{t("firstReported")}</div>
        </div>
        <div>
          <div className="font-span">{card.lastAt ? new Intl.DateTimeFormat(dateLocale, { month: "short", day: "numeric" }).format(new Date(card.lastAt)) : "-"}</div>
          <div>{t("lastReported")}</div>
        </div>
      </div>

      <CreatorPanel
        storyId={card.id}
        initialNotes={detail.notes}
        initialOutline={parseOutline(detail.outline)}
        postedLabel={detail.postedAt ? dayMonth(detail.postedAt, tz, dateLocale) : null}
        aiReady={aiConfigured()}
      />
    </article>
  );
}
