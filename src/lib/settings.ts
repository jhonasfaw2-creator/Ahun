import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { locks, settings } from "@/db/schema";

export function getSetting(db: Db, key: string): string | undefined {
  return db.select().from(settings).where(eq(settings.key, key)).get()?.value;
}

export function setSetting(db: Db, key: string, value: string): void {
  db.insert(settings)
    .values({ key, value })
    .onConflictDoUpdate({ target: settings.key, set: { value } })
    .run();
}

export function getNumberSetting(db: Db, key: string, fallback: number): number {
  const n = Number(getSetting(db, key));
  return Number.isFinite(n) && getSetting(db, key) !== undefined ? n : fallback;
}

export const SETTING = {
  onboarded: "onboarded",
  feedSize: "feedSize",
  lastVisitAt: "lastVisitAt",
  prevVisitAt: "prevVisitAt",
  lastIngestAt: "lastIngestAt",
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

export function acquireLock(db: Db, name: string, ttlMs: number, owner: string, now = Date.now()): boolean {
  return db.transaction(
    (tx) => {
      const row = tx.select().from(locks).where(eq(locks.name, name)).get();
      if (row && row.until > now && row.owner !== owner) return false;
      tx.insert(locks)
        .values({ name, until: now + ttlMs, owner })
        .onConflictDoUpdate({ target: locks.name, set: { until: now + ttlMs, owner } })
        .run();
      return true;
    },
    { behavior: "immediate" },
  );
}

export function releaseLock(db: Db, name: string, owner: string): void {
  const row = db.select().from(locks).where(eq(locks.name, name)).get();
  if (row && row.owner === owner) db.delete(locks).where(eq(locks.name, name)).run();
}

export function isLocked(db: Db, name: string, now = Date.now()): boolean {
  const row = db.select().from(locks).where(eq(locks.name, name)).get();
  return !!row && row.until > now;
}
