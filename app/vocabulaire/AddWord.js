"use client";
/* "Ajouter un mot" box for one of your lists.
   Suggestions come from the A1 words first (they have pictures and sentences),
   then from the whole dictionary (/api/dictionnaire). A dictionary word may
   have several meanings: you pick the French word you want.                */
import { useRef, useState } from "react";
import { fold } from "@/lib/dictionnaire/fold";
import { itemFromDictionary, itemKey } from "@/lib/vocab/items";
import s from "./vocabulaire.module.css";

export default function AddWord({ a1Words, onAdd, inList }) {
  const [text, setText] = useState("");
  const [sugg, setSugg] = useState([]);
  const [choices, setChoices] = useState([]);    // dictionary results to pick from
  const timer = useRef(null);

  function onType(e) {
    const v = e.target.value;
    setText(v);
    setChoices([]);
    clearTimeout(timer.current);
    const q = fold(v.trim());
    if (q.length < 2) { setSugg([]); return; }
    const local = a1Words
      .filter(w => fold(w.base).startsWith(q) || fold(w.en).startsWith(q))
      .slice(0, 4)
      .map(w => ({ kind: "a1", word: w.fr, detail: w.en, item: w }));
    setSugg(local);
    timer.current = setTimeout(async () => {
      try {
        const r = await fetch("/api/dictionnaire?" + new URLSearchParams({ q: v, type: "suggest" }));
        const { suggestions } = await r.json();
        setSugg([...local, ...suggestions.slice(0, 6).map(x => ({ kind: "dict", word: x.word, detail: x.detail, lang: x.lang }))]);
      } catch { /* offline: keep the A1 suggestions */ }
    }, 150);
  }

  async function pick(sg) {
    setSugg([]);
    if (sg.kind === "a1") { onAdd(sg.item); setText(""); return; }
    const r = await fetch("/api/dictionnaire?" + new URLSearchParams({ q: sg.word, lang: sg.lang }));
    const data = await r.json();
    const items = data.results.slice(0, 5).map(itemFromDictionary);
    if (items.length === 1) { onAdd(items[0]); setText(""); } else setChoices(items);
  }

  return (
    <div className={s.addWord}>
      <input value={text} onChange={onType} placeholder="Ajouter un mot : pomme, to run, gare…"
             aria-label="Ajouter un mot à la liste" maxLength={60} />
      {sugg.length > 0 && (
        <ul className={s.addSugg}>
          {sugg.map((sg, n) => (
            <li key={sg.kind + sg.word + n}>
              <button type="button" onClick={() => pick(sg)}>
                <span className={s.badge}>{sg.kind === "a1" ? "A1" : sg.lang === "en" ? "EN" : "FR"}</span>
                <strong>{sg.word}</strong> <span className={s.sDetail}>{sg.detail}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
      {choices.length > 0 && (
        <div className={s.addChoices}>
          <span>Lequel ?</span>
          {choices.map(it => (
            <button key={itemKey(it)} type="button" className="alt" disabled={inList(it)}
                    onClick={() => { onAdd(it); setChoices([]); setText(""); }} title={it.en}>
              {it.fr} <small>· {it.en.slice(0, 30)}</small>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
