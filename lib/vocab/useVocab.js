"use client";
/* Luciole · Vocabulaire: what the browser remembers (localStorage)
   - lists  : your lists  [{ id, name, items: [item…] }]
   - status : "sais" (I know it) or "revoir" (to review), per item key
   - notes  : your little note per item key
   Items are stored WHOLE inside the list (not just a reference), so a word
   from the dictionary or a translated phrase works exactly like an A1 word. */
import { useMemo } from "react";
import { useStored } from "@/lib/useStored";
import { itemKey } from "./items";

const parse = (raw, fallback) => { try { return JSON.parse(raw); } catch { return fallback; } };
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);

export function useLists() {
  const [raw, setRaw] = useStored("luciole.lists", "[]");
  const lists = useMemo(() => parse(raw, []), [raw]);
  const save = next => setRaw(JSON.stringify(next));

  return {
    lists,
    create(name, items = []) {
      const id = newId();
      save([...lists, { id, name: name.trim() || "Nouvelle liste", items }]);
      return id;
    },
    rename: (id, name) => save(lists.map(l => (l.id === id ? { ...l, name: name.trim() || l.name } : l))),
    remove: id => save(lists.filter(l => l.id !== id)),
    has: (id, item) => !!lists.find(l => l.id === id)?.items.some(i => itemKey(i) === itemKey(item)),
    add(id, item) {
      save(lists.map(l => (l.id !== id || l.items.some(i => itemKey(i) === itemKey(item)) ? l
        : { ...l, items: [...l.items, item] })));
    },
    removeItem: (id, key) => save(lists.map(l => (l.id === id ? { ...l, items: l.items.filter(i => itemKey(i) !== key) } : l))),
  };
}

function useMap(storageKey) {
  const [raw, setRaw] = useStored(storageKey, "{}");
  const map = useMemo(() => parse(raw, {}), [raw]);
  const set = (key, value) => {
    const next = { ...map };
    if (value) next[key] = value; else delete next[key];
    setRaw(JSON.stringify(next));
  };
  return [map, set];
}

export const useStatus = () => useMap("luciole.vocab.status");   // { "la pomme": "sais" }
export const useNotes = () => useMap("luciole.vocab.notes");     // { "la pomme": "vu au marché" }
