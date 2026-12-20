import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CreatorPanel } from "@/components/creator-panel";
import { Icon } from "@/components/icons";
import { StoryToolbar } from "@/components/story-shell";
import { getDb } from "@/db/client";
import { aiConfigured, cfg } from "@/lib/env";
import { clock, dayMonth, plural, sourceLabel } from "@/lib/format";
import { currentUser, requireUser } from "@/lib/session";
import { localDate } from "@/lib/time";
import type { Outline } from "@/creator/outline";
import { getStory } from "@/stories/queries";

export const dynamic = "force-dynamic";

type Params = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const user = await currentUser();
  const id = Number((await params).id);
  const detail = user && Number.isInteger(id) ? await getStory(getDb(), user.id, id) : null;
  return { title: detail?.card.headline ?? "Story" };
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
  const detail = await getStory(getDb(), user.id, id, now);
  if (!detail) notFound();

  const { card, items } = detail;
  const first = items[0];
  const summary = items.map((i) => i.summary).sort((a, b) => b.length - a.length)[0] ?? card.summary;
  const today = localDate(now, tz);
  const stamp = (ms: number) => (localDate(ms, tz) === today ? clock(ms, tz) : `${dayMonth(ms, tz)}, ${clock(ms, tz)}`);

  return (
    <article>
      <Link href="/" className="tool -ml-2.5">
        <Icon name="back" size={18} />
        Today
      </Link>

      {card.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={card.imageUrl} alt="" referrerPolicy="no-referrer" className="mt-3 aspect-[16/9] w-full rounded-2xl bg-line object-cover" />
      )}

      <h1 className="mt-5 text-[2rem] font-extrabold leading-[1.07] tracking-[-0.03em] md:text-[2.5rem]">{card.headline}</h1>
      <p className="mt-3 text-mute">
        <span className="font-semibold text-ink">{card.topicName}.</span>
        {first && (
          <>
            {" "}
            First reported by {first.source.name} at {stamp(first.publishedAt)}. {card.sourceCount > 1 ? `${plural(card.sourceCount, "outlet")} so far.` : "No one else has it yet."}
          </>
        )}
      </p>

      <div className="mt-4">
        <StoryToolbar id={card.id} saved={card.saved} read={card.read} />
      </div>

      {summary && <p className="mt-6 max-w-prose text-[1.1rem] leading-relaxed">{summary}</p>}

      <section aria-labelledby="coverage" className="mt-12">
        <h2 id="coverage" className="text-2xl font-extrabold tracking-tight">
          Who covered it
        </h2>
        <p className="mt-1 text-mute">In the order each outlet published. Open any of them to read the original.</p>

        <ol className="mt-7 ml-[7px] border-l-2 border-line-strong">
          {items.map((item, i) => (
            <li key={item.id} className="relative pb-7 pl-6 last:pb-0">
              <span
                aria-hidden="true"
                className={`absolute rounded-full border-2 border-ink ${i === 0 ? "-left-[9px] top-1 h-4 w-4 bg-sun" : "-left-[6px] top-[7px] h-2.5 w-2.5 bg-ink"}`}
              />
              <p className="flex items-center gap-2 text-[0.9rem] font-semibold text-ink">
                {i === 0 && <span className="rounded-full bg-sun px-2 py-px text-[0.72rem] font-bold text-sun-ink">First</span>}
                {stamp(item.publishedAt)}
              </p>
              <p className="text-[0.9rem] text-mute">
                <span className="font-semibold text-ink">{item.source.name}</span>
                {sourceLabel(item.source) && <span>, {sourceLabel(item.source)}</span>}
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
                      Video
                    </span>
                  )}
                  {item.points > 0 && <span className="num">{item.points.toLocaleString("en")} points</span>}
                  {item.commentsUrl && (
                    <a href={item.commentsUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                      Discussion
                    </a>
                  )}
                </p>
              )}
            </li>
          ))}
        </ol>
      </section>

      <CreatorPanel
        storyId={card.id}
        initialNotes={detail.notes}
        initialOutline={parseOutline(detail.outline)}
        postedLabel={detail.postedAt ? dayMonth(detail.postedAt, tz) : null}
        aiReady={aiConfigured()}
      />
    </article>
  );
}
