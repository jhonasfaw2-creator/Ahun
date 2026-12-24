"use client";

import { useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState, useTransition, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";
import { hideStoryAction, readStoryAction, saveStoryAction } from "@/app/actions";
import { Icon } from "@/components/icons";
import { briefProgress, stepIndex, swipeIntent } from "@/brief/swipe";

export interface BriefSlide {
  id: number;
  saved: boolean;
  content: ReactNode;
}

type GoneKind = "read" | "hidden";

interface Notice {
  id: number;
  kind: GoneKind;
}

/** Movement below this is a tap, not a drag. */
const DRAG_SLOP = 8;

/**
 * The brief as one story per card. A short horizontal drag, the arrow keys or
 * the buttons turn the page. Save, mark read and hide act on the current card
 * with an Undo; swiping alone never marks a story read. The deck ends on
 * "You're caught up" instead of another card.
 */
export function BriefCards({ cards, done }: { cards: BriefSlide[]; done: ReactNode }) {
  const t = useTranslations("Brief");
  const ta = useTranslations("StoryActions");
  const tc = useTranslations("Common");
  const deck = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; y: number; id: number } | null>(null);
  const suppressClick = useRef(false);
  const clearSuppress = useRef<number | undefined>(undefined);
  const [index, setIndex] = useState(0);
  const [offset, setOffset] = useState(0);
  const [isDragging, setDragging] = useState(false);
  const [saved, setSaved] = useState<Record<number, boolean>>(() => Object.fromEntries(cards.map((card) => [card.id, card.saved])));
  const [gone, setGone] = useState<Record<number, GoneKind>>({});
  const [notice, setNotice] = useState<Notice | null>(null);
  const [, start] = useTransition();

  const slides = cards.length + 1;
  const progress = briefProgress(index, cards.length);

  const goTo = useCallback(
    (next: number) => {
      setIndex(Math.min(Math.max(next, 0), slides - 1));
      setOffset(0);
    },
    [slides],
  );

  useEffect(() => () => window.clearTimeout(clearSuppress.current), []);

  // Arrow keys work anywhere on the page, except while someone is typing somewhere else.
  useEffect(() => {
    const onKeyDown = (event: globalThis.KeyboardEvent) => {
      if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName))) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        goTo(stepIndex(index, 1, slides));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goTo(stepIndex(index, -1, slides));
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [goTo, index, slides]);

  const dismiss = (id: number, kind: GoneKind) => {
    setGone((previous) => ({ ...previous, [id]: kind }));
    setNotice({ id, kind });
    start(async () => {
      if (kind === "read") await readStoryAction(id, true);
      else await hideStoryAction(id, true);
    });
    goTo(index + 1);
  };

  const undo = (id: number) => {
    const kind = gone[id];
    if (!kind) return;
    setGone((previous) => {
      const next = { ...previous };
      delete next[id];
      return next;
    });
    setNotice((previous) => (previous?.id === id ? null : previous));
    start(async () => {
      if (kind === "read") await readStoryAction(id, false);
      else await hideStoryAction(id, false);
    });
    const at = cards.findIndex((card) => card.id === id);
    if (at >= 0) goTo(at);
  };

  const toggleSaved = (id: number) => {
    const next = !saved[id];
    setSaved((previous) => ({ ...previous, [id]: next }));
    start(async () => {
      await saveStoryAction(id, next);
    });
  };

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (drag.current) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    suppressClick.current = false;
    drag.current = { x: event.clientX, y: event.clientY, id: event.pointerId };
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    // A vertical drag belongs to the page, not to the deck.
    if (Math.abs(dy) > Math.abs(dx)) {
      setOffset(0);
      return;
    }
    if (Math.abs(dx) > DRAG_SLOP) {
      suppressClick.current = true;
      if (!event.currentTarget.hasPointerCapture(event.pointerId)) {
        event.currentTarget.setPointerCapture(event.pointerId);
      }
    }
    // Resist the drag at both ends, so the deck does not slide into nothing.
    const atStart = index === 0 && dx > 0;
    const atEnd = index === slides - 1 && dx < 0;
    setOffset(atStart || atEnd ? dx / 3 : dx);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    const active = drag.current;
    if (!active || active.id !== event.pointerId) return;
    drag.current = null;
    const dx = event.clientX - active.x;
    const dy = event.clientY - active.y;
    const width = deck.current?.clientWidth ?? 0;
    const intent = swipeIntent(dx, dy, width);
    setDragging(false);
    setOffset(0);
    if (suppressClick.current) {
      window.clearTimeout(clearSuppress.current);
      clearSuppress.current = window.setTimeout(() => {
        suppressClick.current = false;
      }, 350);
    }
    if (intent) goTo(stepIndex(index, intent === "next" ? 1 : -1, slides));
  };

  const onClickCapture = (event: ReactMouseEvent<HTMLDivElement>) => {
    if (!suppressClick.current) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  };

  const positionLabel = index < cards.length ? t("position", { position: progress.position, total: progress.total }) : t("finished");

  return (
    <div>
      <p id="brief-deck-help" className="sr-only">{t("deckHelp")}</p>
      <div className="flex items-center justify-between gap-3">
        <p className="num text-sm font-semibold text-mute" aria-live="polite">
          {positionLabel}
        </p>
        <p className="hidden text-sm text-mute sm:block">{t("swipeHint")}</p>
      </div>
      <div className="mt-2 h-0.5 w-full overflow-hidden rounded-full bg-line" aria-hidden="true">
        <div
          className="h-full bg-ink transition-[width] duration-300"
          style={{ width: `${Math.round((index >= cards.length ? 1 : index / cards.length) * 100)}%` }}
        />
      </div>

      {notice && (
        <div role="status" className="mt-3 flex items-center justify-between gap-3 rounded-2xl border border-line bg-raise px-3.5 py-1 text-sm">
          <span>{notice.kind === "read" ? ta("markedRead") : ta("hidden")}</span>
          <button type="button" className="tool" onClick={() => undo(notice.id)}>
            <Icon name="undo" size={16} />
            {tc("undo")}
          </button>
        </div>
      )}

      <div
        ref={deck}
        role="region"
        aria-roledescription="carousel"
        aria-label={t("cardsAria")}
        aria-describedby="brief-deck-help"
        tabIndex={0}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={() => {
          drag.current = null;
          setDragging(false);
          setOffset(0);
          suppressClick.current = false;
        }}
        onClickCapture={onClickCapture}
        onDragStart={(event) => event.preventDefault()}
        className="mt-4 overflow-hidden"
        style={{ touchAction: "pan-y" }}
      >
        <div
          className={`flex items-stretch ${isDragging ? "" : "transition-transform duration-300 ease-out"}`}
          style={{ transform: `translateX(calc(${-index * 100}% + ${offset}px))` }}
        >
          {cards.map((card, i) => {
            const status = gone[card.id] ?? null;
            const active = i === index;
            return (
              <section
                key={card.id}
                role="group"
                aria-roledescription="slide"
                aria-label={t("cardOf", { position: i + 1, total: cards.length })}
                inert={!active}
                className="flex w-full shrink-0 flex-col border-b border-line pb-6"
              >
                <div className="relative flex-1">{card.content}</div>
                <div className="relative z-10 flex flex-wrap items-center gap-0.5 pt-5">
                  <button type="button" className="tool" onClick={() => goTo(index - 1)} disabled={index === 0}>
                    <Icon name="back" size={18} />
                    {t("back")}
                  </button>
                  {status ? (
                    <>
                      <span className="px-2 text-sm text-mute">{status === "read" ? ta("markedRead") : ta("hidden")}</span>
                      <button type="button" className="tool" onClick={() => undo(card.id)}>
                        <Icon name="undo" size={16} />
                        {tc("undo")}
                      </button>
                    </>
                  ) : (
                    <>
                      <button type="button" className="tool" aria-pressed={!!saved[card.id]} onClick={() => toggleSaved(card.id)}>
                        <Icon name="bookmark" size={18} filled={!!saved[card.id]} />
                        {saved[card.id] ? ta("saved") : ta("save")}
                      </button>
                      <button type="button" className="tool" onClick={() => dismiss(card.id, "read")}>
                        <Icon name="check" size={18} />
                        {ta("markRead")}
                      </button>
                      <button type="button" className="tool" onClick={() => dismiss(card.id, "hidden")}>
                        <Icon name="x" size={18} />
                        {ta("hide")}
                      </button>
                    </>
                  )}
                  <button type="button" className="btn btn-quiet ml-auto" onClick={() => goTo(index + 1)}>
                    {i === cards.length - 1 ? t("finish") : t("next")}
                  </button>
                </div>
              </section>
            );
          })}
          <section
            role="group"
            aria-roledescription="slide"
            aria-label={t("finished")}
            inert={index !== cards.length}
            className="w-full shrink-0"
          >
            {done}
          </section>
        </div>
      </div>
    </div>
  );
}
