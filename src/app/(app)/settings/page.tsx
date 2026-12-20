import type { Metadata } from "next";
import Link from "next/link";
import { getLocale, getTranslations } from "next-intl/server";
import { addKeywordAction, feedSizeAction, logoutAction, removeKeywordAction } from "@/app/actions";
import { getDb } from "@/db/client";
import { keywordRules } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DigestForm } from "@/components/forms";
import { RefreshButton } from "@/components/ingest-watch";
import { LanguagePicker } from "@/components/language-picker";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { ThemePicker } from "@/components/theme-picker";
import { getDigestConfig } from "@/digest/send";
import { aiConfigured, cfg } from "@/lib/env";
import { requireUser } from "@/lib/session";
import { DEFAULT_FEED_SIZE, USER_SETTING, getUserNumberSetting } from "@/lib/settings";
import { shortStamp } from "@/lib/time";
import { getRecentRuns } from "@/stories/queries";

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Meta");
  return { title: t("settings") };
}

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="border-t border-line py-8">
      <h2 id={`${id}-h`} className="text-xl font-extrabold tracking-tight">
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

async function KeywordList({ rules }: { rules: Array<{ id: number; value: string }> }) {
  if (!rules.length) return null;
  const t = await getTranslations("Settings");
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {rules.map((r) => (
        <li key={r.id}>
          <form action={removeKeywordAction.bind(null, r.id)}>
            <button type="submit" className="chip" aria-label={t("removeKeyword", { keyword: r.value })}>
              {r.value}
              <svg className="ml-2" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6 6 18" />
              </svg>
            </button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default async function SettingsPage() {
  const user = await requireUser();
  const t = await getTranslations("Settings");
  const tc = await getTranslations("Common");
  const tl = await getTranslations("Language");
  const tu = await getTranslations("Units");
  const locale = await getLocale();
  const dateLocale = locale === "am" ? "am" : "en-GB";
  const db = getDb();
  const c = cfg();
  const rules = await db.select().from(keywordRules).where(eq(keywordRules.userId, user.id));
  const digest = await getDigestConfig(db, user.id);
  const runs = await getRecentRuns(db);
  const feedSize = await getUserNumberSetting(db, user.id, USER_SETTING.feedSize, DEFAULT_FEED_SIZE);
  const ai = aiConfigured();

  return (
    <>
      <PageHeader title={t("title")} />

      <Section id="appearance" title={t("appearance")}>
        <ThemePicker />
      </Section>

      <Section id="language" title={t("language")}>
        <p className="mb-3 max-w-prose text-sm text-mute">{tl("description")}</p>
        <LanguagePicker />
      </Section>

      <Section id="feed" title={t("dailyFeed")}>
        <form action={feedSizeAction} className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">{t("storiesInList")}</span>
            <select name="size" defaultValue={feedSize} className="field w-44">
              {[10, 15, 20, 30].map((n) => (
                <option key={n} value={n}>
                  {t("storiesCount", { count: n })}
                </option>
              ))}
            </select>
          </label>
          <SubmitButton className="btn btn-quiet" pending={tc("saving")}>
            {t("save")}
          </SubmitButton>
        </form>
        <p className="mt-3 text-sm text-mute">{t("feedNote", { timezone: c.tz })}</p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-bold">{t("hideAbout")}</h3>
            <p className="mt-0.5 text-sm text-mute">{t("hideDesc")}</p>
            <form action={addKeywordAction} className="mt-3 flex gap-2">
              <input type="hidden" name="action" value="mute" />
              <label className="sr-only" htmlFor="mute">
                {t("wordToHide")}
              </label>
              <input id="mute" name="keyword" className="field" placeholder={t("hidePlaceholder")} maxLength={60} autoComplete="off" />
              <SubmitButton className="btn btn-quiet" pending={tc("adding")}>
                {t("hide")}
              </SubmitButton>
            </form>
            <KeywordList rules={rules.filter((r) => r.action === "mute")} />
          </div>
          <div>
            <h3 className="font-bold">{t("showMoreAbout")}</h3>
            <p className="mt-0.5 text-sm text-mute">{t("showMoreDesc")}</p>
            <form action={addKeywordAction} className="mt-3 flex gap-2">
              <input type="hidden" name="action" value="boost" />
              <label className="sr-only" htmlFor="boost">
                {t("wordToBoost")}
              </label>
              <input id="boost" name="keyword" className="field" placeholder={t("boostPlaceholder")} maxLength={60} autoComplete="off" />
              <SubmitButton className="btn btn-quiet" pending={tc("adding")}>
                {t("showMore")}
              </SubmitButton>
            </form>
            <KeywordList rules={rules.filter((r) => r.action === "boost")} />
          </div>
        </div>
      </Section>

      <Section id="digest" title={t("digest")}>
        <DigestForm enabled={digest.enabled} time={digest.time} to={digest.to} smtpReady={digest.smtpReady} />
        <p className="mt-4 text-sm">
          <Link href="/digest" className="font-semibold text-link underline underline-offset-2">
            {t("previewEmail")}
          </Link>
        </p>
      </Section>

      <Section id="creator" title={t("postOutlines")}>
        {ai ? (
          <p className="max-w-prose">{t("aiOn", { provider: c.aiProvider, model: c.aiModel })}</p>
        ) : (
          <>
            <p className="max-w-prose">{t("aiOff")}</p>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-line-strong bg-raise p-4 text-[0.85rem] leading-relaxed">
              {"AHUN_AI_PROVIDER=anthropic\nANTHROPIC_API_KEY=your-key"}
            </pre>
          </>
        )}
      </Section>

      <Section id="updates" title={t("updates")}>
        <div className="flex flex-wrap items-center gap-4">
          <RefreshButton />
          <p className="text-sm text-mute">{t("checksSources", { minutes: c.ingestIntervalMin })}</p>
        </div>
        {runs.length > 0 && (
          <ul className="mt-5 divide-y divide-line border-y border-line text-[0.92rem]">
            {runs.map((r) => (
              <li key={r.id} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5">
                <span className="num font-semibold">{shortStamp(r.startedAt, c.tz, dateLocale)}</span>
                <span className="text-mute">
                  {t("runSummary", {
                    ok: r.sourcesOk,
                    sources: tu("source", { count: r.sourcesTotal }),
                    newItems: tu("newItem", { count: r.newItems }),
                  })}
                  {r.sourcesFailed > 0 && <span className="text-danger">{t("runFailed", { count: r.sourcesFailed })}</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-sm">
          <Link href="/sources" className="font-semibold text-link underline underline-offset-2">
            {t("manageSources")}
          </Link>
        </p>
      </Section>

      <Section id="account" title={t("account")}>
        <p className="max-w-prose">{t("signedInAs", { email: user.email })}</p>
        <form action={logoutAction} className="mt-4">
          <SubmitButton className="btn btn-quiet" pending={tc("signingOut")}>
            {t("signOut")}
          </SubmitButton>
        </form>
      </Section>

      <Section id="about" title={t("about")}>
        <p className="max-w-prose text-mute">{t("aboutText")}</p>
      </Section>
    </>
  );
}
