import type { Metadata } from "next";
import { getLocale, getTranslations } from "next-intl/server";
import { and, eq } from "drizzle-orm";
import { removeSourceAction, resumeSourceAction, toggleSourceAction } from "@/app/actions";
import { getDb } from "@/db/client";
import { sources, topics, userSources, userTopics, type Source } from "@/db/schema";
import { AddSourceForm, ImportOpmlForm } from "@/components/forms";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { ActionSwitch } from "@/components/switch";
import { agoLabel, sourceLabel, topicName } from "@/i18n/labels";
import { requireUser } from "@/lib/session";
import { PAUSE_AFTER_FAILURES } from "@/ingest/run";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("sources") };
}

/** A source as one user sees it: global fields plus the user's own on/off choice. */
type UserSourceView = Source & { enabled: boolean; owned: boolean };

const needsAttention = (s: UserSourceView) => s.enabled && (!!s.pausedAt || s.failureCount >= 3);

async function SourceRow({ s, now }: { s: UserSourceView; now: number }) {
  const t = await getTranslations("SourcesPage");
  const locale = await getLocale();
  let st: { text: string; bad: boolean };
  if (!s.enabled) st = { text: t("off"), bad: false };
  else if (s.pausedAt) st = { text: t("paused", { failures: PAUSE_AFTER_FAILURES, error: s.lastError ? t("lastError", { error: s.lastError }) : "" }), bad: true };
  else if (s.failureCount >= 3) st = { text: t("failedChecks", { count: s.failureCount, error: s.lastError ? t("lastError", { error: s.lastError }) : "" }), bad: true };
  else if (s.lastOkAt) st = { text: t("updated", { ago: agoLabel(locale, s.lastOkAt, now) }), bad: false };
  else st = { text: t("notChecked"), bad: false };
  const label = sourceLabel(locale, { country: s.country, type: s.type });
  return (
    <li className="flex items-start justify-between gap-4 py-4">
      <div className="min-w-0">
        <p className="font-bold leading-tight">{s.name}</p>
        <p className="mt-0.5 text-[0.88rem] text-mute">{label || t("addedByYou")}</p>
        <p className={`mt-1 break-words text-[0.88rem] ${st.bad ? "text-danger" : "text-mute"}`}>{st.text}</p>
        {(s.pausedAt || s.owned) && (
          <div className="-ml-2.5 mt-1 flex gap-1">
            {s.pausedAt && (
              <form action={resumeSourceAction.bind(null, s.id)}>
                <SubmitButton className="tool" pending={t("resuming")}>
                  {t("tryAgain")}
                </SubmitButton>
              </form>
            )}
            {s.owned && (
              <form action={removeSourceAction.bind(null, s.id)}>
                <SubmitButton className="tool" pending={t("removing")}>
                  {t("remove")}
                </SubmitButton>
              </form>
            )}
          </div>
        )}
      </div>
      <ActionSwitch on={s.enabled} action={toggleSourceAction.bind(null, s.id)} label={t("useSourceAria", { name: s.name })} />
    </li>
  );
}

