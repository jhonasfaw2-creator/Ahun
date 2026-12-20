import { and, eq } from "drizzle-orm";
import type { Db } from "@/db/client";
import { sources, topics, userSources, userTopics } from "@/db/schema";
import { isTopicId } from "@/i18n/labels";
import type { SessionUser } from "@/lib/session";
import { getPosted, getSaved, getStory, getToday, searchStories, type StoryDetail } from "@/stories/queries";
import { apiError, json } from "@/api/http";

/**
 * `/api/v1` handlers. Route handlers stay thin: they authenticate, then pass the user id and
 * query parameters here. Personal data always comes from the explicit `userId`, never from input.
 */

function badRequest(code: string, message: string): Response {
  return apiError(400, code, message);
}

export function handleMe(user: SessionUser): Response {
  return json({ id: user.id, email: user.email, name: user.name, country: user.country, language: user.language });
}

export async function handleToday(db: Db, userId: string, params: URLSearchParams, now = Date.now()): Promise<Response> {
  const rawView = params.get("view");
  if (rawView && rawView !== "today" && rawView !== "read") {
    return badRequest("invalid_view", 'view must be "today" or "read".');
  }
  const topic = params.get("topic") || undefined;
  if (topic && !isTopicId(topic)) return badRequest("invalid_topic", "Unknown topic.");

  const rawMore = params.get("more");
  let more = 0;
  if (rawMore) {
    const parsed = Number(rawMore);
    if (!Number.isInteger(parsed) || parsed < 0 || parsed > 20) {
      return badRequest("invalid_more", "more must be a whole number from 0 to 20.");
    }
    more = parsed;
  }

  const view = rawView === "read" ? "read" : "today";
  return json(await getToday(db, userId, { view, topic, more, now }));
}

function parseOutline(raw: string | null): unknown {
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function storyBody(story: StoryDetail) {
  return { ...story, outline: parseOutline(story.outline) };
}

export async function handleStory(db: Db, userId: string, rawId: string, now = Date.now()): Promise<Response> {
  if (!/^\d+$/.test(rawId)) return badRequest("invalid_id", "Story id must be a positive whole number.");
  const id = Number(rawId);
  if (!Number.isSafeInteger(id) || id <= 0) return badRequest("invalid_id", "Story id must be a positive whole number.");
  const story = await getStory(db, userId, id, now);
  if (!story) return apiError(404, "not_found", "Story not found.");
  return json(storyBody(story));
}

export async function handleSaved(db: Db, userId: string, now = Date.now()): Promise<Response> {
  return json({ stories: await getSaved(db, userId, now) });
}

export async function handlePosted(db: Db, userId: string, now = Date.now()): Promise<Response> {
  return json({ stories: await getPosted(db, userId, now) });
}

export async function handleSearch(db: Db, userId: string, params: URLSearchParams, now = Date.now()): Promise<Response> {
  const raw = (params.get("q") ?? "").trim();
  if (raw.length < 2 || raw.length > 120) {
    return badRequest("invalid_q", "q must be 2 to 120 characters.");
  }
  const stories = await searchStories(db, userId, raw, now);
  return json({ query: raw, stories });
}

export async function handleTopics(db: Db, userId: string): Promise<Response> {
  const rows = await db
    .select({ topic: topics, mine: userTopics })
    .from(topics)
    .leftJoin(userTopics, and(eq(userTopics.topicId, topics.id), eq(userTopics.userId, userId)))
    .orderBy(topics.position, topics.id);

  // Count only sources this user can use: built-in or added by them, on and not paused.
  const sourceRows = await db
    .select({
      topicId: sources.topicId,
      builtin: sources.builtin,
      addedBy: sources.addedBy,
      enabled: sources.enabled,
      pausedAt: sources.pausedAt,
      userEnabled: userSources.enabled,
    })
    .from(sources)
    .leftJoin(userSources, and(eq(userSources.sourceId, sources.id), eq(userSources.userId, userId)));

  const activeByTopic = new Map<string, number>();
  for (const s of sourceRows) {
    if (!s.builtin && s.addedBy !== userId) continue;
    const active = (s.userEnabled ?? s.enabled) && !s.pausedAt;
    if (active) activeByTopic.set(s.topicId, (activeByTopic.get(s.topicId) ?? 0) + 1);
  }

  return json({
    topics: rows.map(({ topic, mine }) => ({
      id: topic.id,
      name: topic.name,
      description: topic.description,
      enabled: !!mine?.enabled,
      boost: mine?.boost ?? 1,
      sourceCount: activeByTopic.get(topic.id) ?? 0,
    })),
  });
}

export async function handleSources(db: Db, userId: string): Promise<Response> {
  const allSources = await db.select().from(sources).orderBy(sources.name);
  const overrides = new Map(
    (await db.select().from(userSources).where(eq(userSources.userId, userId))).map((r) => [r.sourceId, r]),
  );
  // Built-in sources plus custom sources this user added. Other readers' custom sources stay private.
  const list = allSources
    .filter((s) => s.builtin || s.addedBy === userId)
    .map((s) => {
      const o = overrides.get(s.id);
      return {
        id: s.id,
        name: s.name,
        url: s.url,
        siteUrl: s.siteUrl,
        topicId: s.topicId,
        kind: s.kind,
        type: s.type,
        country: s.country,
        weight: o?.weight ?? s.weight,
        enabled: o ? o.enabled : s.enabled,
        owned: !s.builtin && s.addedBy === userId,
        lastOkAt: s.lastOkAt,
        lastError: s.lastError,
        failureCount: s.failureCount,
        pausedAt: s.pausedAt,
        addedAt: s.createdAt,
      };
    });
  return json({ sources: list });
}
