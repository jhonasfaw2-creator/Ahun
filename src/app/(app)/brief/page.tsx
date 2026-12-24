import Link from "next/link";
import { redirect } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { BriefCards, type BriefSlide } from "@/components/brief-cards";
import { CaughtUp } from "@/components/caught-up";
import { Icon } from "@/components/icons";
import { StoryRow } from "@/components/story-row";
import { getDb } from "@/db/client";
import { cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";
import { PAGE_STEP, getToday } from "@/stories/queries";

export const dynamic = "force-dynamic";

type Search = { more?: string };

/** Today's unread stories, one card at a time, ending on "You're caught up". */
export default async function BriefPage({ searchParams }: { searchParams: Promise<Search> }) {
  const user = await requireUser();
  const t = await getTranslations("Brief");
  const db = getDb();
  const now = Date.now();
  const { tz, ingestIntervalMin } = cfg();
  const sp = await searchParams;
  const more = Math.min(Math.max(Number.parseInt(sp.more ?? "0", 10) || 0, 0), 12);

  const data = await getToday(db, user.id, { now, more });
  // Nothing to page through: Today already shows the caught-up state.
  if (!data.cards.length) redirect("/");

  const slides: BriefSlide[] = data.cards.map((card) => ({
    id: card.id,
    saved: card.saved,
    content: <StoryRow card={card} now={now} tz={tz} lead />,
  }));

  const done = (
    <>
      <CaughtUp readCount={data.readCount} refreshMin={ingestIntervalMin} />
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-quiet">
          {t("backToList")}
        </Link>
        {data.hasMore && (
          <Link href={`/brief?more=${more + 1}`} className="btn">
            {t("showMore", { step: PAGE_STEP })}
          </Link>
        )}
      </div>
    </>
  );

  return (
    <>
      <header className="mb-1">
        <Link href="/" className="tool -ml-2.5">
          <Icon name="back" size={18} />
          {t("backToList")}
        </Link>
        <h1 className="mt-3 text-[2rem] font-extrabold leading-[1.02] tracking-[-0.035em] md:text-[2.6rem]">{t("title")}</h1>
      </header>
      <BriefCards key={more} cards={slides} done={done} />
    </>
  );
}
