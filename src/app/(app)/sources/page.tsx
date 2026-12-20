import type { Metadata } from "next";
import { and, eq } from "drizzle-orm";
import { removeSourceAction, resumeSourceAction, toggleSourceAction } from "@/app/actions";
import { getDb } from "@/db/client";
import { sources, topics, userSources, userTopics, type Source } from "@/db/schema";
import { AddSourceForm, ImportOpmlForm } from "@/components/forms";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { ActionSwitch } from "@/components/switch";
import { ago, plural, sourceLabel } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { PAUSE_AFTER_FAILURES } from "@/ingest/run";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Sources" };

/** A source as one user sees it: global fields plus the user's own on/off choice. */
type UserSourceView = Source & { enabled: boolean; owned: boolean };

const needsAttention = (s: UserSourceView) => s.enabled && (!!s.pausedAt || s.failureCount >= 3);

function status(s: UserSourceView, now: number): { text: string; bad: boolean } {
  if (!s.enabled) return { text: "Off", bad: false };
  if (s.pausedAt) return { text: `Paused after ${PAUSE_AFTER_FAILURES} failed checks.${s.lastError ? ` Last error: ${s.lastError}` : ""}`, bad: true };
  if (s.failureCount >= 3) return { text: `Failed the last ${s.failureCount} checks.${s.lastError ? ` ${s.lastError}` : ""}`, bad: true };
  if (s.lastOkAt) return { text: `Updated ${ago(s.lastOkAt, now)}`, bad: false };
  return { text: "Not checked yet", bad: false };
}

function SourceRow({ s, now }: { s: UserSourceView; now: number }) {
  const st = status(s, now);
  const label = sourceLabel({ country: s.country, type: s.type });
  return (
    <li className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="font-bold leading-tight">{s.name}</p>
        <p className="mt-0.5 text-[0.88rem] text-mute">{label || "Added by you"}</p>
        <p className={`mt-1 break-words text-[0.88rem] ${st.bad ? "text-danger" : "text-mute"}`}>{st.text}</p>
        {(s.pausedAt || s.owned) && (
          <div className="-ml-2.5 mt-1 flex gap-1">
            {s.pausedAt && (
              <form action={resumeSourceAction.bind(null, s.id)}>
                <SubmitButton className="tool" pending="Resuming…">
                  Try again
                </SubmitButton>
              </form>
            )}
            {s.owned && (
              <form action={removeSourceAction.bind(null, s.id)}>
                <SubmitButton className="tool" pending="Removing…">
                  Remove
                </SubmitButton>
              </form>
            )}
          </div>
        )}
      </div>
      <ActionSwitch on={s.enabled} action={toggleSourceAction.bind(null, s.id)} label={`Use ${s.name}`} />
    </li>
  );
}

export default async function SourcesPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const user = await requireUser();
  const openTopic = (await searchParams).topic;
  const db = getDb();
  const now = Date.now();
  const allTopics = (await db.select().from(topics).orderBy(topics.position));
  const allSources = (await db.select().from(sources).orderBy(sources.name));
  const overrides = new Map(
    (await db.select().from(userSources).where(eq(userSources.userId, user.id))).map((r) => [r.sourceId, r]),
  );
  // Built-in sources plus custom sources this user added. Other users' custom sources stay private.
  const all: UserSourceView[] = allSources
    .filter((s) => s.builtin || s.addedBy === user.id)
    .map((s) => {
      const override = overrides.get(s.id);
      return { ...s, enabled: override ? override.enabled : s.enabled, owned: !s.builtin && s.addedBy === user.id };
    });
  const attention = all.filter(needsAttention);
  const mine = all.filter((s) => !s.builtin);
  const options = allTopics.map((t) => ({ id: t.id, name: t.name }));
  const followed = await db
    .select({ topicId: userTopics.topicId })
    .from(userTopics)
    .where(and(eq(userTopics.userId, user.id), eq(userTopics.enabled, true)));
  const defaultTopic = followed[0]?.topicId ?? allTopics[0]?.id ?? "world";

  return (
    <>
      <PageHeader title="Sources">Where your stories come from. Paste any link to add one, or turn built-in sources on and off.</PageHeader>

      <section aria-labelledby="add" className="rounded-2xl border border-line-strong bg-raise p-5">
        <h2 id="add" className="text-lg font-bold">
          Add a source
        </h2>
        <p className="mb-4 mt-1 text-[0.95rem] text-mute">A news site, a blog, a YouTube channel, a subreddit, or a feed address. Ahun finds the feed for you.</p>
        <AddSourceForm topics={options} defaultTopic={defaultTopic} />
      </section>

      {attention.length > 0 && (
        <section aria-labelledby="attention" className="mt-10">
          <h2 id="attention" className="text-xl font-extrabold tracking-tight">
            Needs attention
          </h2>
          <p className="mt-1 text-mute">These sources are failing. They may have moved or gone offline.</p>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {attention.map((s) => (
              <SourceRow key={s.id} s={s} now={now} />
            ))}
          </ul>
        </section>
      )}

      {mine.length > 0 && (
        <section aria-labelledby="mine" className="mt-10">
          <h2 id="mine" className="text-xl font-extrabold tracking-tight">
            Added by you
          </h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {mine.map((s) => (
              <SourceRow key={s.id} s={s} now={now} />
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="all" className="mt-10">
        <h2 id="all" className="text-xl font-extrabold tracking-tight">
          Built-in sources
        </h2>
        <p className="mt-1 text-mute">{plural(all.filter((s) => s.builtin).length, "source")}, grouped by topic. Country and type are shown so you can see where a story comes from.</p>
        <div className="mt-3 border-t border-line">
          {allTopics.map((t) => {
            const list = all.filter((s) => s.builtin && s.topicId === t.id);
            if (!list.length) return null;
            const failing = list.filter(needsAttention).length;
            return (
              <details key={t.id} id={`topic-${t.id}`} open={openTopic === t.id || failing > 0} className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 [&::-webkit-details-marker]:hidden">
                  <span className="font-bold">{t.name}</span>
                  <span className="flex items-center gap-2 text-[0.88rem] text-mute">
                    {plural(list.length, "source")}
                    {failing > 0 && <span className="text-danger">{failing} failing</span>}
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform group-open:rotate-180" aria-hidden="true">
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </summary>
                <ul className="divide-y divide-line pb-2">
                  {list.map((s) => (
                    <SourceRow key={s.id} s={s} now={now} />
                  ))}
                </ul>
              </details>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="opml" className="mt-12">
        <h2 id="opml" className="text-xl font-extrabold tracking-tight">
          Move your sources
        </h2>
        <p className="mt-1 text-mute">OPML is the standard file for feed readers. Export yours to back it up or use it elsewhere, or import a list from another reader.</p>
        <p className="mt-4">
          <a href="/api/opml" download className="btn btn-quiet">
            Export all sources
          </a>
        </p>
        <div className="mt-6 max-w-lg">
          <ImportOpmlForm topics={options} defaultTopic={defaultTopic} />
        </div>
      </section>
    </>
  );
}
