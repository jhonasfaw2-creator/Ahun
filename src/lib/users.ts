import { eq, inArray } from "drizzle-orm";
import type { Db } from "@/db/client";
import { topics, users, userTopics } from "@/db/schema";
import { COUNTRIES, LANGUAGES } from "@/lib/countries";
import { EVENT, recordEvent } from "@/events/record";

export async function getUser(db: Db, userId: string) {
  const [row] = await db.select().from(users).where(eq(users.id, userId)).limit(1);
  return row ?? null;
}

export interface OnboardingInput {
  country: string;
  language: string;
  topicIds: string[];
}

export type OnboardingResult = { ok: true; topics: number } | { ok: false; error: string };

/**
 * Save a new user's country, language and topics. Topic rows that already exist are left alone,
 * so running it again never resets a boost or turns a topic back on.
 */
export async function completeOnboarding(db: Db, userId: string, input: OnboardingInput): Promise<OnboardingResult> {
  const country = input.country.trim().toUpperCase();
  if (!COUNTRIES.some((c) => c.code === country)) return { ok: false, error: "Choose your country." };
  if (!LANGUAGES.some((l) => l.code === input.language)) return { ok: false, error: "Choose English or አማርኛ." };

  const wanted = [...new Set(input.topicIds.map((id) => id.trim()).filter(Boolean))];
  const known = wanted.length
    ? (await db.select({ id: topics.id }).from(topics).where(inArray(topics.id, wanted))).map((r) => r.id)
    : [];
  if (!known.length) return { ok: false, error: "Pick at least one topic to start your feed." };

  await db.transaction(async (tx) => {
    await tx.update(users).set({ country, language: input.language, updatedAt: new Date() }).where(eq(users.id, userId));
    for (const id of known) {
      await tx.insert(userTopics).values({ userId, topicId: id, enabled: true, boost: 1 }).onConflictDoNothing();
    }
    await recordEvent(tx as unknown as Db, userId, EVENT.onboardingCompleted, {
      country,
      language: input.language,
      topics: known.length,
    });
  });
  return { ok: true, topics: known.length };
}
