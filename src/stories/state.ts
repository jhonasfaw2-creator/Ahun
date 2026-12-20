import { and, eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { keywordRules, stories, storyState, type StoryState } from "@/db/schema";
import { SESSION_GAP_MS, USER_SETTING, getUserNumberSetting, setUserSetting } from "@/lib/settings";
import { EVENT, recordEvent } from "@/events/record";

type Patch = Partial<Pick<StoryState, "savedAt" | "readAt" | "dismissedAt" | "postedAt" | "notes" | "outline">>;

/** Create or update one user's state for a story. Returns false when the story does not exist. */
export async function patchState(db: Db, userId: string, storyId: number, patch: Patch, now = Date.now()): Promise<boolean> {
  const [exists] = await db.select({ id: stories.id }).from(stories).where(eq(stories.id, storyId)).limit(1);
  if (!exists) return false;
  await db
    .insert(storyState)
    .values({ userId, storyId, updatedAt: now, ...patch })
    .onConflictDoUpdate({ target: [storyState.userId, storyState.storyId], set: { ...patch, updatedAt: now } });
  return true;
}

export const setSaved = (db: Db, userId: string, id: number, on: boolean, now = Date.now()) => patchState(db, userId, id, { savedAt: on ? now : null }, now);
export const setRead = (db: Db, userId: string, id: number, on: boolean, now = Date.now()) => patchState(db, userId, id, { readAt: on ? now : null }, now);
export const setDismissed = (db: Db, userId: string, id: number, on: boolean, now = Date.now()) => patchState(db, userId, id, { dismissedAt: on ? now : null }, now);
export const setPosted = (db: Db, userId: string, id: number, on: boolean, now = Date.now()) => patchState(db, userId, id, { postedAt: on ? now : null }, now);
export const saveNotes = (db: Db, userId: string, id: number, notes: string, now = Date.now()) => patchState(db, userId, id, { notes: notes.slice(0, 8000) }, now);

export async function markManyRead(db: Db, userId: string, ids: number[], now = Date.now()): Promise<void> {
  await db.transaction(async (tx) => {
    for (const id of ids) await patchState(tx as unknown as Db, userId, id, { readAt: now }, now);
  });
}

// --- keyword rules -----------------------------------------------------------

export async function addKeywordRule(db: Db, userId: string, action: "mute" | "boost", value: string, now = Date.now()): Promise<boolean> {
  const v = value.trim().toLowerCase().slice(0, 60);
  if (v.length < 2) return false;
  await db.insert(keywordRules).values({ userId, action, value: v, createdAt: now }).onConflictDoNothing();
  return true;
}

/** Delete a rule only when it belongs to this user. */
export async function removeKeywordRule(db: Db, userId: string, id: number): Promise<void> {
  await db.delete(keywordRules).where(and(eq(keywordRules.userId, userId), eq(keywordRules.id, id)));
}

// --- visits (powers "new since you last opened") ------------------------------

export async function recordVisit(db: Db, userId: string, now = Date.now()): Promise<void> {
  const last = await getUserNumberSetting(db, userId, USER_SETTING.lastVisitAt, 0);
  if (last === 0) {
    await setUserSetting(db, userId, USER_SETTING.lastVisitAt, String(now));
    await recordEvent(db, userId, EVENT.appOpened, { newSession: true, returning: false }, now);
    return;
  }
  if (now - last > SESSION_GAP_MS) {
    await setUserSetting(db, userId, USER_SETTING.prevVisitAt, String(last));
    await recordEvent(db, userId, EVENT.appOpened, { newSession: true, returning: true }, now);
  }
  await setUserSetting(db, userId, USER_SETTING.lastVisitAt, String(now));
}
