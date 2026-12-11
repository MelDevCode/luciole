"use client";
/* Luciole · "Déjà écouté": the words you have chosen to listen to.
   markHeard("nous") when a word is played on purpose (a click, not a hover);
   useHeard() → a Set of keys, heardKey(word) to look one up.
   Saved in this browser (localStorage), like the other small preferences.  */
import { useSyncExternalStore } from "react";

const KEY = "luciole.heard";
const MAX = 5000;                       // plenty for A1–A2; the oldest go first

// "un acteur · une actrice", "un acteur, une actrice", "m*ai*son" → one same key
export const heardKey = text => text.toLowerCase().replace(/[*‿⁀]/g, "").replace(/\s*[,·|]\s*/g, " ").replace(/\s+/g, " ").trim();

let cache = null;
const listeners = new Set();
const EMPTY = new Set();

function read() {
  if (cache) return cache;
  try { cache = new Set(JSON.parse(localStorage.getItem(KEY)) || []); } catch { cache = new Set(); }
  return cache;
}

export function markHeard(text) {
  const k = heardKey(text);
  if (!k || read().has(k)) return;
  cache = new Set([...read(), k]);      // a new Set, so React sees the change
  try { localStorage.setItem(KEY, JSON.stringify([...cache].slice(-MAX))); } catch { /* storage full or off: still shown this visit */ }
  listeners.forEach(f => f());
}

function subscribe(f) {
  listeners.add(f);
  const onStorage = e => { if (e.key === KEY) { cache = null; f(); } };   // another tab
  window.addEventListener("storage", onStorage);
  return () => { listeners.delete(f); window.removeEventListener("storage", onStorage); };
}

export function useHeard() {
  return useSyncExternalStore(subscribe, read, () => EMPTY);
}
