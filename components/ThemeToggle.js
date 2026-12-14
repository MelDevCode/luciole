"use client";
/* Sun / moon button in the menu: switches between night ("Heure bleue") and
   day ("Matin lavande").
   The theme is the data-theme attribute on <html>; the small script in
   app/layout.js sets it BEFORE the page is drawn (your saved choice, otherwise
   your computer's light/dark setting), so there's no dark → light flash.
   useSyncExternalStore reads that attribute and re-renders when it changes. */
import ThemeIcon from "./ThemeIcon";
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
      {/* by day the moon (= go to night, dawn drawing), at night the sun (= go to day, night drawing) */}
      {theme && <ThemeIcon className="theme-ico" src={theme === "jour" ? "/img/icons/app/lune.png" : "/img/icons/app/soleil.png"}
                           width={76} height={76} alt="" />}
    </button>
  );
}
