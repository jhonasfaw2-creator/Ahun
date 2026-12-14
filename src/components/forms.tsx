"use client";

import { useActionState, useEffect, useState, useTransition } from "react";
import { addSourceAction, importOpmlAction, loginAction, saveDigestAction, sendTestDigestAction, type Notice } from "@/app/actions";
import { SubmitButton } from "@/components/submit-button";

function Result({ state }: { state: Notice | undefined }) {
  if (!state) return null;
  return (
    <p role="status" className={`text-[0.95rem] ${state.ok ? "text-ink" : "text-danger"}`}>
      {state.message}
    </p>
  );
}

interface TopicOption {
  id: string;
  name: string;
}

export function AddSourceForm({ topics, defaultTopic }: { topics: TopicOption[]; defaultTopic: string }) {
  const [state, action] = useActionState(addSourceAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">Link to a site, channel or feed</span>
        <input name="link" type="text" inputMode="url" autoComplete="off" spellCheck={false} placeholder="Paste a link or r/subreddit" className="field" />
      </label>
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-44 flex-1 flex-col gap-1.5">
          <span className="text-sm font-semibold">Topic</span>
          <select name="topic" defaultValue={defaultTopic} className="field">
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
        <SubmitButton pending="Checking link…">Add source</SubmitButton>
      </div>
      <Result state={state} />
    </form>
  );
}

export function ImportOpmlForm({ topics, defaultTopic }: { topics: TopicOption[]; defaultTopic: string }) {
  const [state, action] = useActionState(importOpmlAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-3">
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">OPML file</span>
        <input name="file" type="file" accept=".opml,.xml,text/xml,text/x-opml" className="field file:mr-3 file:rounded-full file:border-0 file:bg-ink file:px-3 file:py-1 file:text-sm file:font-semibold file:text-paper" />
      </label>
      <div className="flex flex-wrap items-end gap-3">
        <label className="flex min-w-44 flex-1 flex-col gap-1.5">
          <span className="text-sm font-semibold">Add them to</span>
          <select name="topic" defaultValue={defaultTopic} className="field">
            {topics.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
        </label>
        <SubmitButton pending="Importing…" className="btn btn-quiet">
          Import
        </SubmitButton>
      </div>
      <Result state={state} />
    </form>
  );
}

export function DigestForm({ enabled, time, to, smtpReady }: { enabled: boolean; time: string; to: string; smtpReady: boolean }) {
  const [state, action] = useActionState(saveDigestAction, undefined);
  return (
    <form action={action} className="flex flex-col gap-4">
      <label className="flex items-center gap-3">
        <input type="checkbox" name="enabled" defaultChecked={enabled} className="h-5 w-5 accent-[var(--ink)]" />
        <span className="font-semibold">Email me the digest every morning</span>
      </label>
      <div className="flex flex-wrap gap-3">
        <label className="flex min-w-56 flex-[2] flex-col gap-1.5">
          <span className="text-sm font-semibold">Send to</span>
          <input name="to" type="email" defaultValue={to} placeholder="you@example.com" autoComplete="email" className="field" />
        </label>
        <label className="flex w-36 flex-col gap-1.5">
          <span className="text-sm font-semibold">At</span>
          <input name="time" type="time" defaultValue={time} className="field" />
        </label>
      </div>
      {!smtpReady && (
        <p className="text-[0.95rem] text-mute">
          Email is not connected yet. Set <code className="rounded bg-line px-1.5 py-0.5 text-[0.85em]">SMTP_URL</code> in your environment to switch it on.
        </p>
      )}
      <div className="flex items-center gap-4">
        <SubmitButton pending="Saving…">Save digest settings</SubmitButton>
        <Result state={state} />
      </div>
    </form>
  );
}

export function TestDigestButton({ disabled }: { disabled: boolean }) {
  const [notice, setNotice] = useState<Notice | undefined>();
  const [pending, start] = useTransition();
  return (
    <div className="flex flex-wrap items-center gap-4">
      <button
        type="button"
        className="btn btn-quiet"
        disabled={disabled || pending}
        onClick={() =>
          start(async () => {
            setNotice(await sendTestDigestAction());
          })
        }
      >
        {pending ? "Sending…" : "Email me today's digest now"}
      </button>
      <Result state={notice} />
    </div>
  );
}

export function LoginForm({ next }: { next: string }) {
  const [state, action] = useActionState(loginAction, undefined);
  // Signing in again means a possibly different person: forget any stories cached for offline reading.
  useEffect(() => {
    navigator.serviceWorker?.controller?.postMessage("clear");
  }, []);
  return (
    <form action={action} className="flex w-full flex-col gap-4">
      <input type="hidden" name="next" value={next} />
      <label className="flex flex-col gap-1.5">
        <span className="text-sm font-semibold">Password</span>
        <input name="password" type="password" autoComplete="current-password" required autoFocus className="field" />
      </label>
      <SubmitButton pending="Signing in…">Sign in</SubmitButton>
      <Result state={state} />
    </form>
  );
}
