"use client";
/* Luciole · Vocabulaire: your lists, "Je sais / À revoir" and notes.
   They live in Postgres now (tables vocab_lists, vocab_list_items, vocab_marks),
   reached through /api/listes and /api/marques.

   - One shared copy in the browser: every component that uses these hooks
     sees the same data (useSyncExternalStore), loaded once per visit.
   - Changes show at once ("optimistic"), then go to the server. If the server
     says no, we reload the truth from it.
   - First visit after the move: what the browser had in localStorage is sent
     once to /api/listes/import. The old copy stays in the browser as a backup.
   The functions are the same as before, so the pages didn't need to change. */
import { useEffect, useSyncExternalStore } from "react";
import { itemKey } from "./items";

const EMPTY = { lists: [], status: {}, notes: {} };
const MIGRATED = "luciole.lists.migrated";

let state = EMPTY;
const listeners = new Set();
const emit = next => { state = next; listeners.forEach(f => f()); };
const subscribe = f => { listeners.add(f); return () => listeners.delete(f); };

async function send(url, method = "GET", body) {
  const r = await fetch(url, {
    method, headers: body ? { "Content-Type": "application/json" } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!r.ok) throw new Error(`${method} ${url} → ${r.status}`);
  return r.status === 204 ? null : r.json();
}

/* ---------- loading (once), with the one-time import from localStorage ---------- */
const isEmpty = d => !d.lists.length && !Object.keys(d.status).length && !Object.keys(d.notes).length;
const readOld = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };

async function importOld() {
  if (localStorage.getItem(MIGRATED)) return false;
  const old = { lists: readOld("luciole.lists", []), status: readOld("luciole.vocab.status", {}), notes: readOld("luciole.vocab.notes", {}) };
  let imported = false;
  if (!isEmpty(old)) imported = (await send("/api/listes/import", "POST", old)).imported;
  localStorage.setItem(MIGRATED, new Date().toISOString());
  return imported;
}

let loading = null;
function load() {
  loading ??= (async () => {
    try {
      let data = await send("/api/listes");
      if (isEmpty(data) && (await importOld())) data = await send("/api/listes");
      emit(data);
    } catch (err) {
      console.error("[listes]", err);
      loading = null;                                     // try again next time a page needs it
    }
  })();
  return loading;
}
const resync = err => { console.error("[listes]", err); loading = null; load(); };

function useVocab() {
  const data = useSyncExternalStore(subscribe, () => state, () => EMPTY);
  useEffect(() => { load(); }, []);
  return data;
}

/* ---------- lists ---------- */
const setLists = f => emit({ ...state, lists: f(state.lists) });
const replaceItem = (listId, saved) =>
  setLists(ls => ls.map(l => (l.id !== listId ? l : { ...l, items: l.items.map(i => (itemKey(i) === itemKey(saved) ? saved : i)) })));

export function useLists() {
  const { lists } = useVocab();
  const has = (id, item) => !!lists.find(l => l.id === id)?.items.some(i => itemKey(i) === itemKey(item));
  return {
    lists,
    has,
    create(name, items = []) {
      const id = crypto.randomUUID();                     // chosen here, so the page can open the list right away
      const clean = name.trim() || "Nouvelle liste";
      setLists(ls => [...ls, { id, name: clean, items }]);
      send("/api/listes", "POST", { id, name: clean, items })
        .then(({ list }) => setLists(ls => ls.map(l => (l.id === id ? { ...l, items: list.items } : l))))   // items now carry their IPA
        .catch(resync);
      return id;
    },
    rename(id, name) {
      const clean = name.trim();
      if (!clean) return;
      setLists(ls => ls.map(l => (l.id === id ? { ...l, name: clean } : l)));
      send(`/api/listes/${id}`, "PATCH", { name: clean }).catch(resync);
    },
    remove(id) {
      setLists(ls => ls.filter(l => l.id !== id));
      send(`/api/listes/${id}`, "DELETE").catch(resync);
    },
    add(id, item) {
      if (has(id, item)) return;
      setLists(ls => ls.map(l => (l.id === id ? { ...l, items: [...l.items, item] } : l)));
      send(`/api/listes/${id}/items`, "POST", { item })
        .then(({ item: saved }) => replaceItem(id, saved))   // the server's copy has the IPA
        .catch(resync);
    },
    setTranslation(id, key, en) {
      const clean = en.trim();
      setLists(ls => ls.map(l => (l.id !== id ? l : { ...l, items: l.items.map(i => (itemKey(i) === key ? { ...i, en: clean } : i)) })));
      send(`/api/listes/${id}/items?key=${encodeURIComponent(key)}`, "PATCH", { en: clean }).catch(resync);
    },
    removeItem(id, key) {
      setLists(ls => ls.map(l => (l.id === id ? { ...l, items: l.items.filter(i => itemKey(i) !== key) } : l)));
      send(`/api/listes/${id}/items?key=${encodeURIComponent(key)}`, "DELETE").catch(resync);
    },
  };
}

/* ---------- "Je sais / À revoir" and notes ---------- */
const noteTimers = {};

export function useStatus() {
  const { status } = useVocab();
  const set = (key, value) => {
    const next = { ...state.status };
    if (value) next[key] = value; else delete next[key];
    emit({ ...state, status: next });
    send("/api/marques", "PUT", { key, status: value || null }).catch(resync);
  };
  return [status, set];
}

export function useNotes() {
  const { notes } = useVocab();
  const set = (key, value) => {
    const next = { ...state.notes };
    if (value) next[key] = value; else delete next[key];
    emit({ ...state, notes: next });
    clearTimeout(noteTimers[key]);                        // typing: save when the typing pauses
    noteTimers[key] = setTimeout(() => send("/api/marques", "PUT", { key, note: value || "" }).catch(resync), 600);
  };
  return [notes, set];
}
