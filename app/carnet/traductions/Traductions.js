"use client";
/* The list of my translations: the original, the start of the translation,
   the languages and the date. Click → /traduire?t=<id>.
   🔊 reads the French side out loud (the whole text, fetched from the database).
   ✕ asks first, then deletes (DELETE /api/traduire/<id>: the database only, no DeepL). */
import { useState } from "react";
import Link from "next/link";
import { speak, stopSpeech } from "@/lib/voice";
import s from "./traductions.module.css";

const date = iso => new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "short", year: "numeric" });

export default function Traductions({ initial }) {
  const [items, setItems] = useState(initial);
  const [toDelete, setToDelete] = useState(null);
  const [error, setError] = useState("");
  const [playing, setPlaying] = useState(null);           // id being read out

  async function listen(h) {
    stopSpeech();
    if (playing === h.id) { setPlaying(null); return; }   // second click = stop
    setPlaying(h.id);
    try {
      const res = await fetch(`/api/traduire/${h.id}`);
      const { translation: t } = await res.json();
      await speak(h.source === "fr" ? t.sourceText : t.resultText);
    } catch {
      setError("Impossible de lire cette traduction.");
    }
    setPlaying(p => (p === h.id ? null : p));
  }

  async function remove(id) {
    if (toDelete !== id) { setToDelete(id); return; }       // first click asks, second click deletes
    const res = await fetch(`/api/traduire/${id}`, { method: "DELETE" });
    if (res.ok) { setItems(list => list.filter(h => h.id !== id)); setError(""); }
    else setError("Impossible de supprimer cette traduction.");
    setToDelete(null);
  }

  if (!items.length) {
    return <p className={s.empty}>Rien pour l&apos;instant. <Link href="/traduire">Traduire un texte →</Link></p>;
  }
  return (
    <>
      {error && <p className={s.error} role="alert">{error}</p>}
      <p className={s.count}>{items.length} traduction{items.length > 1 ? "s" : ""}</p>
      <ul className={s.list}>
        {items.map(h => (
          <li key={h.id} className={s.item}>
            <Link className={s.open} href={`/traduire?t=${h.id}`}>
              <span className={s.meta} suppressHydrationWarning>
                <b>{h.source.toUpperCase()} → {h.target.toUpperCase()}</b>
                {h.formality !== "default" && ` · ${h.formality === "more" ? "vous" : "tu"}`}
                {" · "}{date(h.last)}{h.segments ? ` · ${h.segments} paires` : ""}
              </span>
              <span className={s.src}>{h.text}</span>
              {h.result && <span className={s.res}>{h.result}</span>}
            </Link>
            {/* 🔊 and ✕ sit in the card's top-right corner, but OUTSIDE the link
                (a button can't be inside a link), placed over it with CSS */}
            <div className={s.actions}>
            {(h.source === "fr" || h.target === "fr") && (
              <button type="button" className={`${s.listen} ${playing === h.id ? s.on : ""}`} onClick={() => listen(h)}
                      aria-label={playing === h.id ? "Arrêter" : "Écouter le texte en français"}
                      title={playing === h.id ? "Arrêter" : "Écouter le français"}>{playing === h.id ? "■" : "🔊"}</button>
            )}
            <button type="button" className={s.del} onClick={() => remove(h.id)} onBlur={() => setToDelete(null)}
                    aria-label="Supprimer cette traduction">{toDelete === h.id ? "Supprimer ?" : "✕"}</button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
