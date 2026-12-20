import type { Metadata } from "next";
import Link from "next/link";
import { addKeywordAction, feedSizeAction, logoutAction, removeKeywordAction } from "@/app/actions";
import { getDb } from "@/db/client";
import { keywordRules } from "@/db/schema";
import { eq } from "drizzle-orm";
import { DigestForm } from "@/components/forms";
import { RefreshButton } from "@/components/ingest-watch";
import { PageHeader } from "@/components/page-header";
import { SubmitButton } from "@/components/submit-button";
import { ThemePicker } from "@/components/theme-picker";
import { getDigestConfig } from "@/digest/send";
import { aiConfigured, cfg } from "@/lib/env";
import { plural } from "@/lib/format";
import { requireUser } from "@/lib/session";
import { DEFAULT_FEED_SIZE, USER_SETTING, getUserNumberSetting } from "@/lib/settings";
import { shortStamp } from "@/lib/time";
import { getRecentRuns } from "@/stories/queries";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "Settings" };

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

function KeywordList({ rules }: { rules: Array<{ id: number; value: string }> }) {
  if (!rules.length) return null;
  return (
    <ul className="mt-3 flex flex-wrap gap-2">
      {rules.map((r) => (
        <li key={r.id}>
          <form action={removeKeywordAction.bind(null, r.id)}>
            <button type="submit" className="chip" aria-label={`Remove ${r.value}`}>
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
  const db = getDb();
  const c = cfg();
  const rules = await db.select().from(keywordRules).where(eq(keywordRules.userId, user.id));
  const digest = await getDigestConfig(db, user.id);
  const runs = await getRecentRuns(db);
  const feedSize = await getUserNumberSetting(db, user.id, USER_SETTING.feedSize, DEFAULT_FEED_SIZE);
  const ai = aiConfigured();

  return (
    <>
      <PageHeader title="Settings" />

      <Section id="appearance" title="Appearance">
        <ThemePicker />
      </Section>

      <Section id="feed" title="Your daily feed">
        <form action={feedSizeAction} className="flex flex-wrap items-end gap-3">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">Stories in your daily list</span>
            <select name="size" defaultValue={feedSize} className="field w-44">
              {[10, 15, 20, 30].map((n) => (
                <option key={n} value={n}>
                  {n} stories
                </option>
              ))}
            </select>
          </label>
          <SubmitButton className="btn btn-quiet" pending="Saving…">
            Save
          </SubmitButton>
        </form>
        <p className="mt-3 text-sm text-mute">
          A short list is the point: when you reach the end, you are done. Times are shown in {c.tz}.
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div>
            <h3 className="font-bold">Hide stories about</h3>
            <p className="mt-0.5 text-sm text-mute">Stories with these words in the headline or summary never reach your feed.</p>
            <form action={addKeywordAction} className="mt-3 flex gap-2">
              <input type="hidden" name="action" value="mute" />
              <label className="sr-only" htmlFor="mute">
                Word to hide
              </label>
              <input id="mute" name="keyword" className="field" placeholder="e.g. celebrity" maxLength={60} autoComplete="off" />
              <SubmitButton className="btn btn-quiet" pending="Adding…">
                Hide
              </SubmitButton>
            </form>
            <KeywordList rules={rules.filter((r) => r.action === "mute")} />
          </div>
          <div>
            <h3 className="font-bold">Show more about</h3>
            <p className="mt-0.5 text-sm text-mute">Stories with these words rank higher in your list.</p>
            <form action={addKeywordAction} className="mt-3 flex gap-2">
              <input type="hidden" name="action" value="boost" />
              <label className="sr-only" htmlFor="boost">
                Word to boost
              </label>
              <input id="boost" name="keyword" className="field" placeholder="e.g. ransomware" maxLength={60} autoComplete="off" />
              <SubmitButton className="btn btn-quiet" pending="Adding…">
                Show more
              </SubmitButton>
            </form>
            <KeywordList rules={rules.filter((r) => r.action === "boost")} />
          </div>
        </div>
      </Section>

      <Section id="digest" title="Morning digest">
        <DigestForm enabled={digest.enabled} time={digest.time} to={digest.to} smtpReady={digest.smtpReady} />
        <p className="mt-4 text-sm">
          <Link href="/digest" className="font-semibold text-link underline underline-offset-2">
            Preview today’s email
          </Link>
        </p>
      </Section>

      <Section id="creator" title="Post outlines">
        {ai ? (
          <p className="max-w-prose">
            AI outlines are on, using <span className="font-semibold">{c.aiProvider}</span> with <span className="font-semibold">{c.aiModel}</span>. Your key stays on your server and is only used when you press Make a post.
          </p>
        ) : (
          <>
            <p className="max-w-prose">Outlines work without AI: Ahun builds hooks, key points and a caption from the story text and your angle. To have an AI write the script instead, add your own key to the environment and restart:</p>
            <pre className="mt-3 overflow-x-auto rounded-xl border border-line-strong bg-raise p-4 text-[0.85rem] leading-relaxed">
              {"AHUN_AI_PROVIDER=anthropic\nANTHROPIC_API_KEY=your-key"}
            </pre>
          </>
        )}
      </Section>

      <Section id="updates" title="Updates">
        <div className="flex flex-wrap items-center gap-4">
          <RefreshButton />
          <p className="text-sm text-mute">Ahun checks your sources about every {c.ingestIntervalMin} minutes by itself.</p>
        </div>
        {runs.length > 0 && (
          <ul className="mt-5 divide-y divide-line border-y border-line text-[0.92rem]">
            {runs.map((r) => (
              <li key={r.id} className="flex flex-wrap items-baseline justify-between gap-x-4 py-2.5">
                <span className="num font-semibold">{shortStamp(r.startedAt, c.tz)}</span>
                <span className="text-mute">
                  {r.sourcesOk} of {plural(r.sourcesTotal, "source")} worked, {plural(r.newItems, "new item")}
                  {r.sourcesFailed > 0 && <span className="text-danger">, {r.sourcesFailed} failed</span>}
                </span>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-4 text-sm">
          <Link href="/sources" className="font-semibold text-link underline underline-offset-2">
            Manage sources
          </Link>
        </p>
      </Section>

      <Section id="account" title="Account">
        <p className="max-w-prose">
          Signed in as <span className="font-semibold">{user.email}</span>.
        </p>
        <form action={logoutAction} className="mt-4">
          <SubmitButton className="btn btn-quiet" pending="Signing out…">
            Sign out
          </SubmitButton>
        </form>
      </Section>

      <Section id="about" title="About">
        <p className="max-w-prose text-mute">
          Ahun means “now” in Amharic. It is an open-source news reader you host yourself: no tracking, no algorithm except the one you can read in the code.
        </p>
      </Section>
    </>
  );
}
