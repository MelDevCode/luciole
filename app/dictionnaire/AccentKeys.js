"use client";
/* The French letters most keyboards don't have, as small keycaps under the
   search bar. Click one → it's typed where the cursor is. ⇧ switches to capitals.
   (The search ignores accents anyway: "fenetre" finds "fenêtre". The keys are
   for typing a word correctly, and for learning where the accents go.)       */
import { useState } from "react";
import styles from "./keys.module.css";

const GROUPS = [
  ["é", "è", "ê", "ë"],
  ["à", "â"],
  ["î", "ï"],
  ["ô"],
  ["ù", "û", "ü"],
  ["ç"],
  ["œ", "æ"],
];

export default function AccentKeys({ onKey }) {
  const [caps, setCaps] = useState(false);
  return (
    <div className={styles.keys} role="group" aria-label="Lettres françaises">
      {GROUPS.map(g => (
        <div key={g[0]} className={styles.group}>
          {g.map(ch => {
            const c = caps ? ch.toUpperCase() : ch;
            return (
              // onMouseDown + preventDefault: the search box keeps the focus (and its cursor)
              <button key={ch} type="button" className={styles.key} onMouseDown={e => e.preventDefault()}
                      onClick={() => onKey(c)} aria-label={`Taper ${c}`}>{c}</button>
            );
          })}
        </div>
      ))}
      <button type="button" className={`${styles.key} ${styles.shift}`} aria-pressed={caps}
              onMouseDown={e => e.preventDefault()} onClick={() => setCaps(v => !v)}
              aria-label="Majuscules" title="Majuscules">⇧</button>
    </div>
  );
}
