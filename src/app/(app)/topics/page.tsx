import type { Metadata } from "next";
import Link from "next/link";
import { boostTopicAction, toggleTopicAction } from "@/app/actions";
import { getDb } from "@/db/client";
import { sources, topics } from "@/db/schema";
import { PageHeader } from "@/components/page-header";
import { BoostControl, ActionSwitch } from "@/components/switch";
import { plural } from "@/lib/format";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Topics" };

export default async function TopicsPage() {
  const db = getDb();
  const all = (await db.select().from(topics).orderBy(topics.position));
  const allSources = (await db.select().from(sources));
  const on = all.filter((t) => t.enabled).length;

  return (
    <>
      <PageHeader title="Topics">
        {on ? `You follow ${plural(on, "topic")}. Turn a topic on and its stories join your daily feed.` : "Turn on the topics you want in your daily feed."}
      </PageHeader>
      <ul className="divide-y divide-line border-y border-line">
        {all.map((t) => {
          const mine = allSources.filter((s) => s.topicId === t.id);
          const live = mine.filter((s) => s.enabled && !s.pausedAt).length;
          return (
            <li key={t.id} className="py-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-[1.2rem] font-bold leading-tight tracking-[-0.01em]">{t.name}</h2>
                  <p className="mt-1 text-[0.95rem] leading-snug text-mute">{t.description}</p>
                  <p className="mt-1.5 text-[0.88rem] text-mute">
                    {plural(live, "source")} working.{" "}
                    <Link href={`/sources?topic=${t.id}#topic-${t.id}`} className="font-semibold text-link underline underline-offset-2">
                      Manage sources
                    </Link>
                  </p>
                </div>
                <ActionSwitch on={t.enabled} action={toggleTopicAction.bind(null, t.id)} label={`Follow ${t.name}`} />
              </div>
              {t.enabled && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-mute">Show</span>
                  <BoostControl value={t.boost} action={boostTopicAction.bind(null, t.id)} name={t.name} />
                  <span className="text-sm text-mute">of it</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
