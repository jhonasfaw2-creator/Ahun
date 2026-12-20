import type { Metadata } from "next";
import { getDb } from "@/db/client";
import { EmptyState, PageHeader } from "@/components/page-header";
import { StoryRow } from "@/components/story-row";
import { StoryShell } from "@/components/story-shell";
import { SubmitButton } from "@/components/submit-button";
import { cfg } from "@/lib/env";
import { plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { searchStories } from "@/stories/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Search" };

export default async function SearchPage({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const user = await requireUser();
  const q = ((await searchParams).q ?? "").trim().slice(0, 120);
  const now = Date.now();
  const results = q ? await searchStories(getDb(), user.id, q, now) : [];

  return (
    <>
      <PageHeader title="Search">Every word you type must appear in a headline or summary. Use quotes for an exact phrase.</PageHeader>
      <form action="/search" role="search" className="flex gap-2">
        <label className="sr-only" htmlFor="q">
          Search stories
        </label>
        <input id="q" name="q" type="search" defaultValue={q} placeholder="Search the last 30 days" className="field" enterKeyHint="search" autoComplete="off" />
        <SubmitButton pending="Searching…">Search</SubmitButton>
      </form>

      {q && results.length > 0 && <p className="mt-6 text-mute">{plural(results.length, "story", "stories")} for “{q}”, newest first.</p>}
      {q && results.length === 0 && (
        <EmptyState title="No stories match">Nothing from the last 30 days contains “{q}”. Try fewer words, or check the spelling.</EmptyState>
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
