import type { Metadata } from "next";
import Link from "next/link";
import { getTranslations } from "next-intl/server";
import { getDb } from "@/db/client";
import { EmptyState, PageHeader } from "@/components/page-header";
import { StoryRow } from "@/components/story-row";
import { StoryShell } from "@/components/story-shell";
import { cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";
import { getSaved } from "@/stories/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("saved") };
}

export default async function SavedPage() {
  const user = await requireUser();
  const t = await getTranslations("SavedPage");
  const tu = await getTranslations("Units");
  const now = Date.now();
  const cards = await getSaved(getDb(), user.id, now);
  return (
    <>
      <PageHeader title={t("title")}>{cards.length ? t("summary", { stories: tu("story", { count: cards.length }) }) : undefined}</PageHeader>
      {cards.length === 0 ? (
        <EmptyState title={t("emptyTitle")} action={<Link href="/" className="btn btn-quiet">{t("back")}</Link>}>
          {t("emptyBody")}
        </EmptyState>
      ) : (
        cards.map((card) => (
          <StoryShell key={card.id} id={card.id} saved={card.saved} mode="list">
            <StoryRow card={card} now={now} tz={cfg().tz} />
          </StoryShell>
        ))
      )}
    </>
  );
}
