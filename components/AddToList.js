"use client";
/* "＋ Liste" button: add an item (word or phrase) to one of your lists, or
   create a new list with it. Used in Vocabulaire and in the Dictionnaire.
   A list that already has the item shows ✓ (click again to remove it).
   compact: just a ＋, then a filled bookmark once saved (grammar example rows, faux amis).

   The menu is rendered in a PORTAL (directly in <body>, with position: fixed)
   so a parent with overflow: hidden (like the dictionary's result card) can't
   cut it off. It opens below the button, or above it when there's no room.  */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useLists } from "@/lib/vocab/useVocab";
import { itemKey } from "@/lib/vocab/items";
import styles from "./AddToList.module.css";

const MENU_WIDTH = 260;
const MENU_ROOM = 280;   // space the menu roughly needs below the button

function placeMenu(button) {
  const r = button.getBoundingClientRect();
  const below = window.innerHeight - r.bottom;
  const up = below < MENU_ROOM && r.top > below;
  return {
    left: Math.max(8, Math.min(r.left, window.innerWidth - MENU_WIDTH - 8)),
    ...(up ? { bottom: window.innerHeight - r.top + 6 } : { top: r.bottom + 6 }),
    maxHeight: Math.max(160, (up ? r.top : below) - 20),
  };
}

const Bookmark = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
    <path d="M6 3h12a1 1 0 0 1 1 1v17l-7-5-7 5V4a1 1 0 0 1 1-1z" fill="currentColor" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>
);

export default function AddToList({ item, label = "＋ Liste", className = "", compact = false }) {
  const { lists, has, add, removeItem, create } = useLists();
  const [pos, setPos] = useState(null);           // null = closed
  const [name, setName] = useState("");
  const button = useRef(null);
  const menu = useRef(null);
  const open = pos !== null;

  useEffect(() => {
    if (!open) return;
    const close = () => setPos(null);
    const onDown = e => { if (!menu.current?.contains(e.target) && !button.current?.contains(e.target)) close(); };
    const onKey = e => { if (e.key === "Escape") { close(); button.current?.focus(); } };
    const onScroll = e => { if (!menu.current?.contains(e.target)) close(); };   // the button moved: close
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    window.addEventListener("scroll", onScroll, true);
    window.addEventListener("resize", close);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
      window.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("resize", close);
    };
  }, [open]);

  const saved = lists.filter(l => has(l.id, item));
  const inLists = saved.length;
  // compact has no text: the name says what the icon shows
  const hint = inLists ? `Dans ${inLists > 1 ? "les listes" : "la liste"} : ${saved.map(l => l.name).join(", ")}` : "Ajouter à une liste";

  function onCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    create(name, [item]);
    setName("");
  }

  return (
    <span className={`${styles.wrap} ${className}`}>
      <button ref={button} type="button" className={`${styles.btn} ${compact ? styles.compact : ""} ${inLists ? styles.saved : ""}`}
              {...(compact ? { "aria-label": `${hint} (${item.fr})`, title: hint } : {})}
              aria-expanded={open} aria-haspopup="true"
              onClick={() => setPos(open ? null : placeMenu(button.current))}>
        {compact ? (inLists ? <Bookmark /> : "＋") : inLists ? `✓ ${inLists > 1 ? inLists + " listes" : "Dans une liste"}` : label}
      </button>
      {open && createPortal(
        <div ref={menu} className={styles.menu} role="group" aria-label="Mes listes" style={{ ...pos, width: MENU_WIDTH }}>
          {lists.length === 0 && <p className={styles.empty}>Pas encore de liste : crée la première.</p>}
          {lists.map(l => {
            const on = has(l.id, item);
            return (
              <button key={l.id} type="button" className={styles.opt} aria-pressed={on}
                      onClick={() => (on ? removeItem(l.id, itemKey(item)) : add(l.id, item))}>
                <span className={styles.check} aria-hidden="true">{on ? "✓" : ""}</span>
                <span className={styles.name}>{l.name}</span>
                <span className={styles.count}>{l.items.length}</span>
              </button>
            );
          })}
          <form className={styles.new} onSubmit={onCreate}>
            <input value={name} onChange={e => setName(e.target.value)} placeholder="Nouvelle liste…"
                   aria-label="Nom de la nouvelle liste" maxLength={40} />
            <button type="submit" aria-label="Créer la liste">＋</button>
          </form>
        </div>,
        document.body
      )}
    </span>
  );
}
