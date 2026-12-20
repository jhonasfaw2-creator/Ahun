import { beforeAll, beforeEach, describe, expect, it } from "vitest";
import { eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { events, users } from "@/db/schema";
import { EVENT, recordEvent, type EventName } from "@/events/record";
import { completeOnboarding } from "@/lib/users";
import { recordVisit } from "@/stories/state";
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

describe("recordEvent", () => {
  it("records an event with properties and time", async () => {
    await recordEvent(db, user, EVENT.storySaved, { storyId: 42, on: true }, 1_700_000_000_000);
    const rows = await db.select().from(events).where(eq(events.userId, user));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      userId: user,
      name: "story_saved",
      properties: { storyId: 42, on: true },
      createdAt: 1_700_000_000_000,
    });
  });

  it("defaults properties to an empty object", async () => {
    await recordEvent(db, user, EVENT.appOpened);
    const [row] = await db.select().from(events).where(eq(events.userId, user));
    expect(row.properties).toEqual({});
    expect(row.createdAt).toBeGreaterThan(0);
  });

  it("rejects an empty event name", async () => {
    await expect(recordEvent(db, user, "   " as EventName)).rejects.toThrow(/Event name/);
    expect(await db.select().from(events)).toHaveLength(0);
  });

  it("keeps each user's events separate and deletes them with the user", async () => {
    const other = await makeUser(db);
    await recordEvent(db, user, EVENT.storySaved, { storyId: 1 });
    await recordEvent(db, other, EVENT.storySaved, { storyId: 2 });
    expect(await db.select().from(events).where(eq(events.userId, user))).toHaveLength(1);
    expect(await db.select().from(events).where(eq(events.userId, other))).toHaveLength(1);
    await db.delete(users).where(eq(users.id, other));
    expect(await db.select().from(events)).toHaveLength(1);
  });
});

describe("event wiring", () => {
  it("completing onboarding writes onboarding_completed", async () => {
    await completeOnboarding(db, user, { country: "ET", language: "am", topicIds: ["world", "technology"] });
    const rows = await db.select().from(events).where(eq(events.userId, user));
    expect(rows).toHaveLength(1);
    expect(rows[0]).toMatchObject({
      name: "onboarding_completed",
      properties: { country: "ET", language: "am", topics: 2 },
    });
  });

  it("records app_opened when a new session starts, not on every visit", async () => {
    const t0 = 1_700_000_000_000;
    await recordVisit(db, user, t0);
    await recordVisit(db, user, t0 + 60_000);
    expect(await db.select().from(events).where(eq(events.name, "app_opened"))).toHaveLength(1);
    await recordVisit(db, user, t0 + 40 * 60_000);
    const rows = await db.select().from(events).where(eq(events.name, "app_opened"));
    expect(rows).toHaveLength(2);
    expect(rows[0]?.userId).toBe(user);
  });
});
