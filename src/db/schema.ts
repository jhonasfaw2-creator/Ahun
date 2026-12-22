import { bigint, boolean, doublePrecision, index, integer, jsonb, pgTable, primaryKey, text, timestamp, uniqueIndex, vector } from "drizzle-orm/pg-core";

/** Dimensions of the default grouping model (Xenova/multilingual-e5-small). */
export const EMBED_DIM = 384;

const bool = (name: string) => boolean(name);
/** UTC milliseconds. bigint because Date.now() does not fit in a 32-bit integer. */
const ms = (name: string) => bigint(name, { mode: "number" });
/** Better Auth reads and writes Date objects, so its tables use timestamp columns. */
const at = (name: string) => timestamp(name, { withTimezone: true, mode: "date" });
const id = () => integer("id").primaryKey().generatedByDefaultAsIdentity();

// --- Accounts (Better Auth) ------------------------------------------------
// Table and field names match Better Auth's models (usePlural: true).

export const users = pgTable(
  "users",
  {
    id: text("id").primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    emailVerified: bool("email_verified").notNull().default(false),
    image: text("image"),
    /** ISO 3166-1 alpha-2 country chosen at onboarding. */
    country: text("country"),
    /** Interface language: en or am. */
    language: text("language").notNull().default("en"),
    createdAt: at("created_at").notNull(),
    updatedAt: at("updated_at").notNull(),
  },
  (t) => [uniqueIndex("users_email_uq").on(t.email)],
);

export const sessions = pgTable(
  "sessions",
  {
    id: text("id").primaryKey(),
    expiresAt: at("expires_at").notNull(),
    token: text("token").notNull(),
    createdAt: at("created_at").notNull(),
    updatedAt: at("updated_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
  },
  (t) => [uniqueIndex("sessions_token_uq").on(t.token), index("sessions_user_idx").on(t.userId)],
);

export const accounts = pgTable(
  "accounts",
  {
    id: text("id").primaryKey(),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: at("access_token_expires_at"),
    refreshTokenExpiresAt: at("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    createdAt: at("created_at").notNull(),
    updatedAt: at("updated_at").notNull(),
  },
  (t) => [index("accounts_user_idx").on(t.userId)],
);

export const verifications = pgTable(
  "verifications",
  {
    id: text("id").primaryKey(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: at("expires_at").notNull(),
    createdAt: at("created_at").notNull(),
    updatedAt: at("updated_at").notNull(),
  },
  (t) => [index("verifications_identifier_idx").on(t.identifier)],
);

/** A subject the reader can follow (World, Technology, ...). Topics own sources. */
export const topics = pgTable("topics", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull().default(""),
  position: integer("position").notNull().default(0),
  builtin: bool("builtin").notNull().default(true),
});

/** A user follows a topic, with a ranking multiplier: 0.5 = less, 1 = normal, 1.6 = more. */
export const userTopics = pgTable(
  "user_topics",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    topicId: text("topic_id")
      .notNull()
      .references(() => topics.id, { onDelete: "cascade" }),
    enabled: bool("enabled").notNull().default(false),
    boost: doublePrecision("boost").notNull().default(1),
  },
  (t) => [primaryKey({ columns: [t.userId, t.topicId] }), index("user_topics_topic_idx").on(t.topicId)],
);

/** Where stories come from: a feed URL plus metadata and fetch health. */
export const sources = pgTable(
  "sources",
  {
    id: id(),
    /** Stable key for built-in sources so pack updates can find them. */
    packKey: text("pack_key"),
    topicId: text("topic_id")
      .notNull()
      .references(() => topics.id, { onDelete: "cascade" }),
    kind: text("kind", { enum: ["rss", "youtube", "hackernews", "reddit", "gdelt", "telegram", "bluesky", "mastodon"] }).notNull(),
    name: text("name").notNull(),
    url: text("url").notNull(),
    siteUrl: text("site_url"),
    country: text("country"),
    /** wire | public | state | government | independent | blog | community | video */
    type: text("type").notNull().default("independent"),
    /** Multiplier for coverage ranking and lead selection. */
    weight: doublePrecision("weight").notNull().default(1),
    /** JSON, e.g. {"minPoints":100} for Hacker News. */
    config: text("config").notNull().default("{}"),
    enabled: bool("enabled").notNull().default(true),
    builtin: bool("builtin").notNull().default(false),
    etag: text("etag"),
    lastModified: text("last_modified"),
    lastFetchedAt: ms("last_fetched_at"),
    lastOkAt: ms("last_ok_at"),
    lastError: text("last_error"),
    failureCount: integer("failure_count").notNull().default(0),
    /** Approximate number of stories this source has posted in the last period. Used for tiered refresh intervals. */
    postCount: integer("post_count").notNull().default(0),
    /** Set after repeated failures. The user can resume from the Sources page. */
    pausedAt: ms("paused_at"),
    /** User who added this custom source. Built-in sources have no owner. */
    addedBy: text("added_by").references(() => users.id, { onDelete: "set null" }),
    createdAt: ms("created_at").notNull(),
  },
  (t) => [
    uniqueIndex("sources_url_uq").on(t.url),
    uniqueIndex("sources_pack_key_uq").on(t.packKey),
    index("sources_topic_idx").on(t.topicId),
  ],
);

/** Per-user source overrides. No row means the user uses the source at its default weight. */
export const userSources = pgTable(
  "user_sources",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    sourceId: integer("source_id")
      .notNull()
      .references(() => sources.id, { onDelete: "cascade" }),
    enabled: bool("enabled").notNull().default(true),
    weight: doublePrecision("weight").notNull().default(1),
  },
  (t) => [primaryKey({ columns: [t.userId, t.sourceId] }), index("user_sources_source_idx").on(t.sourceId)],
);

