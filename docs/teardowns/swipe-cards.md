# Teardown: Swipe-through story cards (reference: TikTok full-screen cards)

## 1. Observed behaviour

- Opening the app lands directly on a full-screen card. There is no title screen and no tap needed to start.
- One card fills the screen. The next card is chosen for the viewer, so the only decisions are "next" or "stop".
- A short vertical swipe moves to the next card; the card follows the finger and snaps past a threshold. A small wobble snaps back.
- Swiping back returns to the previous card and remembers where the viewer was.
- A quiet position cue sits at the edge, and the next card is already ready so the swap feels instant.
- Actions sit on the card and apply to the current card, with immediate feedback.
- The reference feed never ends and learns from every gesture. That is the part we deliberately do not copy.

## 2. Published evidence

- ByteDance, *Monolith: Real Time Recommendation System With Collisionless Embedding Table* (KDD 2022, arXiv:2209.07663) — the paper the design spec points to for full-screen cards, instant start and online taste updates.
- TikTok newsroom and app store notes — the "For You" feed is an instant, full-screen, endless feed; the first screen is content, not a menu.
- Nielsen Norman Group, *Infinite Scrolling Is Not for Every Website* (2019) — paging preserves position and lets people stop; endless feeds hide the end and cost recall.
- W3C WAI, *ARIA Authoring Practices: Carousel pattern* (https://www.w3.org/WAI/ARIA/apg/patterns/carousel/) — labelled region, keyboard previous/next controls, live position, and no forced auto-advance.

## 3. The mechanism

One decision per screen removes the cost of choosing what to read next. The brief is already ranked and finite, so a gesture can map cleanly to "next story" without any client-side recommendation loop. Showing the count and ending on a caught-up panel turns a deck into a short, finishable brief instead of an endless feed.

## 4. Take / reject

- **Take:** instant start on the first story; one story per card using the same content as the list; finger-following drag with a snap threshold and edge resistance (horizontal here, because vertical is already the page scroll); visible position counter; an explicit end panel; keyboard arrow keys and visible Back/Next controls.
- **Take:** card actions match the list (Save, Mark read, Hide) with Undo, and Mark read/Hide advance to the next card.
- **Reject:** infinite supply, autoplay and client-side taste learning. The brief is finite, ranked server-side and ends on "You're caught up" (anti-goal: endless feed as the default).
- **Reject:** hiding navigation behind the gesture only; keyboard and buttons always work.
- **Reject:** marking a story read just because it was swiped past. Swiping only moves; Mark read is an explicit choice.
- **Reject:** keeping the deck going with more loading spinners; a single "Show more" link extends the finite brief only when more unread stories exist.

## 5. Ahun spec

- **Entry:** a "Read today as cards" link beside the day line on Today opens `/brief`; "Back to the list" returns. Only today's unread brief opens the deck, and an empty brief redirects to Today.
- **Deck:** one story per card with the same `StoryRow` content (headline, summary, spread line, topic, source info, time) and the lead image when present. Tapping the story opens `/story/[id]`; the action row sits above the story link overlay.
- **Gestures (`src/brief/swipe.ts`):** pointer events with `touch-action: pan-y`, one pointer at a time. A drag becomes horizontal after 8px, must dominate vertically, and commits after 20% of the card width (minimum 24px, capped at 96px on wide screens). Dragging left goes to the next card, right to the previous one. The ends give 30% resistance. A tap still follows the story link; a drag suppresses the click.
- **Controls:** Back and Next buttons, ArrowLeft/ArrowRight anywhere on the page (ignored while typing in an input, textarea, select or contentEditable field), a live "Story N of M" counter, slide semantics with off-screen slides made inert, and screen-reader instructions.
- **Actions:** Save toggles in place; Mark read and Hide call the existing server actions, show a status with Undo, and advance. Undo restores the story and returns to it; a dismissed card revisited with Back shows its status with Undo. Swiping or pressing Next never marks a story read.
- **End:** passing or finishing the last card shows "You're caught up" with "Back to the list" and, when more stories exist, "Show 10 more" (`?more=N+1`), which starts the enlarged deck from the first card.
- **Edge cases:** vertical swipes scroll the page; pointer cancel snaps back; reduced motion disables the slide animation; the active slide is the only interactive one; a single card still shows progress and ends normally.
- **Data:** no schema change. Uses `getToday`, `StoryRow`, `CaughtUp`, `saveStoryAction`, `readStoryAction`, `hideStoryAction`.

## 6. Success metric

Share of today-brief sessions that use Cards, and brief completion rate for card sessions compared with list sessions. Target after two beta weeks: at least 20% of brief sessions open Cards, and Cards completion within 5 percentage points of list mode.
