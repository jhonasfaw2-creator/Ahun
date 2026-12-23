import { and, desc, eq, gte, inArray, isNotNull, sql } from "drizzle-orm";
import type { Db } from "@/db/client";
import {
  items,
  keywordRules,
  sources,
  stories,
  storyState,
  topics,
  userSources,
  userTopics,
  users,
  type KeywordRule,
  type Story,
  type StoryState,
} from "@/db/schema";
import { DEFAULT_FEED_SIZE, SESSION_GAP_MS, USER_SETTING, getUserNumberSetting } from "@/lib/settings";
import { baseScore } from "@/stories/rank";

export const TODAY_WINDOW_MS = 36 * 60 * 60 * 1000;
export const PAGE_STEP = 10;

export interface SourceChip {
  id: number;
  name: string;
  type: string;
  country: string | null;
  /** When this outlet first reported the story (UTC ms). */
  at: number;
}

export interface StoryCard {
  id: number;
  topicId: string;
  topicName: string;
  headline: string;
  summary: string;
  imageUrl: string | null;
  firstAt: number;
  lastAt: number;
  sourceCount: number;
  itemCount: number;
  sources: SourceChip[];
  hasVideo: boolean;
  maxPoints: number;
  saved: boolean;
  read: boolean;
  posted: boolean;
  dismissed: boolean;
  hasNotes: boolean;
  isNew: boolean;
  score: number;
}

export interface TopicChip {
  id: string;
  name: string;
  unread: number;
}

export interface TodayView {
  cards: StoryCard[];
  /** Unread stories that match the filters, including those beyond the visible page. */
  unreadTotal: number;
  hasMore: boolean;
  readCount: number;
  newCount: number;
  topics: TopicChip[];
  enabledTopicCount: number;
}

interface Row {
  story: Story;
  state: StoryState | null;
}

interface LoadedItem {
  storyId: number;
  title: string;
  publishedAt: number;
  summary: string;
  isVideo: boolean;
  sourceId: number;
  sourceName: string;
  sourceType: string;
  sourceCountry: string | null;
  weight: number;
  enabled: boolean;
  /** Per-user override: null when the user has no row for this source (the default). */
  userEnabled: boolean | null;
}

const chunk = <T,>(list: T[], size = 400): T[][] => {
  const out: T[][] = [];
  for (let i = 0; i < list.length; i += size) out.push(list.slice(i, i + size));
  return out;
};

async function loadItems(db: Db, userId: string, storyIds: number[]): Promise<Map<number, LoadedItem[]>> {
  const byStory = new Map<number, LoadedItem[]>();
  for (const ids of chunk(storyIds)) {
    const rows = await db
      .select({
        storyId: items.storyId,
        title: items.title,
        publishedAt: items.publishedAt,
        summary: items.summary,
        isVideo: items.isVideo,
        sourceId: sources.id,
        sourceName: sources.name,
        sourceType: sources.type,
        sourceCountry: sources.country,
        weight: sources.weight,
        enabled: sources.enabled,
        userEnabled: userSources.enabled,
      })
      .from(items)
      .innerJoin(sources, eq(items.sourceId, sources.id))
      .leftJoin(userSources, and(eq(userSources.sourceId, sources.id), eq(userSources.userId, userId)))
      .where(inArray(items.storyId, ids))
      .orderBy(items.publishedAt, items.id);
    for (const r of rows) {
      if (r.storyId === null) continue;
      (byStory.get(r.storyId) ?? byStory.set(r.storyId, []).get(r.storyId)!).push(r as LoadedItem);
    }
  }
  return byStory;
}

/** Story rows joined with this user's state only. */
async function rowsFor(db: Db, userId: string, where: ReturnType<typeof and> | undefined): Promise<Row[]> {
  return db
    .select({ story: stories, state: storyState })
    .from(stories)
    .leftJoin(storyState, and(eq(storyState.storyId, stories.id), eq(storyState.userId, userId)))
    .where(where)
    .orderBy(stories.id);
}

function ruleMatcher(rules: KeywordRule[], action: "mute" | "boost"): Array<(text: string) => boolean> {
  return rules
    .filter((r) => r.action === action)
    .map((r) => {
      const esc = r.value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const re = new RegExp(`(^|[^\\p{L}\\p{N}])${esc}([^\\p{L}\\p{N}]|$)`, "iu");
      return (text: string) => re.test(text);
    });
}

