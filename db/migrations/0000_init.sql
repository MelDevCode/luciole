CREATE TABLE "segments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"translation_id" uuid NOT NULL,
	"position" integer NOT NULL,
	"source_text" text NOT NULL,
	"target_text" text NOT NULL,
	"aligned_by" text DEFAULT 'auto' NOT NULL,
	"note" text,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "segments_aligned_by_check" CHECK ("segments"."aligned_by" in ('auto', 'manual'))
);
--> statement-breakpoint
CREATE TABLE "translations" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"source_lang" text NOT NULL,
	"target_lang" text NOT NULL,
	"source_text" text NOT NULL,
	"result_text" text NOT NULL,
	"formality" text DEFAULT 'default' NOT NULL,
	"context" text,
	"provider" text DEFAULT 'deepl' NOT NULL,
	"billed_characters" integer,
	"times_requested" integer DEFAULT 1 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	"last_requested_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "translations_formality_check" CHECK ("translations"."formality" in ('default', 'more', 'less'))
);
--> statement-breakpoint
CREATE TABLE "users" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"email" text,
	"display_name" text NOT NULL,
	"native_lang" text DEFAULT 'es' NOT NULL,
	"ui_lang" text DEFAULT 'fr' NOT NULL,
	"settings" jsonb DEFAULT '{}'::jsonb NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "users_email_unique" UNIQUE("email")
);
--> statement-breakpoint
ALTER TABLE "segments" ADD CONSTRAINT "segments_translation_id_translations_id_fk" FOREIGN KEY ("translation_id") REFERENCES "public"."translations"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "translations" ADD CONSTRAINT "translations_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE INDEX "segments_translation" ON "segments" USING btree ("translation_id","position");--> statement-breakpoint
CREATE UNIQUE INDEX "translations_cache" ON "translations" USING btree ("user_id","source_lang","target_lang","formality",md5("source_text"));