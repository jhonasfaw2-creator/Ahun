"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState, useTransition, type ReactNode } from "react";
import { hideStoryAction, readStoryAction, saveStoryAction } from "@/app/actions";
import { Icon } from "@/components/icons";

type Mode = "feed" | "list";

/** Wraps a story row with its actions. Marking read or hiding collapses the row with an Undo. */
export function StoryShell({ id, saved, mode, children }: { id: number; saved: boolean; mode: Mode; children: ReactNode }) {
  const t = useTranslations("StoryActions");
  const tc = useTranslations("Common");
  const [isSaved, setSaved] = useState(saved);
  const [gone, setGone] = useState<null | "read" | "hidden">(null);
  const [, start] = useTransition();

  if (gone) {
    return (
      <div role="status" className="flex items-center justify-between gap-3 border-b border-line py-3 text-[0.95rem] text-mute">
        <span>{gone === "read" ? t("markedRead") : t("hidden")}</span>
        <button
          type="button"
          className="tool"
          onClick={() => {
            const was = gone;
            setGone(null);
            start(async () => {
              if (was === "read") await readStoryAction(id, false);
              else await hideStoryAction(id, false);
            });
          }}
        >
          <Icon name="undo" size={16} />
          {tc("undo")}
        </button>
      </div>
    );
  }

  return (
    <article className="relative border-b border-line py-6">
      {children}
      <div className="relative z-10 -ml-2.5 mt-3 flex flex-wrap items-center gap-0.5">
        <button
          type="button"
          className="tool"
          aria-pressed={isSaved}
          onClick={() => {
            const next = !isSaved;
            setSaved(next);
            start(async () => {
              await saveStoryAction(id, next);
            });
          }}
        >
          <Icon name="bookmark" size={18} filled={isSaved} />
          {isSaved ? t("saved") : t("save")}
        </button>
        {mode === "feed" && (
          <>
            <button
              type="button"
              className="tool"
              onClick={() => {
                setGone("read");
                start(async () => {
                  await readStoryAction(id, true);
                });
              }}
            >
              <Icon name="check" size={18} />
              {t("markRead")}
            </button>
            <button
              type="button"
              className="tool"
              onClick={() => {
                setGone("hidden");
                start(async () => {
                  await hideStoryAction(id, true);
                });
              }}
            >
              <Icon name="x" size={18} />
              {t("hide")}
            </button>
          </>
        )}
      </div>
    </article>
  );
}

/** The toolbar on a story page. Opening a story marks it read, and you can undo that here. */
export function StoryToolbar({ id, saved, read }: { id: number; saved: boolean; read: boolean }) {
  const t = useTranslations("StoryActions");
  const [isSaved, setSaved] = useState(saved);
  const [isRead, setRead] = useState(true);
  const [, start] = useTransition();

  useEffect(() => {
    if (!read) void readStoryAction(id, true);
    // Runs once per story: opening it counts as reading it.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  return (
    <div className="-ml-2.5 flex flex-wrap items-center gap-0.5">
      <button
        type="button"
        className="tool"
        aria-pressed={isSaved}
        onClick={() => {
          const next = !isSaved;
          setSaved(next);
          start(async () => {
            await saveStoryAction(id, next);
          });
        }}
      >
        <Icon name="bookmark" size={18} filled={isSaved} />
        {isSaved ? t("saved") : t("saveForLater")}
      </button>
      <button
        type="button"
        className="tool"
        aria-pressed={isRead}
        onClick={() => {
          const next = !isRead;
          setRead(next);
          start(async () => {
            await readStoryAction(id, next);
          });
        }}
      >
        <Icon name="check" size={18} />
        {isRead ? t("readUnmark") : t("markRead")}
      </button>
    </div>
  );
}
