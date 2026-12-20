import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { and, eq } from "drizzle-orm";
import { boostTopicAction, toggleTopicAction } from "@/app/actions";
import { getDb } from "@/db/client";
import { sources, topics, userTopics } from "@/db/schema";
import { PageHeader } from "@/components/page-header";
import { BoostControl, ActionSwitch } from "@/components/switch";
import { topicDescription, topicName } from "@/i18n/labels";
import { requireUser } from "@/lib/session";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("topics") };
}

export default async function TopicsPage() {
  const user = await requireUser();
  const t = await getTranslations("TopicsPage");
  const tu = await getTranslations("Units");
  const locale = await getLocale();
  const db = getDb();
  const all = await db
    .select({ topic: topics, mine: userTopics })
    .from(topics)
    .leftJoin(userTopics, and(eq(userTopics.topicId, topics.id), eq(userTopics.userId, user.id)))
    .orderBy(topics.position, topics.id);
  const allSources = (await db.select().from(sources));
  const on = all.filter((r) => r.mine?.enabled).length;

  return (
    <>
      <PageHeader title={t("title")}>
        {on ? t("followCount", { topics: tu("topic", { count: on }) }) : t("turnOn")}
      </PageHeader>
      <ul className="divide-y divide-line border-y border-line">
        {all.map(({ topic, mine }) => {
          const enabled = !!mine?.enabled;
          const boost = mine?.boost ?? 1;
          const mineSources = allSources.filter((s) => s.topicId === topic.id);
          const live = mineSources.filter((s) => s.enabled && !s.pausedAt).length;
          const name = topicName(locale, topic.id, topic.name);
          return (
            <li key={topic.id} className="py-5">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <h2 className="text-[1.2rem] font-bold leading-tight tracking-[-0.01em]">{name}</h2>
                  <p className="mt-1 text-[0.95rem] leading-snug text-mute">{topicDescription(locale, topic.id, topic.description)}</p>
                  <p className="mt-1.5 text-[0.88rem] text-mute">
                    {t("working", { sources: tu("source", { count: live }) })}{" "}
                    <Link href={`/sources?topic=${topic.id}#topic-${topic.id}`} className="font-semibold text-link underline underline-offset-2">
                      {t("manageSources")}
                    </Link>
                  </p>
                </div>
                <ActionSwitch on={enabled} action={toggleTopicAction.bind(null, topic.id)} label={t("followAria", { topic: name })} />
              </div>
              {enabled && (
                <div className="mt-4 flex flex-wrap items-center gap-3">
                  <span className="text-sm text-mute">{t("show")}</span>
                  <BoostControl value={boost} action={boostTopicAction.bind(null, topic.id)} name={name} />
                  <span className="text-sm text-mute">{t("ofIt")}</span>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </>
  );
}
