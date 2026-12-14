import Link from "next/link";
import { Icon } from "@/components/icons";
import { SpreadLine } from "@/components/spread-line";
import { ago, plural } from "@/lib/format";
import type { StoryCard } from "@/stories/queries";

/** One story: headline, a two-line summary, the spread line, and who covered it. */
export function StoryRow({ card, now, tz, lead = false }: { card: StoryCard; now: number; tz: string; lead?: boolean }) {
  const byTime = card.sources.slice().sort((a, b) => a.at - b.at);
  const first = byTime[0];
  const outlets = card.sourceCount > 1 ? `${plural(card.sourceCount, "outlet")}, first ${first.name}` : first.name;

  return (
    <>
      {lead && card.imageUrl && (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={card.imageUrl} alt="" loading="eager" referrerPolicy="no-referrer" className="mb-4 aspect-[16/9] w-full rounded-2xl bg-line object-cover" />
      )}
      <div className="flex items-start gap-4">
        <div className="min-w-0 flex-1">
          {card.isNew && <span className="mb-2 inline-block rounded-full bg-sun px-2.5 py-0.5 text-[0.75rem] font-bold text-sun-ink">New</span>}
          <h2 className={lead ? "text-[1.75rem] font-extrabold leading-[1.08] tracking-[-0.03em] md:text-[2.15rem]" : "text-[1.25rem] font-bold leading-[1.2] tracking-[-0.02em] md:text-[1.4rem]"}>
            <Link href={`/story/${card.id}`} className="after:absolute after:inset-0 after:content-['']">
              {card.headline}
            </Link>
          </h2>
          {card.summary && <p className={`mt-2 text-mute leading-snug ${lead ? "line-clamp-3 text-[1.05rem]" : "line-clamp-2"}`}>{card.summary}</p>}
        </div>
        {!lead && card.imageUrl && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={card.imageUrl} alt="" loading="lazy" referrerPolicy="no-referrer" className="h-[5.25rem] w-[5.25rem] shrink-0 rounded-xl bg-line object-cover md:h-24 md:w-24" />
        )}
      </div>

      <SpreadLine points={card.sources} now={now} tz={tz} className="mt-4" />
      <div className="mt-1 flex flex-wrap items-baseline gap-x-4 gap-y-0.5 text-[0.84rem] text-mute">
        <span className="font-semibold text-ink">{card.topicName}</span>
        <span className="min-w-0">{outlets}</span>
        {card.hasVideo && (
          <span className="inline-flex items-center gap-1">
            <Icon name="play" size={11} filled />
            Video
          </span>
        )}
        <span className="num ml-auto">{ago(card.lastAt, now)}</span>
      </div>
    </>
  );
}
