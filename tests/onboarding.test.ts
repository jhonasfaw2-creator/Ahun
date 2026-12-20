import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { userTopics } from "@/db/schema";
import { getToday } from "@/stories/queries";
import { completeOnboarding, getUser } from "@/lib/users";
import { makeUser, resetDb, testDb } from "./db";

let db: Db;
let user: string;

beforeAll(async () => {
  db = await testDb();
});

beforeEach(async () => {
  await resetDb(db);
  user = await makeUser(db);
});

describe("completeOnboarding", () => {
  it("saves country, language and topics", async () => {
    const r = await completeOnboarding(db, user, { country: "ET", language: "am", topicIds: ["world", "technology"] });
    expect(r).toEqual({ ok: true, topics: 2 });
    const row = await getUser(db, user);
    expect(row).toMatchObject({ country: "ET", language: "am" });
    const followed = await db.select().from(userTopics).where(eq(userTopics.userId, user));
    expect(followed.map((t) => [t.topicId, t.enabled, t.boost]).sort()).toEqual([
      ["technology", true, 1],
      ["world", true, 1],
    ]);
    const feed = await getToday(db, user, { now: Date.now() });
    expect(feed.enabledTopicCount).toBe(2);
    expect(feed.topics.map((t) => t.id).sort()).toEqual(["technology", "world"]);
  });

  it("accepts English and Amharic and rejects other languages", async () => {
    expect(await completeOnboarding(db, user, { country: "ET", language: "en", topicIds: ["world"] })).toEqual({ ok: true, topics: 1 });
    expect(await completeOnboarding(db, user, { country: "ET", language: "am", topicIds: ["world"] })).toEqual({ ok: true, topics: 1 });
    const bad = await completeOnboarding(db, user, { country: "ET", language: "fr", topicIds: ["world"] });
    expect(bad.ok).toBe(false);
    expect((await getUser(db, user))?.language).toBe("am");
  });

  it("rejects an unknown country and an empty topic list", async () => {
    expect((await completeOnboarding(db, user, { country: "ZZ", language: "en", topicIds: ["world"] })).ok).toBe(false);
    expect((await completeOnboarding(db, user, { country: "ET", language: "en", topicIds: [] })).ok).toBe(false);
    expect((await completeOnboarding(db, user, { country: "ET", language: "en", topicIds: ["not-a-topic"] })).ok).toBe(false);
    expect(await db.select().from(userTopics)).toHaveLength(0);
    expect((await getUser(db, user))?.country).toBeNull();
  });

  it("ignores unknown topic ids when at least one is valid", async () => {
    const r = await completeOnboarding(db, user, { country: "et", language: "en", topicIds: ["world", "not-a-topic", "world"] });
    expect(r).toEqual({ ok: true, topics: 1 });
    const followed = await db.select().from(userTopics).where(eq(userTopics.userId, user));
    expect(followed.map((t) => t.topicId)).toEqual(["world"]);
    expect((await getUser(db, user))?.country).toBe("ET");
  });

  it("running it again keeps earlier topic choices", async () => {
    await completeOnboarding(db, user, { country: "ET", language: "en", topicIds: ["world", "technology"] });
    await db.update(userTopics).set({ boost: 1.6 }).where(eq(userTopics.topicId, "world"));
    await db.update(userTopics).set({ enabled: false }).where(eq(userTopics.topicId, "technology"));

    await completeOnboarding(db, user, { country: "US", language: "en", topicIds: ["world", "technology", "business"] });
    const rows = await db.select().from(userTopics).where(eq(userTopics.userId, user));
    const byTopic = new Map(rows.map((r) => [r.topicId, r]));
    expect(byTopic.get("world")).toMatchObject({ enabled: true, boost: 1.6 });
    expect(byTopic.get("technology")).toMatchObject({ enabled: false });
    expect(byTopic.get("business")).toMatchObject({ enabled: true });
    expect((await getUser(db, user))?.country).toBe("US");
  });
});
