import { and, eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { keywordRules, stories, storyState, type StoryState } from "@/db/schema";
import { SESSION_GAP_MS, SETTING, getNumberSetting, setSetting } from "@/lib/settings";

type Patch = Partial<Pick<StoryState, "savedAt" | "readAt" | "dismissedAt" | "postedAt" | "notes" | "outline">>;

/** Create or update the personal state of a story. Returns false when the story does not exist. */
export async function patchState(db: Db, storyId: number, patch: Patch, now = Date.now()): Promise<boolean> {
  const [exists] = await db.select({ id: stories.id }).from(stories).where(eq(stories.id, storyId)).limit(1);
  if (!exists) return false;
  await db
    .insert(storyState)
    .values({ storyId, updatedAt: now, ...patch })
    .onConflictDoUpdate({ target: storyState.storyId, set: { ...patch, updatedAt: now } });
  return true;
}

export const setSaved = (db: Db, id: number, on: boolean, now = Date.now()) => patchState(db, id, { savedAt: on ? now : null }, now);
export const setRead = (db: Db, id: number, on: boolean, now = Date.now()) => patchState(db, id, { readAt: on ? now : null }, now);
export const setDismissed = (db: Db, id: number, on: boolean, now = Date.now()) => patchState(db, id, { dismissedAt: on ? now : null }, now);
export const setPosted = (db: Db, id: number, on: boolean, now = Date.now()) => patchState(db, id, { postedAt: on ? now : null }, now);
export const saveNotes = (db: Db, id: number, notes: string, now = Date.now()) => patchState(db, id, { notes: notes.slice(0, 8000) }, now);

export async function markManyRead(db: Db, ids: number[], now = Date.now()): Promise<void> {
  await db.transaction(async (tx) => {
    for (const id of ids) await patchState(tx as unknown as Db, id, { readAt: now }, now);
  });
}

// --- keyword rules -----------------------------------------------------------

export async function addKeywordRule(db: Db, action: "mute" | "boost", value: string, now = Date.now()): Promise<boolean> {
  const v = value.trim().toLowerCase().slice(0, 60);
  if (v.length < 2) return false;
  await db.insert(keywordRules).values({ action, value: v, createdAt: now }).onConflictDoNothing();
  return true;
}

export async function removeKeywordRule(db: Db, id: number): Promise<void> {
  await db.delete(keywordRules).where(and(eq(keywordRules.id, id)));
}

// --- visits (powers "new since you last opened") ------------------------------

export async function recordVisit(db: Db, now = Date.now()): Promise<void> {
  const last = await getNumberSetting(db, SETTING.lastVisitAt, 0);
  if (last === 0) {
    await setSetting(db, SETTING.lastVisitAt, String(now));
    return;
  }
  if (now - last > SESSION_GAP_MS) await setSetting(db, SETTING.prevVisitAt, String(last));
  await setSetting(db, SETTING.lastVisitAt, String(now));
}
