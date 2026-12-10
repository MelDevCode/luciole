CREATE TABLE "vocab_list_items" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"list_id" uuid NOT NULL,
	"item_key" text NOT NULL,
	"item" jsonb NOT NULL,
	"source" text DEFAULT 'a1' NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vocab_lists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"name" text NOT NULL,
	"position" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE TABLE "vocab_marks" (
	"user_id" uuid NOT NULL,
	"item_key" text NOT NULL,
	"status" text,
	"note" text,
	"updated_at" timestamp with time zone DEFAULT now() NOT NULL,
	CONSTRAINT "vocab_marks_user_id_item_key_pk" PRIMARY KEY("user_id","item_key"),
	CONSTRAINT "vocab_marks_status_check" CHECK ("vocab_marks"."status" is null or "vocab_marks"."status" in ('sais', 'revoir'))
);
--> statement-breakpoint
ALTER TABLE "vocab_list_items" ADD CONSTRAINT "vocab_list_items_list_id_vocab_lists_id_fk" FOREIGN KEY ("list_id") REFERENCES "public"."vocab_lists"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vocab_lists" ADD CONSTRAINT "vocab_lists_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "vocab_marks" ADD CONSTRAINT "vocab_marks_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;--> statement-breakpoint
CREATE UNIQUE INDEX "vocab_list_items_unique" ON "vocab_list_items" USING btree ("list_id","item_key");--> statement-breakpoint
CREATE INDEX "vocab_list_items_list" ON "vocab_list_items" USING btree ("list_id","position");--> statement-breakpoint
CREATE INDEX "vocab_lists_user" ON "vocab_lists" USING btree ("user_id","position");