/** Per-user settings: feed size, visit times, digest choices. */
export const userSettings = pgTable(
  "user_settings",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    key: text("key").notNull(),
    value: text("value").notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.key] })],
);

/** One story = a cluster of items from different outlets about the same event. */
export const stories = pgTable(
  "stories",
  {
    id: id(),
    topicId: text("topic_id")
      .notNull()
      .references(() => topics.id, { onDelete: "cascade" }),
    leadItemId: integer("lead_item_id"),
    headline: text("headline").notNull(),
    summary: text("summary").notNull().default(""),
    imageUrl: text("image_url"),
    firstAt: ms("first_at").notNull(),
    lastAt: ms("last_at").notNull(),
    risingAt: ms("rising_at"),
    itemCount: integer("item_count").notNull().default(1),
    sourceCount: integer("source_count").notNull().default(1),
    /** Sum of the weights of the distinct sources covering the story. */
    coverage: doublePrecision("coverage").notNull().default(1),
    maxPoints: integer("max_points").notNull().default(0),
    createdAt: ms("created_at").notNull(),
    updatedAt: ms("updated_at").notNull(),
  },
  (t) => [index("stories_topic_last_idx").on(t.topicId, t.lastAt), index("stories_created_idx").on(t.createdAt)],
);

/** One article, video or post from one source. */
export const items = pgTable(
  "items",
  {
    id: id(),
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
    /** ISO 639-1 language detected from title and summary, or "und" when unsure. */
    language: text("language").notNull().default("und"),
    /** ISO 3166-1 alpha-2 country code, derived from the source. */
    country: text("country"),
    /** L2-normalized title embedding (pgvector), null until ingest or the backfill fills it. */
    embedding: vector("embedding", { dimensions: EMBED_DIM }),
    summary: text("summary").notNull().default(""),
    author: text("author"),
    imageUrl: text("image_url"),
    isVideo: bool("is_video").notNull().default(false),
    points: integer("points").notNull().default(0),
    publishedAt: ms("published_at").notNull(),
    fetchedAt: ms("fetched_at").notNull(),
  },
  (t) => [
    uniqueIndex("items_source_guid_uq").on(t.sourceId, t.guid),
    index("items_story_idx").on(t.storyId),
    index("items_topic_pub_idx").on(t.topicId, t.publishedAt),
    index("items_canonical_idx").on(t.canonicalUrl),
  ],
);

/** Personal state for a story: saved, read, posted, notes, creator outline. One row per user and story. */
export const storyState = pgTable(
  "story_state",
  {
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    storyId: integer("story_id")
      .notNull()
      .references(() => stories.id, { onDelete: "cascade" }),
    savedAt: ms("saved_at"),
    readAt: ms("read_at"),
    dismissedAt: ms("dismissed_at"),
    postedAt: ms("posted_at"),
    notes: text("notes").notNull().default(""),
    /** JSON of the last generated outline. */
    outline: text("outline"),
    updatedAt: ms("updated_at").notNull(),
  },
  (t) => [primaryKey({ columns: [t.userId, t.storyId] }), index("story_state_story_idx").on(t.storyId)],
);

/** Keyword rules: mute hides matching stories, boost ranks them higher. One set per user. */
export const keywordRules = pgTable(
  "keyword_rules",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    action: text("action", { enum: ["mute", "boost"] }).notNull(),
    value: text("value").notNull(),
    createdAt: ms("created_at").notNull(),
  },
  (t) => [uniqueIndex("keyword_rules_uq").on(t.userId, t.action, t.value), index("keyword_rules_user_idx").on(t.userId)],
);

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});

export const ingestRuns = pgTable("ingest_runs", {
  id: id(),
  startedAt: ms("started_at").notNull(),
  finishedAt: ms("finished_at"),
  trigger: text("trigger").notNull().default("manual"),
  sourcesTotal: integer("sources_total").notNull().default(0),
  sourcesOk: integer("sources_ok").notNull().default(0),
  sourcesFailed: integer("sources_failed").notNull().default(0),
  newItems: integer("new_items").notNull().default(0),
});

/** Cross-process locks so the web server and a separate worker never ingest at the same time. */
export const locks = pgTable("locks", {
  name: text("name").primaryKey(),
  until: ms("until").notNull(),
  owner: text("owner").notNull(),
});

export type EventProperties = Record<string, string | number | boolean | null>;

/** Product analytics: one row per action worth measuring. Kept in our own database, never sent to a third party. */
export const events = pgTable(
  "events",
  {
    id: id(),
    userId: text("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    name: text("name").notNull(),
    properties: jsonb("properties").$type<EventProperties>().notNull().default({}),
    createdAt: ms("created_at").notNull(),
  },
  (t) => [index("events_user_time_idx").on(t.userId, t.createdAt), index("events_name_time_idx").on(t.name, t.createdAt)],
);

export type User = typeof users.$inferSelect;
export type Topic = typeof topics.$inferSelect;
export type UserTopic = typeof userTopics.$inferSelect;
export type Source = typeof sources.$inferSelect;
export type UserSource = typeof userSources.$inferSelect;
export type Story = typeof stories.$inferSelect;
export type Item = typeof items.$inferSelect;
export type StoryState = typeof storyState.$inferSelect;
export type KeywordRule = typeof keywordRules.$inferSelect;
export type ProductEvent = typeof events.$inferSelect;
