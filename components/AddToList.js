"use client";
/* "＋ Liste" button: add an item (word or phrase) to one of your lists, or
   create a new list with it. Used in Vocabulaire and in the Dictionnaire.
   A list that already has the item shows ✓ (click again to remove it).    */
import { useEffect, useRef, useState } from "react";
import { useLists } from "@/lib/vocab/useVocab";
import { itemKey } from "@/lib/vocab/items";
import styles from "./AddToList.module.css";

export default function AddToList({ item, label = "＋ Liste", className = "" }) {
  const { lists, has, add, removeItem, create } = useLists();
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const box = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = e => { if (e.type === "keydown" ? e.key === "Escape" : !box.current?.contains(e.target)) setOpen(false); };
    document.addEventListener("pointerdown", close);
    document.addEventListener("keydown", close);
    return () => { document.removeEventListener("pointerdown", close); document.removeEventListener("keydown", close); };
  }, [open]);

  const inLists = lists.filter(l => has(l.id, item)).length;

  function onCreate(e) {
    e.preventDefault();
    if (!name.trim()) return;
    create(name, [item]);
    setName("");
  }

  return (
    <span className={`${styles.wrap} ${className}`} ref={box}>
      <button type="button" className={`${styles.btn} ${inLists ? styles.saved : ""}`}
              aria-expanded={open} aria-haspopup="true" onClick={() => setOpen(o => !o)}>
        {inLists ? `✓ ${inLists > 1 ? inLists + " listes" : "Dans une liste"}` : label}
      </button>
      {open && (
        <div className={styles.menu} role="group" aria-label="Mes listes">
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
        </div>
      )}
    </span>
  );
}
