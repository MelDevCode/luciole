"use client";
/* Sun / moon button in the menu: switches between night ("Heure bleue") and
   day ("Matin lavande").
   The theme is the data-theme attribute on <html>; the small script in
   app/layout.js sets it BEFORE the page is drawn (your saved choice, otherwise
   your computer's light/dark setting), so there's no dark → light flash.
   useSyncExternalStore reads that attribute and re-renders when it changes. */
import { useSyncExternalStore } from "react";

export const THEME_KEY = "luciole-theme";

function subscribe(onChange) {
  const obs = new MutationObserver(onChange);
  obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => obs.disconnect();
}
const current = () => document.documentElement.dataset.theme || "nuit";

export default function ThemeToggle() {
  const theme = useSyncExternalStore(subscribe, current, () => null);   // null on the server: we don't know yet
  const next = theme === "jour" ? "nuit" : "jour";
  const label = next === "jour" ? "Passer au thème de jour" : "Passer au thème de nuit";

  function toggle() {
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem(THEME_KEY, next); } catch { /* private mode: it just won't be remembered */ }
  }

  return (
    <button type="button" className="theme-toggle" onClick={toggle} aria-label={label} title={label}>
      {theme === "jour" && (       /* by day, show the moon (= go to night) */
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
      )}
      {theme === "nuit" && (       /* at night, show the sun (= go to day) */
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="4.2" />
          <path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6" />
        </svg>
      )}
    </button>
  );
}
