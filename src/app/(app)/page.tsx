import Link from "next/link";
import { getDb } from "@/db/client";
import { topics } from "@/db/schema";
import { AutoRefresh, RefreshButton } from "@/components/ingest-watch";
import { CaughtUp } from "@/components/caught-up";
import { DayLine } from "@/components/day-line";
import { EmptyState } from "@/components/page-header";
import { Onboarding } from "@/components/onboarding";
import { StoryRow } from "@/components/story-row";
import { StoryShell } from "@/components/story-shell";
import { DEFAULT_TOPIC_IDS } from "@/packs/catalog";
import { cfg } from "@/lib/env";
import { plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { longDay } from "@/lib/time";
import { isIngesting } from "@/ingest/run";
import { PAGE_STEP, getToday } from "@/stories/queries";

export const dynamic = "force-dynamic";

type Search = { topic?: string; view?: string; more?: string; pick?: string };

export default async function TodayPage({ searchParams }: { searchParams: Promise<Search> }) {
  const user = await requireUser();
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
        <h1 className="text-[2rem] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[2.6rem]">{longDay(now, tz).replace(",", "")}</h1>
        <div className="mt-2.5 flex items-center justify-between gap-3">
        <p className="text-mute">
          {view === "read"
            ? `${plural(data.cards.length, "story", "stories")} you read in the last three days.`
            : nothingYet
              ? ingesting
                ? "Getting your first stories."
                : "Nothing has come in yet."
              : left === 0
              ? "Nothing waiting for you."
              : data.newCount > 0
                ? `${plural(left, "story", "stories")} to read, ${data.newCount} new since you last opened Ahun.`
                : `${plural(left, "story", "stories")} to read.`}
        </p>
        <span className="-mr-2.5 shrink-0"><RefreshButton /></span>
        </div>
        {view === "today" && !nothingYet && (
          <div className="mt-5">
            <DayLine done={data.readCount} left={left} />
          </div>
        )}
        <AutoRefresh expectFetching={ingesting && nothingYet} quiet={nothingYet} />
      </header>

      {data.topics.length > 1 && (
        <nav aria-label="Topics" className="sticky top-0 z-20 -mx-5 mt-5 bg-paper/95 px-5 py-3 backdrop-blur md:-mx-8 md:px-8">
          <ul className="no-scrollbar flex gap-2 overflow-x-auto">
            <li>
              <Link href={href({ view: view === "read" ? "read" : undefined })} aria-current={!topic ? "page" : undefined} className={`chip ${!topic ? "chip-on" : ""}`}>
                All
              </Link>
            </li>
            {data.topics.map((t) => (
              <li key={t.id}>
                <Link href={href({ topic: t.id, view: view === "read" ? "read" : undefined })} aria-current={topic === t.id ? "page" : undefined} className={`chip ${topic === t.id ? "chip-on" : ""}`}>
                  {t.name}
                  {t.unread > 0 && <span className="num ml-1.5 opacity-70">{t.unread}</span>}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {nothingYet && ingesting && (
        <EmptyState title="Fetching your first stories">
          Ahun is reading your sources now. This takes about a minute the first time, and the page will fill in by itself.
        </EmptyState>
      )}

      {nothingYet && !ingesting && (
        <EmptyState title="No stories yet" action={<Link href="/sources" className="btn btn-quiet">Check your sources</Link>}>
          Nothing came back from the topics you follow in the last day. Use Refresh above to try again. If it stays empty, one of your sources may be down.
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
            Show {PAGE_STEP} more
          </Link>
          <p className="text-sm text-mute">{plural(data.unreadTotal - data.cards.length, "more story", "more stories")} below the cut.</p>
        </div>
      )}

      {view === "today" && !data.hasMore && !nothingYet && <CaughtUp readCount={data.readCount} refreshMin={ingestIntervalMin} />}

      {view === "read" && (
        <div className="mt-8">
          <Link href={href({ topic })} className="btn btn-quiet">
            Back to today
          </Link>
        </div>
      )}
    </>
  );
}
