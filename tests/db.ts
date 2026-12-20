import { sql } from "drizzle-orm";
import { createDb, MEMORY_URL, type Db } from "@/db/client";
import { users, userTopics } from "@/db/schema";
import { syncPacks } from "@/packs/sync";

const TABLES = [
  "users",
  "sessions",
  "accounts",
  "verifications",
  "topics",
  "sources",
  "user_topics",
  "user_sources",
  "user_settings",
  "stories",
  "items",
  "story_state",
  "keyword_rules",
  "settings",
  "ingest_runs",
  "locks",
  "events",
];

/** One in-process Postgres (PGlite) per test file, migrated, not seeded. */
export function testDb(): Promise<Db> {
  return createDb(MEMORY_URL, { seed: false });
}

/** Empty every table and restart ids; then load the built-in packs unless seed is false. */
export async function resetDb(db: Db, opts: { seed?: boolean } = {}): Promise<void> {
  await db.execute(sql.raw(`TRUNCATE ${TABLES.join(", ")} RESTART IDENTITY CASCADE`));
  if (opts.seed !== false) await syncPacks(db);
}

let seq = 0;

/** Insert a user row and return its id. Auth sessions are not needed for data-layer tests. */
export async function makeUser(db: Db, patch: Partial<typeof users.$inferInsert> = {}): Promise<string> {
  seq += 1;
  const id = patch.id ?? `user-${seq}`;
  const now = new Date();
  await db.insert(users).values({
    id,
    name: `User ${seq}`,
    email: `${id}@example.com`,
    createdAt: now,
    updatedAt: now,
    ...patch,
  });
  return id;
}

/** Turn a topic on for one user (upsert of the user_topics row). */
export async function followTopic(db: Db, userId: string, topicId: string, boost = 1): Promise<void> {
  await db
    .insert(userTopics)
    .values({ userId, topicId, enabled: true, boost })
    .onConflictDoUpdate({ target: [userTopics.userId, userTopics.topicId], set: { enabled: true, boost } });
}
