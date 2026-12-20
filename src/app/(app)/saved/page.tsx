import type { Metadata } from "next";
import Link from "next/link";
import { getDb } from "@/db/client";
import { EmptyState, PageHeader } from "@/components/page-header";
import { StoryRow } from "@/components/story-row";
import { StoryShell } from "@/components/story-shell";
import { cfg } from "@/lib/env";
import { plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { getSaved } from "@/stories/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Saved" };

export default async function SavedPage() {
  const user = await requireUser();
  const now = Date.now();
  const cards = await getSaved(getDb(), user.id, now);
  return (
    <>
      <PageHeader title="Saved">{cards.length ? `${plural(cards.length, "story", "stories")}. Saved stories are kept after the 30-day cleanup.` : undefined}</PageHeader>
      {cards.length === 0 ? (
        <EmptyState title="Nothing saved yet" action={<Link href="/" className="btn btn-quiet">Back to Today</Link>}>
          Tap Save on any story to keep it here. Saved stories stay available even after the 30-day cleanup.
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
