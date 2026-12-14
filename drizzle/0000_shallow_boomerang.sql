CREATE TABLE `ingest_runs` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`started_at` integer NOT NULL,
	`finished_at` integer,
	`trigger` text DEFAULT 'manual' NOT NULL,
	`sources_total` integer DEFAULT 0 NOT NULL,
	`sources_ok` integer DEFAULT 0 NOT NULL,
	`sources_failed` integer DEFAULT 0 NOT NULL,
	`new_items` integer DEFAULT 0 NOT NULL
);
--> statement-breakpoint
CREATE TABLE `items` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`source_id` integer NOT NULL,
	`topic_id` text NOT NULL,
	`story_id` integer,
	`guid` text NOT NULL,
	`url` text NOT NULL,
	`canonical_url` text NOT NULL,
	`comments_url` text,
	`title` text NOT NULL,
	`tokens` text DEFAULT '' NOT NULL,
	`summary` text DEFAULT '' NOT NULL,
	`author` text,
	`image_url` text,
	`is_video` integer DEFAULT false NOT NULL,
	`points` integer DEFAULT 0 NOT NULL,
	`published_at` integer NOT NULL,
	`fetched_at` integer NOT NULL,
	FOREIGN KEY (`source_id`) REFERENCES `sources`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`story_id`) REFERENCES `stories`(`id`) ON UPDATE no action ON DELETE set null
);
--> statement-breakpoint
CREATE UNIQUE INDEX `items_source_guid_uq` ON `items` (`source_id`,`guid`);--> statement-breakpoint
CREATE INDEX `items_story_idx` ON `items` (`story_id`);--> statement-breakpoint
CREATE INDEX `items_topic_pub_idx` ON `items` (`topic_id`,`published_at`);--> statement-breakpoint
CREATE INDEX `items_canonical_idx` ON `items` (`canonical_url`);--> statement-breakpoint
CREATE TABLE `keyword_rules` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`action` text NOT NULL,
	`value` text NOT NULL,
	`created_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `keyword_rules_uq` ON `keyword_rules` (`action`,`value`);--> statement-breakpoint
CREATE TABLE `locks` (
	`name` text PRIMARY KEY NOT NULL,
	`until` integer NOT NULL,
	`owner` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `settings` (
	`key` text PRIMARY KEY NOT NULL,
	`value` text NOT NULL
);
--> statement-breakpoint
CREATE TABLE `sources` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`pack_key` text,
	`topic_id` text NOT NULL,
	`kind` text NOT NULL,
	`name` text NOT NULL,
	`url` text NOT NULL,
	`site_url` text,
	`country` text,
	`type` text DEFAULT 'independent' NOT NULL,
	`weight` real DEFAULT 1 NOT NULL,
	`config` text DEFAULT '{}' NOT NULL,
	`enabled` integer DEFAULT true NOT NULL,
	`builtin` integer DEFAULT false NOT NULL,
	`etag` text,
	`last_modified` text,
	`last_fetched_at` integer,
	`last_ok_at` integer,
	`last_error` text,
	`failure_count` integer DEFAULT 0 NOT NULL,
	`paused_at` integer,
	`created_at` integer NOT NULL,
	FOREIGN KEY (`topic_id`) REFERENCES `topics`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE UNIQUE INDEX `sources_url_uq` ON `sources` (`url`);--> statement-breakpoint
CREATE UNIQUE INDEX `sources_pack_key_uq` ON `sources` (`pack_key`);--> statement-breakpoint
CREATE INDEX `sources_topic_idx` ON `sources` (`topic_id`);--> statement-breakpoint
CREATE TABLE `stories` (
	`id` integer PRIMARY KEY AUTOINCREMENT NOT NULL,
	`topic_id` text NOT NULL,
	`lead_item_id` integer,
	`headline` text NOT NULL,
	`summary` text DEFAULT '' NOT NULL,
	`image_url` text,
	`first_at` integer NOT NULL,
	`last_at` integer NOT NULL,
	`item_count` integer DEFAULT 1 NOT NULL,
	`source_count` integer DEFAULT 1 NOT NULL,
	`coverage` real DEFAULT 1 NOT NULL,
	`max_points` integer DEFAULT 0 NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`topic_id`) REFERENCES `topics`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE INDEX `stories_topic_last_idx` ON `stories` (`topic_id`,`last_at`);--> statement-breakpoint
CREATE INDEX `stories_created_idx` ON `stories` (`created_at`);--> statement-breakpoint
CREATE TABLE `story_state` (
	`story_id` integer PRIMARY KEY NOT NULL,
	`saved_at` integer,
	`read_at` integer,
	`dismissed_at` integer,
	`posted_at` integer,
	`notes` text DEFAULT '' NOT NULL,
	`outline` text,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`story_id`) REFERENCES `stories`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
CREATE TABLE `topics` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`description` text DEFAULT '' NOT NULL,
	`enabled` integer DEFAULT false NOT NULL,
	`boost` real DEFAULT 1 NOT NULL,
	`position` integer DEFAULT 0 NOT NULL,
	`builtin` integer DEFAULT true NOT NULL
);
