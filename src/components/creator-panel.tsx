"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRef, useState, useTransition } from "react";
import { makeOutlineAction, postedStoryAction, saveNotesAction } from "@/app/actions";
import { Icon } from "@/components/icons";
import type { Outline } from "@/creator/outline";

interface Props {
  storyId: number;
  initialNotes: string;
  initialOutline: Outline | null;
  postedLabel: string | null;
  aiReady: boolean;
}

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  return {
    copied,
    copy: async (key: string, text: string) => {
      try {
        await navigator.clipboard.writeText(text);
        setCopied(key);
        window.setTimeout(() => setCopied((c) => (c === key ? null : c)), 1800);
      } catch {
        setCopied(null);
      }
    },
  };
}

function CopyButton({ id, text, label, copied, onCopy }: { id: string; text: string; label: string; copied: string | null; onCopy: (id: string, text: string) => void }) {
  const t = useTranslations("Common");
  return (
    <button type="button" className="tool shrink-0" onClick={() => onCopy(id, text)} aria-label={label}>
      <Icon name={copied === id ? "check" : "copy"} size={16} />
      {copied === id ? t("copied") : t("copy")}
    </button>
  );
}

const isPlaceholder = (s: string) => s.trim().startsWith("[");

export function CreatorPanel({ storyId, initialNotes, initialOutline, postedLabel, aiReady }: Props) {
  const t = useTranslations("Creator");
  const tc = useTranslations("Common");
  const locale = useLocale();
  const [notes, setNotes] = useState(initialNotes);
  const saved = useRef(initialNotes);
  const [noteState, setNoteState] = useState<"idle" | "saving" | "saved">("idle");
  const [outline, setOutline] = useState<Outline | null>(initialOutline);
  const [error, setError] = useState<string | null>(null);
  const [posted, setPosted] = useState<string | null>(postedLabel);
  const [making, startMaking] = useTransition();
  const [, startOther] = useTransition();
  const { copied, copy } = useCopy();

  const persistNotes = () => {
    if (notes === saved.current) return;
    setNoteState("saving");
    startOther(async () => {
      await saveNotesAction(storyId, notes);
      saved.current = notes;
      setNoteState("saved");
    });
  };

  const make = () => {
    setError(null);
    startMaking(async () => {
      if (notes !== saved.current) {
        await saveNotesAction(storyId, notes);
        saved.current = notes;
        setNoteState("saved");
      }
      const res = await makeOutlineAction(storyId);
      if (res.ok) setOutline(res.outline);
      else setError(res.error);
    });
  };

  const togglePosted = () => {
    const next = posted === null;
    setPosted(next ? new Date().toLocaleDateString(locale === "am" ? "am" : "en-GB", { day: "numeric", month: "short" }) : null);
    startOther(async () => {
      await postedStoryAction(storyId, next);
    });
  };

  const script = outline ? [outline.hooks[0], ...outline.points, outline.take, outline.closing].join("\n\n") : "";
  const caption = outline ? `${outline.caption}\n\n${outline.hashtags.join(" ")}` : "";

  return (
    <section aria-labelledby="creator-heading" className="mt-14 border-t border-line pt-8">
      <h2 id="creator-heading" className="text-2xl font-extrabold tracking-tight">
        {t("title")}
      </h2>
      <p className="mt-1 max-w-prose text-mute">{t("intro")}</p>

      <label htmlFor="angle" className="mt-6 block text-sm font-semibold">
        {t("angle")}
      </label>
      <textarea
        id="angle"
        value={notes}
        rows={4}
        maxLength={8000}
        onChange={(e) => {
          setNotes(e.target.value);
          setNoteState("idle");
        }}
        onBlur={persistNotes}
        placeholder={t("anglePlaceholder")}
        className="field mt-1.5 resize-y leading-relaxed"
      />
      <div className="mt-3 flex flex-wrap items-center gap-4">
        <button type="button" className="btn btn-sun" onClick={make} disabled={making} aria-busy={making}>
          <Icon name="spark" size={18} />
          {making ? t("building") : outline ? t("rebuild") : t("make")}
        </button>
        <span role="status" className="text-sm text-mute">
          {noteState === "saving" ? t("savingNotes") : noteState === "saved" ? t("notesSaved") : ""}
        </span>
      </div>
      {!aiReady && !outline && (
        <p className="mt-3 max-w-prose text-sm text-mute">{t("noAiNote")}</p>
      )}
      {error && (
        <p role="alert" className="mt-3 text-danger">
          {error}
        </p>
      )}

      {outline && (
        <div className="mt-8 flex flex-col gap-8">
          {outline.notice && (
            <p role="status" className="rounded-xl border border-line-strong bg-raise px-4 py-3 text-[0.95rem] text-mute">
              {outline.notice}
            </p>
          )}

          <div>
            <h3 className="text-lg font-bold">{t("openWith")}</h3>
            <ul className="mt-2 divide-y divide-line border-y border-line">
              {outline.hooks.map((h, i) => (
                <li key={i} className="flex items-start justify-between gap-3 py-3">
                  <p className="text-[1.05rem] leading-snug">{h}</p>
                  <CopyButton id={`hook${i}`} text={h} label={t("copyHook", { number: i + 1 })} copied={copied} onCopy={copy} />
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold">{t("thenSay")}</h3>
            <ol className="mt-2 list-decimal space-y-2.5 pl-6 marker:font-bold marker:text-mute">
              {outline.points.map((p, i) => (
                <li key={i} className={`text-[1.05rem] leading-snug ${isPlaceholder(p) ? "text-mute" : ""}`}>
                  {p}
                </li>
              ))}
            </ol>
          </div>

          <div>
            <h3 className="text-lg font-bold">{t("yourTake")}</h3>
            <p className={`mt-2 text-[1.05rem] leading-snug ${isPlaceholder(outline.take) ? "text-mute" : ""}`}>{outline.take}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold">{t("closeWith")}</h3>
            <p className="mt-2 text-[1.05rem] leading-snug">{outline.closing}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold">{t("caption")}</h3>
            <p className="mt-2 text-[1.05rem] leading-snug">{outline.caption}</p>
            <p className="mt-1.5 text-link">{outline.hashtags.join(" ")}</p>
          </div>

          <div>
            <h3 className="text-lg font-bold">{t("creditSources")}</h3>
            <ul className="mt-2 space-y-1 text-[0.95rem] text-mute">
              {outline.sources.map((s, i) => (
                <li key={i} className="break-words">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap items-center gap-3 border-t border-line pt-5">
            <button type="button" className="btn btn-quiet" onClick={() => copy("script", script)}>
              <Icon name={copied === "script" ? "check" : "copy"} size={17} />
              {copied === "script" ? tc("copied") : t("copyScript")}
            </button>
            <button type="button" className="btn btn-quiet" onClick={() => copy("caption", caption)}>
              <Icon name={copied === "caption" ? "check" : "copy"} size={17} />
              {copied === "caption" ? tc("copied") : t("copyCaption")}
            </button>
            <span className="num text-sm text-mute">{t("seconds", { seconds: outline.seconds })}</span>
          </div>
        </div>
      )}

      <div className="mt-10 flex flex-wrap items-center gap-4 border-t border-line pt-6">
        {posted ? (
          <>
            <p className="font-semibold">{t("postedOn", { date: posted })}</p>
            <button type="button" className="tool" onClick={togglePosted}>
              <Icon name="undo" size={16} />
              {tc("undo")}
            </button>
          </>
        ) : (
          <>
            <button type="button" className="btn btn-quiet" onClick={togglePosted}>
              <Icon name="check" size={18} />
              {t("iPosted")}
            </button>
            <p className="text-sm text-mute">{t("streakNote")}</p>
          </>
        )}
      </div>
    </section>
  );
}