interface BuildOptions {
  now: number;
  prevVisitAt: number;
  /** Count only enabled sources (Today) or all of them (saved, search). */
  enabledSourcesOnly: boolean;
  topicNames: Map<string, string>;
  topicBoost: Map<string, number>;
  boosters: Array<(text: string) => boolean>;
  /** User's locale for language/country boosts (optional, null for neutral boosts) */
  userLocale?: { language: string; country: string | null };
}

/** A source is visible to this user when it is enabled and the user has not turned it off. */
const sourceActive = (i: LoadedItem): boolean => i.enabled && i.userEnabled !== false;

function toCard(row: Row, loaded: LoadedItem[], o: BuildOptions): StoryCard | null {
  const list = o.enabledSourcesOnly ? loaded.filter(sourceActive) : loaded;
  if (!list.length) return null;

  const perSource = new Map<number, { chip: SourceChip; weight: number }>();
  for (const i of list) {
    const prev = perSource.get(i.sourceId);
    if (!prev) {
      perSource.set(i.sourceId, {
        chip: { id: i.sourceId, name: i.sourceName, type: i.sourceType, country: i.sourceCountry, at: i.publishedAt },
        weight: i.weight,
      });
    } else {
      prev.weight = Math.max(prev.weight, i.weight);
      prev.chip.at = Math.min(prev.chip.at, i.publishedAt);
    }
  }
  const coverage = [...perSource.values()].reduce((a, s) => a + s.weight, 0);
  const text = `${row.story.headline} ${list.map((i) => i.title).join(" ")}`;
  const boost = o.boosters.reduce((f, match) => (match(text) ? f * 1.5 : f), 1);
  const topicBoost = o.topicBoost.get(row.story.topicId) ?? 1;

  const s = row.story;
  // Use user locale for language/country boosts only when available; otherwise neutral (no locale-based adjustments)
  const userLocale = o.userLocale ?? undefined;
  const score =
    baseScore({ firstAt: s.firstAt, lastAt: s.lastAt, coverage, maxPoints: s.maxPoints, trendBoost: 1.0 }, 1.0, o.now, userLocale) * topicBoost * Math.min(boost, 2.25);

  return {
    id: s.id,
    topicId: s.topicId,
    topicName: o.topicNames.get(s.topicId) ?? s.topicId,
    headline: s.headline,
    summary: s.summary,
    imageUrl: s.imageUrl,
    firstAt: s.firstAt,
    lastAt: s.lastAt,
    sourceCount: perSource.size,
    itemCount: list.length,
    sources: [...perSource.values()].sort((a, b) => b.weight - a.weight).map((v) => v.chip),
    hasVideo: list.some((i) => i.isVideo),
    maxPoints: s.maxPoints,
    saved: !!row.state?.savedAt,
    read: !!row.state?.readAt,
    posted: !!row.state?.postedAt,
    dismissed: !!row.state?.dismissedAt,
    hasNotes: !!row.state?.notes,
    isNew: o.prevVisitAt > 0 && s.createdAt > o.prevVisitAt && !row.state?.readAt,
    score,
  };
}

/** Stories created after this moment count as "new". It is the start of this user's previous visit. */
async function sinceLastVisit(db: Db, userId: string, now: number): Promise<number> {
  const last = await getUserNumberSetting(db, userId, USER_SETTING.lastVisitAt, 0);
  // Coming back after a break: everything since you left is new, even before this visit is recorded.
  if (last > 0 && now - last > SESSION_GAP_MS) return last;
  return getUserNumberSetting(db, userId, USER_SETTING.prevVisitAt, 0);
}

async function context(db: Db, userId: string, now: number, enabledSourcesOnly: boolean) {
  const allTopics = await db.select().from(topics).orderBy(topics.position, topics.id);
  const followed = await db.select().from(userTopics).where(eq(userTopics.userId, userId));
  const rules = await db.select().from(keywordRules).where(eq(keywordRules.userId, userId)).orderBy(keywordRules.id);
  const followedMap = new Map(followed.map((t) => [t.topicId, t]));
  const opts: BuildOptions = {
    now,
    prevVisitAt: await sinceLastVisit(db, userId, now),
    enabledSourcesOnly,
    topicNames: new Map(allTopics.map((t) => [t.id, t.name])),
    topicBoost: new Map(followed.map((t) => [t.topicId, t.boost])),
    boosters: ruleMatcher(rules, "boost"),
    // userLocale is set only when user has language/country preferences;
    // default to neutral boost (no locale-based adjustments) for backward compatibility
    // (omitting the property achieves the same effect as undefined)
  };
  return { allTopics, followedMap, rules, opts };
}

