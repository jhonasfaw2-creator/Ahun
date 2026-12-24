import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { getDb } from "@/db/client";
import { topics } from "@/db/schema";
import { AutoRefresh, RefreshButton } from "@/components/ingest-watch";
import { CaughtUp } from "@/components/caught-up";
import { DayLine } from "@/components/day-line";
import { EmptyState } from "@/components/page-header";
import { Onboarding } from "@/components/onboarding";
import { StoryRow } from "@/components/story-row";
import { StoryShell } from "@/components/story-shell";
import { topicName } from "@/i18n/labels";
import { DEFAULT_TOPIC_IDS } from "@/packs/catalog";
import { cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";
import { longDay } from "@/lib/time";
import { isIngesting } from "@/ingest/run";
import { PAGE_STEP, getToday } from "@/stories/queries";

export const dynamic = "force-dynamic";

type Search = { topic?: string; view?: string; more?: string; pick?: string };

export default async function TodayPage({ searchParams }: { searchParams: Promise<Search> }) {
  const user = await requireUser();
  const t = await getTranslations("Today");
  const tu = await getTranslations("Units");
  const locale = await getLocale();
  const dateLocale = locale === "am" ? "am" : "en-GB";
  const sp = await searchParams;
  const db = getDb();
  const now = Date.now();
  const { tz, ingestIntervalMin } = cfg();
  const view = sp.view === "read" ? "read" : "today";
  const more = Math.min(Math.max(Number.parseInt(sp.more ?? "0", 10) || 0, 0), 12);

  let data = await getToday(db, user.id, { view, more, now });
  if (data.enabledTopicCount === 0) {
    const all = (await db.select().from(topics).orderBy(topics.position));
    return <Onboarding topics={all} defaults={DEFAULT_TOPIC_IDS} complain={sp.pick === "none"} country={user.country} language={user.language} />;
  }

  const topic = data.topics.some((t) => t.id === sp.topic) ? sp.topic : undefined;
  if (topic) data = await getToday(db, user.id, { view, more, now, topic });

  const ingesting = await isIngesting(db);
  const href = (params: Record<string, string | number | undefined>) => {
    const q = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v !== undefined && v !== "" && v !== 0) q.set(k, String(v));
    const s = q.toString();
    return s ? `/?${s}` : "/";
  };

  const nothingYet = data.cards.length === 0 && data.readCount === 0;
  const left = data.cards.length;

  return (
    <>
      <header>
        <h1 className="text-[2rem] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[2.6rem]">{longDay(now, tz, dateLocale).replace(",", "")}</h1>
        <div className="mt-2.5 flex items-center justify-between gap-3">
        <p className="text-mute">
          {view === "read"
            ? tu("readSummary", { count: data.cards.length })
            : nothingYet
              ? ingesting
                ? t("gettingFirst")
                : t("nothingYet")
              : left === 0
              ? t("nothingWaiting")
              : data.newCount > 0
                ? t("toReadNew", { stories: tu("story", { count: left }), newCount: data.newCount })
                : t("toRead", { stories: tu("story", { count: left }) })}
        </p>
        <span className="-mr-2.5 shrink-0"><RefreshButton /></span>
        </div>
        {view === "today" && !nothingYet && (
          <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">
            <div className="min-w-[10rem] flex-1">
              <DayLine done={data.readCount} left={left} />
            </div>
            {data.cards.length > 0 && (
              <Link href="/brief" className="chip shrink-0" prefetch={false}>
                {t("startBrief")}
              </Link>
            )}
          </div>
        )}
        <AutoRefresh expectFetching={ingesting && nothingYet} quiet={nothingYet} />
      </header>

      {data.topics.length > 1 && (
        <nav aria-label={t("topicsAria")} className="sticky top-0 z-20 -mx-5 mt-5 bg-paper/95 px-5 py-3 backdrop-blur md:-mx-8 md:px-8">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto">
            <li>
              <Link href={href({ view: view === "read" ? "read" : undefined })} aria-current={!topic ? "page" : undefined} className={`chip ${!topic ? "chip-on" : ""}`}>
                {t("all")}
              </Link>
            </li>
            {data.topics.map((chip) => (
              <li key={chip.id}>
                <Link href={href({ topic: chip.id, view: view === "read" ? "read" : undefined })} aria-current={topic === chip.id ? "page" : undefined} className={`chip ${topic === chip.id ? "chip-on" : ""}`}>
                  {topicName(locale, chip.id, chip.name)}
                  {chip.unread > 0 && <span className="num ml-1.5 opacity-70">{chip.unread}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {nothingYet && ingesting && (
        <EmptyState title={t("fetchingTitle")}>
          {t("fetchingBody")}
        </EmptyState>
      )}

      {nothingYet && !ingesting && (
        <EmptyState title={t("noStoriesTitle")} action={<Link href="/sources" className="btn btn-quiet">{t("checkSources")}</Link>}>
          {t("noStoriesBody")}
        </EmptyState>
      )}

      <div className="mt-1">
        {data.cards.map((card, i) => (
          <StoryShell key={card.id} id={card.id} saved={card.saved} mode={view === "read" ? "list" : "feed"}>
            <StoryRow card={card} now={now} tz={tz} lead={view === "today" && i === 0 && !!card.imageUrl} />
          </StoryShell>
        ))}
      </div>

      {view === "today" && data.hasMore && (
        <div className="mt-8 flex flex-col items-start gap-2">
          <Link href={href({ topic, more: more + 1 })} scroll={false} className="btn btn-quiet">
            {t("showMore", { step: PAGE_STEP })}
          </Link>
          <p className="text-sm text-mute">{tu("moreBelow", { count: data.unreadTotal - data.cards.length })}</p>
        </div>
      )}

      {view === "today" && !data.hasMore && !nothingYet && <CaughtUp readCount={data.readCount} refreshMin={ingestIntervalMin} />}

      {view === "read" && (
        <div className="mt-8">
          <Link href={href({ topic })} className="btn btn-quiet">
            {t("backToToday")}
          </Link>
        </div>
      )}
    </>
  );
}
