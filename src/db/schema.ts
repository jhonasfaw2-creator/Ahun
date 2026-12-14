import { index, integer, real, sqliteTable, text, uniqueIndex } from "drizzle-orm/sqlite-core";

const bool = (name: string) => integer(name, { mode: "boolean" });

/** A subject the reader can follow (World, Technology, ...). Topics own sources. */
export const topics = sqliteTable("topics", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  enabled: bool("enabled").notNull().default(false),
  /** Ranking multiplier: 0.5 = less, 1 = normal, 1.6 = more. */
  boost: real("boost").notNull().default(1),
  position: integer("position").notNull().default(0),
  builtin: bool("builtin").notNull().default(true),
});

/** Where stories come from: a feed URL plus metadata and fetch health. */
export const sources = sqliteTable(
  "sources",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    /** Stable key for built-in sources so pack updates can find them. */
    packKey: text("pack_key"),
    topicId: text("topic_id")
      .notNull()
      .references(() => topics.id, { onDelete: "cascade" }),
    kind: text("kind", { enum: ["rss", "youtube", "hackernews", "reddit"] }).notNull(),
    name: text("name").notNull(),
    url: text("url").notNull(),
    siteUrl: text("site_url"),
    country: text("country"),
    /** wire | public | state | government | independent | blog | community | video */
    type: text("type").notNull().default("independent"),
    /** Multiplier for coverage ranking and lead selection. */
    weight: real("weight").notNull().default(1),
    /** JSON, e.g. {"minPoints":100} for Hacker News. */
    config: text("config").notNull().default("{}"),
    enabled: bool("enabled").notNull().default(true),
    builtin: bool("builtin").notNull().default(false),
    etag: text("etag"),
    lastModified: text("last_modified"),
    lastFetchedAt: integer("last_fetched_at"),
    lastOkAt: integer("last_ok_at"),
    lastError: text("last_error"),
    failureCount: integer("failure_count").notNull().default(0),
    /** Set after repeated failures. The user can resume from the Sources page. */
    pausedAt: integer("paused_at"),
    createdAt: integer("created_at").notNull(),
  },
  (t) => [
    uniqueIndex("sources_url_uq").on(t.url),
    uniqueIndex("sources_pack_key_uq").on(t.packKey),
    index("sources_topic_idx").on(t.topicId),
  ],
);

/** One story = a cluster of items from different outlets about the same event. */
export const stories = sqliteTable(
  "stories",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    topicId: text("topic_id")
      .notNull()
      .references(() => topics.id, { onDelete: "cascade" }),
    leadItemId: integer("lead_item_id"),
    headline: text("headline").notNull(),
    summary: text("summary").notNull().default(""),
    imageUrl: text("image_url"),
    firstAt: integer("first_at").notNull(),
    lastAt: integer("last_at").notNull(),
    itemCount: integer("item_count").notNull().default(1),
    sourceCount: integer("source_count").notNull().default(1),
    /** Sum of the weights of the distinct sources covering the story. */
    coverage: real("coverage").notNull().default(1),
    maxPoints: integer("max_points").notNull().default(0),
    createdAt: integer("created_at").notNull(),
    updatedAt: integer("updated_at").notNull(),
  },
  (t) => [index("stories_topic_last_idx").on(t.topicId, t.lastAt), index("stories_created_idx").on(t.createdAt)],
);

/** One article, video or post from one source. */
export const items = sqliteTable(
  "items",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    sourceId: integer("source_id")
      .notNull()
      .references(() => sources.id, { onDelete: "cascade" }),
    topicId: text("topic_id").notNull(),
    storyId: integer("story_id").references(() => stories.id, { onDelete: "set null" }),
    guid: text("guid").notNull(),
    url: text("url").notNull(),
    canonicalUrl: text("canonical_url").notNull(),
    commentsUrl: text("comments_url"),
    title: text("title").notNull(),
    /** Space separated title tokens; entity-like tokens are prefixed with ^. */
    tokens: text("tokens").notNull().default(""),
    summary: text("summary").notNull().default(""),
    author: text("author"),
    imageUrl: text("image_url"),
    isVideo: bool("is_video").notNull().default(false),
    points: integer("points").notNull().default(0),
    publishedAt: integer("published_at").notNull(),
    fetchedAt: integer("fetched_at").notNull(),
  },
  (t) => [
    uniqueIndex("items_source_guid_uq").on(t.sourceId, t.guid),
    index("items_story_idx").on(t.storyId),
    index("items_topic_pub_idx").on(t.topicId, t.publishedAt),
    index("items_canonical_idx").on(t.canonicalUrl),
  ],
);

/** Personal state for a story: saved, read, posted, notes, creator outline. Single user. */
export const storyState = sqliteTable("story_state", {
  storyId: integer("story_id")
    .primaryKey()
    .references(() => stories.id, { onDelete: "cascade" }),
  savedAt: integer("saved_at"),
  readAt: integer("read_at"),
  dismissedAt: integer("dismissed_at"),
  postedAt: integer("posted_at"),
  notes: text("notes").notNull().default(""),
  /** JSON of the last generated outline. */
  outline: text("outline"),
  updatedAt: integer("updated_at").notNull(),
});

/** Keyword rules: mute hides matching stories, boost ranks them higher. */
export const keywordRules = sqliteTable(
  "keyword_rules",
  {
    id: integer("id").primaryKey({ autoIncrement: true }),
    action: text("action", { enum: ["mute", "boost"] }).notNull(),
    value: text("value").notNull(),
    createdAt: integer("created_at").notNull(),
  },
  (t) => [uniqueIndex("keyword_rules_uq").on(t.action, t.value)],
);

export const settings = sqliteTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const ingestRuns = sqliteTable("ingest_runs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  startedAt: integer("started_at").notNull(),
  finishedAt: integer("finished_at"),
  trigger: text("trigger").notNull().default("manual"),
  sourcesTotal: integer("sources_total").notNull().default(0),
  sourcesOk: integer("sources_ok").notNull().default(0),
  sourcesFailed: integer("sources_failed").notNull().default(0),
  newItems: integer("new_items").notNull().default(0),
});

/** Cross-process locks so the web server and a separate worker never ingest at the same time. */
export const locks = sqliteTable("locks", {
  name: text("name").primaryKey(),
  until: integer("until").notNull(),
  owner: text("owner").notNull(),
});

export type Topic = typeof topics.$inferSelect;
export type Source = typeof sources.$inferSelect;
export type Story = typeof stories.$inferSelect;
export type Item = typeof items.$inferSelect;
export type StoryState = typeof storyState.$inferSelect;
export type KeywordRule = typeof keywordRules.$inferSelect;
