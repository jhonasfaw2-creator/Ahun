import { beforeAll, describe, expect, it } from "vitest";
import { eq, sql } from "drizzle-orm";
import { migrateDb, openDb, type Db } from "@/db/client";
import { stories, topics, userTopics } from "@/db/schema";
import { followTopic, makeUser, resetDb, testDb } from "./db";

let db: Db;
beforeAll(async () => {
  db = await testDb();
});

describe("database", () => {
  it("applies migrations with pgvector", async () => {
    const r = await db.execute(sql`select extname from pg_extension where extname = 'vector'`);
    expect((r as unknown as { rows: unknown[] }).rows).toHaveLength(1);
  });

  it("round-trips millisecond timestamps", async () => {
    await resetDb(db, { seed: false });
    await db.insert(topics).values({ id: "t", name: "T" });
    const t = 1_800_000_000_123;
    const [row] = await db
      .insert(stories)
      .values({ topicId: "t", headline: "h", firstAt: t, lastAt: t, createdAt: t, updatedAt: t })
      .returning();
    const [back] = await db.select().from(stories).where(eq(stories.id, row.id));
    expect(back.firstAt).toBe(t);
    expect(typeof back.lastAt).toBe("number");
  });

  it("booleans are booleans", async () => {
    await resetDb(db, { seed: false });
    const user = await makeUser(db);
    await db.insert(topics).values({ id: "b", name: "B" });
    await followTopic(db, user, "b");
    const [back] = await db.select().from(userTopics).where(eq(userTopics.topicId, "b"));
    expect(back.enabled).toBe(true);
  });

  it("reports an unreachable database clearly", async () => {
    const bad = openDb("postgres://ahun:secret@127.0.0.1:1/ahun");
    const err = await migrateDb(bad).then(() => null, (e: Error) => e);
    expect(err?.message).toMatch(/^Cannot reach Postgres at 127\.0\.0\.1:1:/);
    expect(err?.message).not.toContain("secret");
  });
});