// ---------------------------------------------------------------------------

export interface TodayOptions {
  topic?: string;
  view?: "today" | "read";
  more?: number;
  now?: number;
}

/** The finite daily feed: the top unread stories across the topics this user follows. */
export async function getToday(db: Db, userId: string, options: TodayOptions = {}): Promise<TodayView> {
  const now = options.now ?? Date.now();
  const view = options.view ?? "today";
  const { allTopics, followedMap, rules, opts } = await context(db, userId, now, true);
  const enabled = allTopics.filter((t) => followedMap.get(t.id)?.enabled);
  const enabledIds = enabled.map((t) => t.id);
  const empty: TodayView = { cards: [], unreadTotal: 0, hasMore: false, readCount: 0, newCount: 0, topics: [], enabledTopicCount: enabled.length };
  if (!enabledIds.length) return empty;

  const feedSize = await getUserNumberSetting(db, userId, USER_SETTING.feedSize, DEFAULT_FEED_SIZE);
  const rows = await rowsFor(
    db,
    userId,
    and(inArray(stories.topicId, enabledIds), gte(stories.lastAt, now - (view === "read" ? 3 * TODAY_WINDOW_MS : TODAY_WINDOW_MS))),
  );
  const loaded = await loadItems(db, userId, rows.map((r) => r.story.id));
  const muters = ruleMatcher(rules, "mute");

  const all: StoryCard[] = [];
  for (const row of rows) {
    if (row.state?.dismissedAt) continue;
    const card = toCard(row, loaded.get(row.story.id) ?? [], opts);
    if (!card) continue;
    const text = `${card.headline} ${card.summary} ${(loaded.get(row.story.id) ?? []).map((i) => i.title).join(" ")}`;
    if (muters.some((m) => m(text))) continue;
    all.push(card);
  }

  const unreadAll = all.filter((c) => !c.read);
  const readAll = all.filter((c) => c.read);
  const topicChips: TopicChip[] = enabled.map((t) => ({
    id: t.id,
    name: t.name,
    unread: unreadAll.filter((c) => c.topicId === t.id).length,
  }));
  const scoped = (list: StoryCard[]) => (options.topic ? list.filter((c) => c.topicId === options.topic) : list);

  if (view === "read") {
    const readCards = scoped(readAll).sort((a, b) => b.lastAt - a.lastAt).slice(0, 100);
    return { ...empty, cards: readCards, readCount: readAll.length, topics: topicChips, hasMore: false };
  }

  const pool = scoped(unreadAll);
  // Balance topics: blend each story's score relative to the best story overall and in its own topic.
  const globalMax = Math.max(...pool.map((c) => c.score), 1e-9);
  const topicMax = new Map<string, number>();
  for (const c of pool) topicMax.set(c.topicId, Math.max(topicMax.get(c.topicId) ?? 0, c.score));
  const multi = !options.topic && new Set(pool.map((c) => c.topicId)).size > 1;
  const rank = (c: StoryCard) => (multi ? 0.6 * (c.score / globalMax) + 0.4 * (c.score / (topicMax.get(c.topicId) || 1)) : c.score);
  const sorted = pool.slice().sort((a, b) => rank(b) - rank(a));

  const limit = feedSize + Math.max(0, options.more ?? 0) * PAGE_STEP;
  return {
    cards: sorted.slice(0, limit),
    unreadTotal: pool.length,
    hasMore: sorted.length > limit,
    readCount: scoped(readAll).length,
    newCount: pool.filter((c) => c.isNew).length,
    topics: topicChips,
    enabledTopicCount: enabled.length,
  };
}

// ---------------------------------------------------------------------------
// Story page
// ---------------------------------------------------------------------------

export interface StoryItemView {
  id: number;
  title: string;
  url: string;
  commentsUrl: string | null;
  summary: string;
  author: string | null;
  imageUrl: string | null;
  isVideo: boolean;
  points: number;
  publishedAt: number;
  source: { id: number; name: string; type: string; country: string | null; enabled: boolean };
}

export interface StoryDetail {
  card: StoryCard;
  items: StoryItemView[];
  notes: string;
  outline: string | null;
  savedAt: number | null;
  readAt: number | null;
  postedAt: number | null;
}

