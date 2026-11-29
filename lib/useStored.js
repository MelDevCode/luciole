"use client";
/* useStored("luciole.lang", "auto") → [value, setValue]
   A string saved in localStorage that React components can read and update.
   useSyncExternalStore is React's way to read an outside source (here the
   browser's storage) without a server/browser mismatch: the server renders
   the fallback, the browser then shows the saved value.                    */
import { useCallback, useSyncExternalStore } from "react";

const EVENT = "luciole-storage";   // fired when WE change a value (the "storage" event only fires for other tabs)

function subscribe(callback) {
  window.addEventListener("storage", callback);
  window.addEventListener(EVENT, callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(EVENT, callback);
  };
}

export function useStored(key, fallback) {
  const value = useSyncExternalStore(
    subscribe,
    () => { try { return localStorage.getItem(key) ?? fallback; } catch { return fallback; } },
    () => fallback,
  );
  const setValue = useCallback(v => {
    try { localStorage.setItem(key, v); } catch { /* storage unavailable: the app still works */ }
    window.dispatchEvent(new Event(EVENT));
  }, [key]);
  return [value, setValue];
}
