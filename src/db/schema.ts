import { bigint, boolean, doublePrecision, index, integer, pgTable, text, timestamp, uniqueIndex } from "drizzle-orm/pg-core";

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
  enabled: bool("enabled").notNull().default(false),
  /** Ranking multiplier: 0.5 = less, 1 = normal, 1.6 = more. */
  boost: doublePrecision("boost").notNull().default(1),
  position: integer("position").notNull().default(0),
  builtin: bool("builtin").notNull().default(true),
});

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
    kind: text("kind", { enum: ["rss", "youtube", "hackernews", "reddit"] }).notNull(),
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
    /** Set after repeated failures. The user can resume from the Sources page. */
    pausedAt: ms("paused_at"),
    createdAt: ms("created_at").notNull(),
  },
  (t) => [
    uniqueIndex("sources_url_uq").on(t.url),
    uniqueIndex("sources_pack_key_uq").on(t.packKey),
    index("sources_topic_idx").on(t.topicId),
  ],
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

/** Personal state for a story: saved, read, posted, notes, creator outline. Single user. */
export const storyState = pgTable("story_state", {
  storyId: integer("story_id")
    .primaryKey()
    .references(() => stories.id, { onDelete: "cascade" }),
  savedAt: ms("saved_at"),
  readAt: ms("read_at"),
  dismissedAt: ms("dismissed_at"),
  postedAt: ms("posted_at"),
  notes: text("notes").notNull().default(""),
  /** JSON of the last generated outline. */
  outline: text("outline"),
  updatedAt: ms("updated_at").notNull(),
});

/** Keyword rules: mute hides matching stories, boost ranks them higher. */
export const keywordRules = pgTable(
  "keyword_rules",
  {
    id: id(),
    action: text("action", { enum: ["mute", "boost"] }).notNull(),
    value: text("value").notNull(),
    createdAt: ms("created_at").notNull(),
  },
  (t) => [uniqueIndex("keyword_rules_uq").on(t.action, t.value)],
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

export type Topic = typeof topics.$inferSelect;
export type Source = typeof sources.$inferSelect;
export type Story = typeof stories.$inferSelect;
export type Item = typeof items.$inferSelect;
export type StoryState = typeof storyState.$inferSelect;
export type KeywordRule = typeof keywordRules.$inferSelect;
