/* Luciole · vocabulary lists in Postgres (SERVER only: Route Handlers).
   The browser never talks to the database: it calls /api/listes and
   /api/marques, which call these functions.                              */
import "server-only";
import { and, asc, eq, max } from "drizzle-orm";
import { db } from "@/db";
import { vocabLists, vocabListItems, vocabMarks } from "@/db/schema";
import { transcribe } from "@/lib/ipa/transcribe";
import { MAX_ITEM_CHARS } from "./items";

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isUuid = s => typeof s === "string" && UUID.test(s);
const cleanName = name => (typeof name === "string" && name.trim() ? name.trim().slice(0, 40) : "Nouvelle liste");
const SOURCES = new Set(["a1", "dictionnaire", "traducteur", "transcrire", "faux-amis", "ecrit-oral", "grammaire"]);

/** A clean item, with its IPA: an item that arrives without IPA gets it now,
    when it is created (no more "fill it in later"). */
export function prepareItem(raw) {
  if (!raw || typeof raw !== "object" || typeof raw.fr !== "string" || !raw.fr.trim()) return null;
  const item = { ...raw, fr: raw.fr.trim().slice(0, MAX_ITEM_CHARS) };
  if (!item.ipa) {
    try { item.ipa = transcribe(item.fr).ipa; } catch { /* no IPA: still saved */ }
  }
  return item;
}
const sourceOf = item => (SOURCES.has(item.from) ? item.from : "a1");

/** Everything the Vocabulaire page needs, in one go: lists with items + marks. */
export async function loadAll(userId) {
  const lists = await db.select().from(vocabLists).where(eq(vocabLists.userId, userId))
    .orderBy(asc(vocabLists.position), asc(vocabLists.createdAt));
  const items = lists.length
    ? await db.select({ listId: vocabListItems.listId, item: vocabListItems.item }).from(vocabListItems)
        .innerJoin(vocabLists, eq(vocabLists.id, vocabListItems.listId))
        .where(eq(vocabLists.userId, userId))
        .orderBy(asc(vocabListItems.position), asc(vocabListItems.createdAt))
    : [];
  const marks = await db.select().from(vocabMarks).where(eq(vocabMarks.userId, userId));
  const status = {}, notes = {};
  for (const m of marks) {
    if (m.status) status[m.itemKey] = m.status;
    if (m.note) notes[m.itemKey] = m.note;
  }
  return {
    lists: lists.map(l => ({ id: l.id, name: l.name, items: items.filter(i => i.listId === l.id).map(i => i.item) })),
    status, notes,
  };
}

async function ownList(userId, listId) {
  if (!isUuid(listId)) return null;
  const [l] = await db.select().from(vocabLists).where(and(eq(vocabLists.id, listId), eq(vocabLists.userId, userId))).limit(1);
  return l ?? null;
}

export async function createList(userId, { id, name, items = [] }) {
  const [{ top } = {}] = await db.select({ top: max(vocabLists.position) }).from(vocabLists).where(eq(vocabLists.userId, userId));
  const [list] = await db.insert(vocabLists)
    .values({ ...(isUuid(id) ? { id } : {}), userId, name: cleanName(name), position: (top ?? -1) + 1 })
    .returning();
  const saved = [];
  for (const raw of items) {
    const item = await addItem(userId, list.id, raw);
    if (item) saved.push(item);
  }
  return { id: list.id, name: list.name, items: saved };
}

export async function renameList(userId, listId, name) {
  if (!(await ownList(userId, listId))) return null;
  const [l] = await db.update(vocabLists).set({ name: cleanName(name) }).where(eq(vocabLists.id, listId)).returning();
  return l;
}

export async function deleteList(userId, listId) {
  if (!(await ownList(userId, listId))) return false;
  await db.delete(vocabLists).where(eq(vocabLists.id, listId));   // its items go too (on delete cascade)
  return true;
}

/** Add an item to a list (nothing happens if it's already there). Returns the item as saved. */
export async function addItem(userId, listId, raw) {
  if (!(await ownList(userId, listId))) return null;
  const item = prepareItem(raw);
  if (!item) return null;
  const [{ top } = {}] = await db.select({ top: max(vocabListItems.position) }).from(vocabListItems).where(eq(vocabListItems.listId, listId));
  await db.insert(vocabListItems)
    .values({ listId, itemKey: item.fr, item, source: sourceOf(item), position: (top ?? -1) + 1 })
    .onConflictDoNothing();
  return item;
}

/** Change an item already in a list. Only the translation for now:
    phrases from Transcrire arrive without one, and any can be corrected. */
export async function updateItem(userId, listId, itemKey, { en }) {
  if (!(await ownList(userId, listId)) || typeof en !== "string") return null;
  const where = and(eq(vocabListItems.listId, listId), eq(vocabListItems.itemKey, itemKey));
  const [row] = await db.select({ item: vocabListItems.item }).from(vocabListItems).where(where).limit(1);
  if (!row) return null;
  const item = { ...row.item, en: en.trim().slice(0, 300) };
  await db.update(vocabListItems).set({ item }).where(where);
  return item;
}

export async function removeItem(userId, listId, itemKey) {
  if (!(await ownList(userId, listId))) return false;
  await db.delete(vocabListItems).where(and(eq(vocabListItems.listId, listId), eq(vocabListItems.itemKey, itemKey)));
  return true;
}

/** "Je sais / À revoir" and the note: one row per word, updated in place (upsert). */
export async function setMark(userId, itemKey, { status, note }) {
  const patch = {};
  if (status !== undefined) patch.status = status === "sais" || status === "revoir" ? status : null;
  if (note !== undefined) patch.note = typeof note === "string" && note.trim() ? note.slice(0, 300) : null;
  await db.insert(vocabMarks).values({ userId, itemKey, ...patch })
    .onConflictDoUpdate({ target: [vocabMarks.userId, vocabMarks.itemKey], set: { ...patch, updatedAt: new Date() } });
}

/** One-time move from the browser: only when the database has nothing yet for this user. */
export async function importFromBrowser(userId, { lists = [], status = {}, notes = {} }) {
  const now = await loadAll(userId);
  if (now.lists.length || Object.keys(now.status).length || Object.keys(now.notes).length) return { imported: false };
  for (const l of lists.slice(0, 100)) await createList(userId, { name: l.name, items: Array.isArray(l.items) ? l.items : [] });
  const keys = new Set([...Object.keys(status), ...Object.keys(notes)]);
  for (const k of keys) await setMark(userId, k.slice(0, 500), { status: status[k], note: notes[k] });
  return { imported: true };
}
