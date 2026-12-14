import { startAction } from "@/app/actions";
import { SubmitButton } from "@/components/submit-button";
import { Sunmark } from "@/components/wordmark";
import type { Topic } from "@/db/schema";

/** First run: choose what to follow. Nothing is fetched until at least one topic is on. */
export function Onboarding({ topics, defaults, complain }: { topics: Topic[]; defaults: string[]; complain: boolean }) {
  return (
    <div>
      <Sunmark size={44} />
      <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.05] tracking-[-0.035em] md:text-[2.6rem]">What do you want to follow?</h1>
      <p className="mt-3 max-w-[34rem] text-[1.05rem] text-mute">
        Ahun gathers stories from news sites, YouTube channels, Hacker News and Reddit, merges the duplicates, and gives you one short list a day. You can change topics at any time.
      </p>
      <form action={startAction} className="mt-8">
        <fieldset>
          <legend className="sr-only">Topics to follow</legend>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {topics.map((t) => (
              <label
                key={t.id}
                className="group relative flex cursor-pointer items-start gap-3 rounded-2xl border border-line-strong bg-raise px-4 py-3.5 has-[:checked]:border-ink has-[:checked]:shadow-[inset_0_0_0_1px_var(--ink)] has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-link"
              >
                <input type="checkbox" name="topic" value={t.id} defaultChecked={defaults.includes(t.id)} className="peer sr-only" />
                <span
                  aria-hidden="true"
                  className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper text-transparent peer-checked:bg-sun peer-checked:text-sun-ink"
                >
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
                    <path d="m5 12.5 4.5 4.5L19 7.5" />
                  </svg>
                </span>
                <span className="min-w-0">
                  <span className="block font-bold leading-tight">{t.name}</span>
                  <span className="mt-0.5 block text-[0.9rem] leading-snug text-mute">{t.description}</span>
                </span>
              </label>
            ))}
          </div>
        </fieldset>
        {complain && (
          <p role="alert" className="mt-4 text-danger">
            Pick at least one topic to start your feed.
          </p>
        )}
        <div className="mt-7 flex items-center gap-4">
          <SubmitButton pending="Starting…" className="btn btn-sun">
            Start my feed
          </SubmitButton>
          <p className="text-sm text-mute">The first fetch takes about a minute.</p>
        </div>
      </form>
    </div>
  );
}