export async function getStory(db: Db, userId: string, id: number, now = Date.now()): Promise<StoryDetail | null> {
  const [row] = await rowsFor(db, userId, eq(stories.id, id));
  if (!row) return null;
  const { opts } = await context(db, userId, now, false);
  const loaded = await loadItems(db, userId, [id]);
  const card = toCard(row, loaded.get(id) ?? [], opts);
  if (!card) return null;

  const itemRows = await db
    .select({ item: items, source: sources })
    .from(items)
    .innerJoin(sources, eq(items.sourceId, sources.id))
    .where(eq(items.storyId, id))
    .orderBy(items.publishedAt, items.id);

  return {
    card,
    items: itemRows.map(({ item, source }) => ({
      id: item.id,
      title: item.title,
      url: item.url,
      commentsUrl: item.commentsUrl,
      summary: item.summary,
      author: item.author,
      imageUrl: item.imageUrl,
      isVideo: item.isVideo,
      points: item.points,
      publishedAt: item.publishedAt,
      source: { id: source.id, name: source.name, type: source.type, country: source.country, enabled: source.enabled },
    })),
    notes: row.state?.notes ?? "",
    outline: row.state?.outline ?? null,
    savedAt: row.state?.savedAt ?? null,
    readAt: row.state?.readAt ?? null,
    postedAt: row.state?.postedAt ?? null,
  };
}

// ---------------------------------------------------------------------------
// Saved, posted, search
// ---------------------------------------------------------------------------

async function cardsFor(db: Db, userId: string, rows: Row[], now: number): Promise<StoryCard[]> {
  const { opts } = await context(db, userId, now, false);
  const loaded = await loadItems(db, userId, rows.map((r) => r.story.id));
  return rows.map((r) => toCard(r, loaded.get(r.story.id) ?? [], opts)).filter((c): c is StoryCard => c !== null);
}

export async function getSaved(db: Db, userId: string, now = Date.now()): Promise<StoryCard[]> {
  const rows = (await rowsFor(db, userId, and(eq(storyState.userId, userId), isNotNull(storyState.savedAt)))).sort(
    (a, b) => (b.state?.savedAt ?? 0) - (a.state?.savedAt ?? 0),
  );
  return cardsFor(db, userId, rows, now);
}

export async function getPosted(db: Db, userId: string, now = Date.now()): Promise<Array<StoryCard & { postedAt: number }>> {
  const rows = (await rowsFor(db, userId, and(eq(storyState.userId, userId), isNotNull(storyState.postedAt)))).sort(
    (a, b) => (b.state?.postedAt ?? 0) - (a.state?.postedAt ?? 0),
  );
  return (await cardsFor(db, userId, rows, now)).map((c) => ({
    ...c,
    postedAt: rows.find((r) => r.story.id === c.id)?.state?.postedAt ?? 0,
  }));
}

function likePattern(term: string): string {
  return `%${term.replace(/[\\%_]/g, (m) => `\\${m}`)}%`;
}

export function parseQuery(q: string): string[] {
  const terms: string[] = [];
  for (const m of q.matchAll(/"([^"]+)"|(\S+)/g)) {
    const t = (m[1] ?? m[2] ?? "").trim().toLowerCase();
    if (t.length >= 2) terms.push(t);
  }
  return terms.slice(0, 6);
}

/** Search every story we still have, newest first. Every word must appear in a headline or summary. */
export async function searchStories(db: Db, userId: string, q: string, now = Date.now(), limit = 60): Promise<StoryCard[]> {
  const terms = parseQuery(q);
  if (!terms.length) return [];
  // ILIKE: Postgres LIKE is case-sensitive, SQLite's was not (for ASCII).
  const conditions = terms.map((t) => sql`(${items.title} || ' ' || ${items.summary}) ilike ${likePattern(t)} escape '\\'`);
  const hits = (
    await db
      .selectDistinct({ storyId: items.storyId })
      .from(items)
      .where(and(isNotNull(items.storyId), ...conditions))
      .limit(400)
  ).map((r) => r.storyId as number);
  if (!hits.length) return [];

  const rows = (await Promise.all(chunk(hits).map((ids) => rowsFor(db, userId, inArray(stories.id, ids))))).flat();
  return (await cardsFor(db, userId, rows, now)).sort((a, b) => b.lastAt - a.lastAt).slice(0, limit);
}

export function getRecentRuns(db: Db) {
  return db.query.ingestRuns.findMany({ orderBy: (r, { desc: d }) => d(r.startedAt), limit: 5 });
}

export { desc };
