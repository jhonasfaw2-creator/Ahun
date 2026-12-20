import type { Db } from "@/db/client";
import { events, type EventProperties } from "@/db/schema";

/** Stable product event names. Keep them lower_snake_case; dashboards and retention queries depend on them. */
export const EVENT = {
  onboardingCompleted: "onboarding_completed",
  appOpened: "app_opened",
  storyRead: "story_read",
  storySaved: "story_saved",
  storyHidden: "story_hidden",
  storyPosted: "story_posted",
  outlineCreated: "outline_created",
  sourceAdded: "source_added",
  opmlImported: "opml_imported",
} as const;

export type EventName = (typeof EVENT)[keyof typeof EVENT];

/**
 * Record one product event. `userId` always comes from the session or the calling service,
 * never from user input. Properties hold small primitive facts only (ids, flags, counts);
 * never story text, email bodies or secrets.
 */
export async function recordEvent(
  db: Db,
  userId: string,
  name: EventName,
  properties: EventProperties = {},
  now = Date.now(),
): Promise<void> {
  if (!name.trim()) throw new Error("Event name is required.");
  await db.insert(events).values({ userId, name, properties, createdAt: now });
}
