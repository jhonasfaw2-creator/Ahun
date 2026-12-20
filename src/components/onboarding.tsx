"use client";

import { useActionState } from "react";
import { startAction, type Notice } from "@/app/actions";
import { SubmitButton } from "@/components/submit-button";
import { Sunmark } from "@/components/wordmark";
import { COUNTRIES, LANGUAGES } from "@/lib/countries";

interface TopicOption {
  id: string;
  name: string;
  description: string;
}

/** First run: choose country, language and topics. Nothing is fetched until at least one topic is on. */
export function Onboarding({
  topics,
  defaults,
  complain,
  country,
  language,
}: {
  topics: TopicOption[];
  defaults: string[];
  complain: boolean;
  country: string | null;
  language: string;
}) {
  const [state, action] = useActionState<Notice | undefined, FormData>(startAction, complain ? { ok: false, message: "Pick at least one topic to start your feed." } : undefined);

  return (
    <div>
      <Sunmark size={44} />
      <h1 className="mt-5 text-[2.1rem] font-extrabold leading-[1.05] tracking-[-0.035em] md:text-[2.6rem]">What do you want to follow?</h1>
      <p className="mt-3 max-w-[34rem] text-[1.05rem] text-mute">
        Ahun gathers stories from news sites, YouTube channels, Hacker News and Reddit, merges the duplicates, and gives you one short list a day. You can change topics at any time.
      </p>
      <form action={action} className="mt-8">
        <div className="grid gap-3 sm:grid-cols-2">
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">Country</span>
            <select name="country" required defaultValue={country ?? ""} className="field">
              <option value="" disabled>
                Choose your country
              </option>
              {COUNTRIES.map((c) => (
                <option key={c.code} value={c.code}>
                  {c.name}
                </option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-1.5">
            <span className="text-sm font-semibold">Language</span>
            <select name="language" required defaultValue={language} className="field">
              {LANGUAGES.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.name}
                </option>
              ))}
            </select>
          </label>
        </div>
        <fieldset className="mt-7">
          <legend className="text-sm font-semibold">Topics to follow</legend>
          <div className="mt-2.5 grid gap-2.5 sm:grid-cols-2">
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
        {state && !state.ok && (
          <p role="alert" className="mt-4 text-danger">
            {state.message}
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
