import { and, eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { locks, settings } from "@/db/schema";

export async function getSetting(db: Db, key: string): Promise<string | undefined> {
  const [row] = await db.select().from(settings).where(eq(settings.key, key)).limit(1);
  return row?.value;
}

export async function setSetting(db: Db, key: string, value: string): Promise<void> {
  await db.insert(settings).values({ key, value }).onConflictDoUpdate({ target: settings.key, set: { value } });
}

export async function getNumberSetting(db: Db, key: string, fallback: number): Promise<number> {
  const raw = await getSetting(db, key);
  const n = Number(raw);
  return raw !== undefined && Number.isFinite(n) ? n : fallback;
}

export const SETTING = {
  onboarded: "onboarded",
  feedSize: "feedSize",
  lastVisitAt: "lastVisitAt",
  prevVisitAt: "prevVisitAt",
  lastIngestAt: "lastIngestAt",
  /** When a refresh was last queued for the worker. */
  ingestQueuedAt: "ingestQueuedAt",
  lastDigestDate: "lastDigestDate",
  lastPruneDate: "lastPruneDate",
  digestEnabled: "digestEnabled",
  digestTime: "digestTime",
  digestTo: "digestTo",
} as const;

export const DEFAULT_FEED_SIZE = 15;

/** A new visit starts when you come back after this long. */
export const SESSION_GAP_MS = 30 * 60 * 1000;

// ---------------------------------------------------------------------------
// Cross-process locks (web server + separate worker)
// ---------------------------------------------------------------------------

export async function acquireLock(db: Db, name: string, ttlMs: number, owner: string, now = Date.now()): Promise<boolean> {
  return db.transaction(async (tx) => {
    // Make sure a row exists, then lock it so two processes cannot both take the lock.
    await tx.insert(locks).values({ name, until: 0, owner: "" }).onConflictDoNothing();
    const [row] = await tx.select().from(locks).where(eq(locks.name, name)).for("update");
    if (row && row.until > now && row.owner !== owner) return false;
    await tx.update(locks).set({ until: now + ttlMs, owner }).where(eq(locks.name, name));
    return true;
  });
}

export async function releaseLock(db: Db, name: string, owner: string): Promise<void> {
  await db.delete(locks).where(and(eq(locks.name, name), eq(locks.owner, owner)));
}

export async function isLocked(db: Db, name: string, now = Date.now()): Promise<boolean> {
  const [row] = await db.select().from(locks).where(eq(locks.name, name)).limit(1);
  return !!row && row.until > now;
}
