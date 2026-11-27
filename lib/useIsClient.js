"use client";
/* useIsClient(): false while the page is rendered on the server (and during the
   first render in the browser), true once React runs in the browser.
   Use it for things that only make sense in the browser, like "today's date"
   on YOUR computer, without causing a server/browser mismatch.
   (useSyncExternalStore is React's official way to read browser-only values.) */
import { useSyncExternalStore } from "react";

const subscribe = () => () => {};   // nothing to listen to: the value never changes

export function useIsClient() {
  return useSyncExternalStore(subscribe, () => true, () => false);
}
