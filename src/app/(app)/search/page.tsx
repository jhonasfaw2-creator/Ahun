import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { getDb } from "@/db/client";
import { EmptyState, PageHeader } from "@/components/page-header";
import { StoryRow } from "@/components/story-row";
import { StoryShell } from "@/components/story-shell";
import { SubmitButton } from "@/components/submit-button";
import { cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";
import { searchStories } from "@/stories/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("search") };
}

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const user = await requireUser();
  const t = await getTranslations("SearchPage");
  const tu = await getTranslations("Units");
  const tc = await getTranslations("Common");
  const q = ((await searchParams).q ?? "").trim().slice(0, 120);
  const now = Date.now();
  const results = q ? await searchStories(getDb(), user.id, q, now) : [];

  return (
    <>
      <PageHeader title={t("title")}>{t("intro")}</PageHeader>
      <form action="/search" role="search" className="flex gap-2">
        <label className="sr-only" htmlFor="q">
          {tc("searchStories")}
        </label>
        <input id="q" name="q" type="search" defaultValue={q} placeholder={t("placeholder")} className="field" enterKeyHint="search" autoComplete="off" />
        <SubmitButton pending={t("searching")}>{t("search")}</SubmitButton>
      </form>

      {q && results.length > 0 && <p className="mt-6 text-mute">{t("results", { stories: tu("story", { count: results.length }), query: q })}</p>}
      {q && results.length === 0 && (
        <EmptyState title={t("emptyTitle")}>{t("emptyBody", { query: q })}</EmptyState>
      )}
      <div className="mt-2">
        {results.map((card) => (
          <StoryShell key={card.id} id={card.id} saved={card.saved} mode="list">
            <StoryRow card={card} now={now} tz={cfg().tz} />
          </StoryShell>
        ))}
      </div>
    </>
  );
}