export default async function SourcesPage({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const user = await requireUser();
  const t = await getTranslations("SourcesPage");
  const tu = await getTranslations("Units");
  const locale = await getLocale();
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
  // Group sources by country for country-based browsing.
  // Country codes are ISO 3166-1 alpha-2; "und" = unknown.
  const countryOrder: string[] = ["ET", "US", "GB", "DE", "FR", "QA", "AU", "NL", "IN", "CA", "SE", "NO", "DK", "FI", "PT", "ES", "IT", "BE", "CH", "AE"];
  const allByCountry = countryOrder.reduce((acc, country) => {
    acc[country] = all.filter((s) => s.enabled && s.country !== null && s.country === country);
    return acc;
  }, {} as Record<string, typeof all>);
  // Add remaining countries not in the explicit order.
  const remainingCountries = all.filter((s) => s.country !== null && !countryOrder.includes(s.country) && s.country !== "und");
  remainingCountries.forEach((s) => {
    const c = s.country!;
    if (!allByCountry[c]) allByCountry[c] = [];
    allByCountry[c].push(s);
  });
  // Sort countries by number of sources (desc), then alphabetically.
  const orderedCountries = Object.keys(allByCountry).sort((a, b) => {
    const sa = allByCountry[a]?.length ?? 0;
    const sb = allByCountry[b]?.length ?? 0;
    if (sa !== sb) return sb - sa;
    return a.localeCompare(b);
  });
  const allByCountryOrdered = orderedCountries.reduce((acc, country) => {
    acc[country] = allByCountry[country] ?? [];
    return acc;
  }, {} as Record<string, typeof all>);
  const options = allTopics.map((topic) => ({ id: topic.id, name: topicName(locale, topic.id, topic.name) }));
  const followed = await db
    .select({ topicId: userTopics.topicId })
    .from(userTopics)
    .where(and(eq(userTopics.userId, user.id), eq(userTopics.enabled, true)));
  const defaultTopic = followed[0]?.topicId ?? allTopics[0]?.id ?? "world";

  return (
    <>
      <PageHeader title={t("title")}>{t("intro")}</PageHeader>

      <section aria-labelledby="add" className="rounded-2xl border border-line-strong bg-raise p-5">
        <h2 id="add" className="text-lg font-bold">
          {t("addTitle")}
        </h2>
        <p className="mb-4 mt-1 text-[0.95rem] text-mute">{t("addDesc")}</p>
        <AddSourceForm topics={options} defaultTopic={defaultTopic} />
      </section>

      {attention.length > 0 && (
        <section aria-labelledby="attention" className="mt-10">
          <h2 id="attention" className="text-xl font-extrabold tracking-tight">
            {t("attention")}
          </h2>
          <p className="mt-1 text-mute">{t("attentionDesc")}</p>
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
            {t("mine")}
          </h2>
          <ul className="mt-2 divide-y divide-line border-y border-line">
            {mine.map((s) => (
              <SourceRow key={s.id} s={s} now={now} />
            ))}
          </ul>
        </section>
      )}

    {/* Country-based source packs: Ethiopia first, then 20 largest countries. */}
    {orderedCountries.length > 0 && (
      <section aria-labelledby="byCountry" className="mt-10">
        <h2 id="byCountry" className="text-xl font-extrabold tracking-tight">
          {t("byCountry")}
        </h2>
        {orderedCountries.map((country) => {
          const countrySources = allByCountryOrdered[country] ?? [];
          if (!countrySources.length) return null;
          const label = country === "ET" ? "Ethiopia & the Horn" : country;
          const srcCount = countrySources.length;
          const failing = countrySources.filter(needsAttention).length;
          return (
            <div key={country} className="mb-8">
              <h3 className="font-bold text-[0.9rem] mb-3">
                {t("country", { country: label })}{failing > 0 && <span className="text-danger ml-2">{t("failing", { count: failing })}</span>}
              </h3>
              <ul className="divide-y divide-line pb-4">
                {countrySources.map((s) => (
                  <SourceRow key={s.id} s={s} now={now} />
                ))}
              </ul>
              <p className="mt-2 text-[0.84rem] text-mute">
                {t("sourcesInCountry", { count: srcCount })}
              </p>
            </div>
          );
        })}
      </section>
    )}

      <section aria-labelledby="all" className="mt-10">
        <h2 id="all" className="text-xl font-extrabold tracking-tight">
          {t("builtIn")}
        </h2>
        <p className="mt-1 text-mute">{t("builtInSummary", { sources: tu("source", { count: all.filter((s) => s.builtin).length }) })}</p>
        <div className="mt-3 border-t border-line">
          {allTopics.map((topic) => {
            const list = all.filter((s) => s.builtin && s.topicId === topic.id);
            if (!list.length) return null;
            const failing = list.filter(needsAttention).length;
            return (
              <details key={topic.id} id={`topic-${topic.id}`} open={openTopic === topic.id || failing > 0} className="group border-b border-line">
                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 py-2 [&::-webkit-details-marker]:hidden">
                  <span className="font-bold">{topicName(locale, topic.id, topic.name)}</span>
                  <span className="flex items-center gap-2 text-[0.88rem] text-mute">
                    {tu("source", { count: list.length })}
                    {failing > 0 && <span className="text-danger">{t("failing", { count: failing })}</span>}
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
          {t("move")}
        </h2>
        <p className="mt-1 text-mute">{t("moveDesc")}</p>
        <p className="mt-4">
          <a href="/api/opml" download className="btn btn-quiet">
            {t("exportAll")}
          </a>
        </p>
        <div className="mt-6 max-w-lg">
          <ImportOpmlForm topics={options} defaultTopic={defaultTopic} />
        </div>
      </section>
    </>
  );
}
