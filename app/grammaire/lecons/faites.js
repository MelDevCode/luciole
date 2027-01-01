/* Les leçons « faites » (saved in the browser): a lesson is done once its three
   « Trouve l'erreur » sentences are fixed. { id: "2026-12-17" }                  */
import { useSyncExternalStore } from "react";

const KEY = "luciole.grammaire.faites";
const EVENT = "luciole-storage";            // the same event useStored listens to

export function loadFaites() {
  try { return JSON.parse(localStorage.getItem(KEY) || "{}"); } catch { return {}; }
}

export function markFaite(id) {
  const all = loadFaites();
  if (!all[id]) all[id] = new Date().toISOString().slice(0, 10);
  try { localStorage.setItem(KEY, JSON.stringify(all)); } catch { /* private mode: nothing to keep */ }
  window.dispatchEvent(new Event(EVENT));
}

function subscribe(cb) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => { window.removeEventListener("storage", cb); window.removeEventListener(EVENT, cb); };
}

/** true once the lesson is done (false on the server) */
export const useFaite = id => useSyncExternalStore(subscribe, () => !!loadFaites()[id], () => false);
