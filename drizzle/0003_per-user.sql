-- Single-user personal rows have no account to belong to, so they are cleared once.
-- Shared news (topics, sources, stories, items, ingest runs) stays.
DELETE FROM "story_state";--> statement-breakpoint
DELETE FROM "keyword_rules";--> statement-breakpoint
DELETE FROM "settings" WHERE "key" NOT IN ('lastIngestAt', 'ingestQueuedAt', 'lastPruneDate');--> statement-breakpoint
CREATE TABLE "user_settings" (
	"user_id" text NOT NULL,
	"key" text NOT NULL,
	"value" text NOT NULL,
	CONSTRAINT "user_settings_user_id_key_pk" PRIMARY KEY("user_id","key")
);
--> statement-breakpoint
CREATE TABLE "user_sources" (
	"user_id" text NOT NULL,
	"source_id" integer NOT NULL,
	"enabled" boolean DEFAULT true NOT NULL,
	"weight" double precision DEFAULT 1 NOT NULL,
	CONSTRAINT "user_sources_user_id_source_id_pk" PRIMARY KEY("user_id","source_id")
);
--> statement-breakpoint
CREATE TABLE "user_topics" (
	"user_id" text NOT NULL,
	"topic_id" text NOT NULL,
	"enabled" boolean DEFAULT false NOT NULL,
	"boost" double precision DEFAULT 1 NOT NULL,
	CONSTRAINT "user_topics_user_id_topic_id_pk" PRIMARY KEY("user_id","topic_id")
);
--> statement-breakpoint
DROP INDEX "keyword_rules_uq";--> statement-breakpoint
ALTER TABLE "story_state" DROP CONSTRAINT "story_state_pkey";--> statement-breakpoint
ALTER TABLE "keyword_rules" ADD COLUMN "user_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "sources" ADD COLUMN "added_by" text;--> statement-breakpoint
ALTER TABLE "story_state" ADD COLUMN "user_id" text NOT NULL;--> statement-breakpoint
ALTER TABLE "story_state" ADD CONSTRAINT "story_state_user_id_story_id_pk" PRIMARY KEY("user_id","story_id");--> statement-breakpoint
ALTER TABLE "user_settings" ADD CONSTRAINT "user_settings_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_sources" ADD CONSTRAINT "user_sources_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_sources" ADD CONSTRAINT "user_sources_source_id_sources_id_fk" FOREIGN KEY ("source_id") REFERENCES "public"."sources"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_topics" ADD CONSTRAINT "user_topics_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "user_topics" ADD CONSTRAINT "user_topics_topic_id_topics_id_fk" FOREIGN KEY ("topic_id") REFERENCES "public"."topics"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "user_sources_source_idx" ON "user_sources" USING btree ("source_id");--> statement-breakpoint
CREATE INDEX "user_topics_topic_idx" ON "user_topics" USING btree ("topic_id");--> statement-breakpoint
ALTER TABLE "keyword_rules" ADD CONSTRAINT "keyword_rules_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "sources" ADD CONSTRAINT "sources_added_by_users_id_fk" FOREIGN KEY ("added_by") REFERENCES "public"."users"("id") ON DELETE set null ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "story_state" ADD CONSTRAINT "story_state_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "keyword_rules_user_idx" ON "keyword_rules" USING btree ("user_id");--> statement-breakpoint
CREATE INDEX "story_state_story_idx" ON "story_state" USING btree ("story_id");--> statement-breakpoint
CREATE UNIQUE INDEX "keyword_rules_uq" ON "keyword_rules" USING btree ("user_id","action","value");--> statement-breakpoint
ALTER TABLE "topics" DROP COLUMN "enabled";--> statement-breakpoint
ALTER TABLE "topics" DROP COLUMN "boost";
