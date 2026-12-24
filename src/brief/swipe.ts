/**
 * Pure navigation logic for the swipe-through brief. The component only handles
 * scroll, keys and animation; everything that decides "where am I" lives here.
 */

export type SwipeDirection = "next" | "prev";

/** How far a horizontal drag must travel to turn the page, as a share of the card width. */
export const SWIPE_SHARE = 0.2;
/** Below this many pixels a drag is a wobble, not a gesture. */
const MIN_SWIPE_PX = 24;
/** A wide desktop card should not need a huge arm swing to turn the page. */
const MAX_SWIPE_PX = 96;

/** Keep an index inside the deck. An empty deck always points at 0. */
export function clampIndex(index: number, total: number): number {
  if (total <= 0) return 0;
  if (!Number.isFinite(index)) return 0;
  return Math.min(Math.max(Math.round(index), 0), total - 1);
}

/** Move `delta` slides from `index`, stopping at both ends. */
export function stepIndex(index: number, delta: number, total: number): number {
  return clampIndex(index + delta, total);
}

/** Where a card stands in the deck: "2 of 12" and how much of the deck is behind you (0 to 1). */
export function briefProgress(index: number, total: number): { position: number; total: number; fraction: number } {
  if (total <= 0) return { position: 0, total: 0, fraction: 0 };
  const i = clampIndex(index, total);
  return { position: i + 1, total, fraction: total === 1 ? 1 : i / (total - 1) };
}

/** Which way a drag turns the page, or null when it is a scroll or too small to count. */
export function swipeIntent(dx: number, dy: number, width: number): SwipeDirection | null {
  if (!Number.isFinite(dx) || !Number.isFinite(dy)) return null;
  // A mostly vertical drag belongs to the page, not to the deck.
  if (Math.abs(dx) <= Math.abs(dy)) return null;
  const need = Math.min(Math.max(MIN_SWIPE_PX, width * SWIPE_SHARE), MAX_SWIPE_PX);
  if (Math.abs(dx) < need) return null;
  return dx < 0 ? "next" : "prev";
}
