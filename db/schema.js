/* Luciole · database schema (Drizzle ORM → PostgreSQL)
   Each table below becomes a CREATE TABLE in db/migrations/ when you run
   `npx drizzle-kit generate`. Change a table here, generate again, and
   Drizzle writes the ALTER TABLE for you.

   Start: 3 tables. More come with their features (items, collections,
   pages…): see "Base de données" in the Carnet d'idées.                    */
import { sql } from "drizzle-orm";
import { pgTable, uuid, text, integer, boolean, jsonb, timestamp, check, index, uniqueIndex } from "drizzle-orm/pg-core";

const createdAt = () => timestamp("created_at", { withTimezone: true }).notNull().defaultNow();

/* ---------- users: only Mel for now, but every personal table points here ---------- */
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  email: text("email").unique(),                                  // optional until there are accounts
  displayName: text("display_name").notNull(),                    // "Melissa" → "Bonjour Melissa !"
  nativeLang: text("native_lang").notNull().default("es"),        // traps for Spanish speakers
  uiLang: text("ui_lang").notNull().default("fr"),                // interface language
  settings: jsonb("settings").notNull().default({}),              // voice, toggles… (instead of localStorage)
  createdAt: createdAt(),
});

/* ---------- translations: every DeepL request, stored whole (the full context) ----------
   The unique index is the cache: same user + languages + formality + text
   = same row, so the same sentence is never paid for twice.             */
export const translations = pgTable("translations", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  sourceLang: text("source_lang").notNull(),                      // es, en, fr, ja…
  targetLang: text("target_lang").notNull(),
  sourceText: text("source_text").notNull(),
  resultText: text("result_text").notNull(),
  formality: text("formality").notNull().default("default"),      // default | more (vous) | less (tu)
  context: text("context"),                                       // hint sent to DeepL (not billed)
  provider: text("provider").notNull().default("deepl"),
  billedCharacters: integer("billed_characters"),
  ipa: jsonb("ipa"),                                              // IPA of the French side (lib/ipa/transcribe.js), free, made by Luciole
  timesRequested: integer("times_requested").notNull().default(1),
  createdAt: createdAt(),
  lastRequestedAt: timestamp("last_requested_at", { withTimezone: true }).notNull().defaultNow(),
}, t => [
  check("translations_formality_check", sql`${t.formality} in ('default', 'more', 'less')`),
  uniqueIndex("translations_cache").on(t.userId, t.sourceLang, t.targetLang, t.formality, sql`md5(${t.sourceText})`),
]);

/* ---------- segments: source ↔ target pairs, aligned AFTER translating ----------
   One translation, many segments. A segment can hold 1 sentence ↔ 2, or 2 ↔ 1:
   Mel checks the alignment (aligned_by = manual).                        */
export const segments = pgTable("segments", {
  id: uuid("id").primaryKey().defaultRandom(),
  translationId: uuid("translation_id").notNull().references(() => translations.id, { onDelete: "cascade" }),
  position: integer("position").notNull(),                        // 1, 2, 3… within the translation
  sourceText: text("source_text").notNull(),
  targetText: text("target_text").notNull(),
  alignedBy: text("aligned_by").notNull().default("auto"),        // auto (suggested) | manual (checked)
  edited: boolean("edited").notNull().default(false),             // true = Mel corrected the text by hand
  note: text("note"),
  createdAt: createdAt(),
}, t => [
  check("segments_aligned_by_check", sql`${t.alignedBy} in ('auto', 'manual')`),
  index("segments_translation").on(t.translationId, t.position),
]);
