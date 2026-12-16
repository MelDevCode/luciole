"use client";
/* The word's panel (side drawer on desktop, bottom sheet on phones):
   word, IPA, sound, meaning, sentence in context, "Je sais / À revoir",
   a personal note, add to a list. Above the word: Écouter · Conjuguer · Dictionnaire.
   Opened from one of my lists (listId), the translation can be added or changed.
   ← → go to the previous / next word, Esc closes.                         */
import Link from "next/link";
import { useEffect, useState } from "react";
import Ipa from "@/components/Ipa";
import AddToList from "@/components/AddToList";
import { GENDER, typeClass } from "@/lib/dictionnaire/format";
import { playWord } from "@/lib/audio";
import { markHeard } from "@/lib/heard";
import { sayText, audioUrl, iconSrc, dayIconSrc, itemKey, conjHref } from "@/lib/vocab/items";
import ThemeIcon from "@/components/ThemeIcon";
import { useStatus, useNotes, useLists } from "@/lib/vocab/useVocab";
import s from "./vocabulaire.module.css";
import p from "./panel.module.css";

/* The translation of an item in one of my lists: shown, added or changed */
function Translation({ item, listId }) {
  const { setTranslation } = useLists();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(item.en || "");

  const start = () => { setDraft(item.en || ""); setEditing(true); };
  const save = () => { setTranslation(listId, itemKey(item), draft); setEditing(false); };

  if (editing) {
    return (
      <form className={p.enForm} onSubmit={e => { e.preventDefault(); save(); }}>
        <label className={s.noteLabel} htmlFor="en">Traduction</label>
        <input id="en" className={p.enInput} value={draft} maxLength={300} autoFocus
               placeholder="I don't know." onChange={e => setDraft(e.target.value)}
               onKeyDown={e => { if (e.key === "Escape") { e.stopPropagation(); setEditing(false); } }} />
        <div className={p.enActions}>
          <button type="submit" className={`${p.btn} ${p.listen}`}>Enregistrer</button>
          <button type="button" className={p.enCancel} onClick={() => setEditing(false)}>Annuler</button>
        </div>
      </form>
    );
  }
  return item.en ? (
    <p className={`${s.panelEn} ${p.enRow}`}>
      <span>{item.en}</span>
      <button type="button" className={p.enEdit} onClick={start} aria-label="Modifier la traduction" title="Modifier la traduction">✎</button>
    </p>
  ) : (
    <button type="button" className={p.enAdd} onClick={start}>＋ Ajouter une traduction</button>
  );
}

export default function WordPanel({ item, listId, onClose, onPrev, onNext }) {
  const [status, setStatus] = useStatus();
  const [notes, setNote] = useNotes();
  const key = itemKey(item);
  const src = iconSrc(item);

  useEffect(() => {
    const onKey = e => {
      if (e.target.closest?.("textarea, input")) return;
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onPrev?.();
      else if (e.key === "ArrowRight") onNext?.();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose, onPrev, onNext]);

  const toggle = value => setStatus(key, status[key] === value ? null : value);

  return (
    <aside className={s.panel} aria-label={`Fiche : ${item.fr}`}>
      <div className={s.panelTop}>
        <button type="button" className={s.navBtn} onClick={onPrev} disabled={!onPrev} aria-label="Mot précédent">‹</button>
        <button type="button" className={s.navBtn} onClick={onNext} disabled={!onNext} aria-label="Mot suivant">›</button>
        <span className={s.grow} />
        <button type="button" className={s.navBtn} onClick={onClose} aria-label="Fermer">×</button>
      </div>

      {src && <ThemeIcon className={s.panelPic} src={src} day={dayIconSrc(item)} width={150} height={150} alt="" />}
      <div className={p.actions}>
        <button type="button" className={`${p.btn} ${p.listen}`} onClick={() => { markHeard(item.fr); playWord(sayText(item), audioUrl(item)); }}
                title={audioUrl(item) ? "Enregistrement d'une voix native" : "Voix du navigateur"}>🔊 Écouter</button>
        {item.conj && <Link className={`${p.btn} ${p.conj}`} href={conjHref(item)}>📖 Conjuguer</Link>}
        <Link className={`${p.btn} ${p.dict}`} href={`/dictionnaire?q=${encodeURIComponent(item.base || item.fr)}`}>🔎 Dictionnaire</Link>
      </div>
      <h2 className={s.panelWord}>{item.fr}</h2>
      {item.ipa && <p className={`${s.panelIpa} ${p.ipa}`}><Ipa text={item.ipa} /></p>}

      <div className={`tags ${s.panelTags}`}>
        {item.t && <span className={typeClass(item.t)}>{item.t}</span>}
        {item.g && GENDER[item.g] && <span className={`tag ${item.g[0]}`}>{GENDER[item.g]}</span>}
        {item.from === "dictionnaire" && <span className="tag info">du dictionnaire</span>}
      </div>
      {listId ? <Translation item={item} listId={listId} /> : <p className={s.panelEn}>{item.en}</p>}

      {item.ex ? (
        <div className={s.sentence}>
          <button type="button" className={s.sentenceFr} onClick={() => playWord(item.ex.replace(/[‿⁀]/g, ""))} title="Écouter la phrase">
            <Ipa text={item.ex} slashes={false} /> <span className={s.spk} aria-hidden="true">🔊</span>
          </button>
          {item.exIpa && <p className={`${s.sentenceIpa} ${p.ipa}`}><Ipa text={item.exIpa} /></p>}
          <p className={s.sentenceEn}>{item.exEn}</p>
          {item.src && <p className={s.src}>Vu en classe · {item.src}</p>}
        </div>
      ) : item.t !== "phrase" && (
        <p className={s.noSentence}>Pas encore de phrase pour ce mot.</p>
      )}

      <div className={s.statusRow} role="group" aria-label="Où j'en suis">
        <button type="button" className={s.stBtn} aria-pressed={status[key] === "sais"} onClick={() => toggle("sais")}>✓ Je sais</button>
        <button type="button" className={s.stBtn} aria-pressed={status[key] === "revoir"} onClick={() => toggle("revoir")}>↻ À revoir</button>
      </div>

      <label className={s.noteLabel} htmlFor="note">Ma note</label>
      <textarea id="note" className={s.note} rows={2} maxLength={300} placeholder="Un truc pour m'en souvenir, où je l'ai vu…"
                value={notes[key] || ""} onChange={e => setNote(key, e.target.value)} />

      <div className={s.panelActions}>
        <AddToList item={item} />
      </div>
    </aside>
  );
}
