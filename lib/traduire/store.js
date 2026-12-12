/* Luciole · Traduire: everything the translator reads or writes in the
   database. Server only (Route Handlers and the page call these).

   The cache: before paying DeepL, look for the same text with the same
   languages and formality. The unique index "translations_cache" covers
   exactly that (user, source, target, formality, md5(text)), so the
   lookup is instant even with thousands of translations.                 */
import "server-only";
import { and, asc, count, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { users, translations, segments } from "@/db/schema";
import { transcribe, IPA_VERSION } from "@/lib/ipa/transcribe";

/* No accounts yet: "the user" is the first (only) row in users.
   When there are accounts, this is the one function to change. */
export async function currentUser() {
  const [u] = await db.select().from(users).orderBy(asc(users.createdAt)).limit(1);
  if (!u) throw new Error("Aucun utilisateur : ajoute une ligne dans la table users.");
  return u;
}

/** The cached translation for this exact request, or null. */
export async function findCached(userId, { text, source, target, formality }) {
  const [row] = await db.select().from(translations).where(and(
    eq(translations.userId, userId),
    eq(translations.sourceLang, source),
    eq(translations.targetLang, target),
    eq(translations.formality, formality),
    sql`md5(${translations.sourceText}) = md5(${text})`,   // uses the index…
    eq(translations.sourceText, text),                     // …and makes sure (md5 can collide)
  )).limit(1);
  return row ?? null;
}

/** Opened again from the cache: count it, nothing is billed. */
export async function touch(id) {
  const [row] = await db.update(translations)
    .set({ timesRequested: sql`${translations.timesRequested} + 1`, lastRequestedAt: sql`now()` })
    .where(eq(translations.id, id)).returning();
  return row;
}

/** A new translation from DeepL. */
export async function saveTranslation(userId, req, result) {
  const [row] = await db.insert(translations).values({
    userId, sourceLang: req.source, targetLang: req.target, formality: req.formality,
    sourceText: req.text, resultText: result.text, context: req.context?.trim() || null,
    billedCharacters: result.billed,
  }).returning();
  return row;
}

/** "Retraduire": a fresh DeepL result replaces the old one. Its segments no longer match, so they go. */
export async function replaceTranslation(id, req, result) {
  return db.transaction(async tx => {
    await tx.delete(segments).where(eq(segments.translationId, id));
    const [row] = await tx.update(translations).set({
      resultText: result.text, context: req.context?.trim() || null,
      billedCharacters: sql`coalesce(${translations.billedCharacters}, 0) + ${result.billed}`,
      timesRequested: sql`${translations.timesRequested} + 1`, lastRequestedAt: sql`now()`,
    }).where(eq(translations.id, id)).returning();
    return row;
  });
}

/** Latest translations, for "Mes traductions" (with how many segments each has).
    `result` = the start of the translation, for Mon carnet. */
export async function history(userId, limit = 30) {
  return db.select({
    id: translations.id, source: translations.sourceLang, target: translations.targetLang,
    formality: translations.formality, text: sql`left(${translations.sourceText}, 160)`,
    result: sql`left(${translations.resultText}, 160)`,
    billed: translations.billedCharacters, times: translations.timesRequested,
    last: translations.lastRequestedAt, segments: count(segments.id),
  })
    .from(translations)
    .leftJoin(segments, eq(segments.translationId, translations.id))
    .where(eq(translations.userId, userId))
    .groupBy(translations.id)
    .orderBy(desc(translations.lastRequestedAt))
    .limit(limit);
}

/** One translation of this user + its segments in order, or null. */
export async function getTranslation(userId, id) {
  const [t] = await db.select().from(translations)
    .where(and(eq(translations.id, id), eq(translations.userId, userId))).limit(1);
  if (!t) return null;
  const segs = await db.select().from(segments)
    .where(eq(segments.translationId, id)).orderBy(asc(segments.position));
  return { ...t, segments: segs };
}

/** Save the alignment: the old segments are replaced by the new list (in one transaction). */
export async function saveSegments(id, list, manual) {
  return db.transaction(async tx => {
    await tx.delete(segments).where(eq(segments.translationId, id));
    if (!list.length) return [];
    return tx.insert(segments).values(list.map((s, i) => ({
      translationId: id, position: i + 1,
      sourceText: s.sourceText, targetText: s.targetText,
      edited: !!s.edited, alignedBy: manual ? "manual" : "auto",
    }))).returning();
  });
}

export async function deleteTranslation(userId, id) {
  const rows = await db.delete(translations)
    .where(and(eq(translations.id, id), eq(translations.userId, userId))).returning({ id: translations.id });
  return rows.length > 0;
}

/* IPA of the French side of a translation (source or result), saved with it.
   Free (Luciole's own engine). Made again if the engine's rules changed (v). */
export async function withIpa(t) {
  if (!t) return t;
  const fr = t.targetLang === "fr" ? t.resultText : t.sourceLang === "fr" ? t.sourceText : null;
  if (!fr) return t;
  if (t.ipa?.v === IPA_VERSION && t.ipa.text === fr.slice(0, t.ipa.text.length)) return t;
  const ipa = { ...transcribe(fr), side: t.targetLang === "fr" ? "result" : "source" };
  await db.update(translations).set({ ipa }).where(eq(translations.id, t.id));
  return { ...t, ipa };
}
