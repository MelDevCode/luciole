"use client";
/* A grammar lesson in the Les mots layout (same components as Vocabulaire):
   the verb's forms on one band (ConjStrip) · rule → examples (WordRow) · À toi · what you
   hear · the trap · Trouve l'erreur · the recall · previous / next lesson.
   Each example has its ＋ button (add to a list); a click on it opens the word panel
   (Je sais / À revoir, note, + Liste). */
import Link from "next/link";
import { useState } from "react";
import { WordRow } from "@/app/vocabulaire/WordCard";
import WordPanel from "@/app/vocabulaire/WordPanel";
import AddToList from "@/components/AddToList";
import { useStatus } from "@/lib/vocab/useVocab";
import { useStored } from "@/lib/useStored";
import Rappel from "./Lecon";
import MiniEtre from "./MiniEtre";
import MiniVerbe from "./MiniVerbe";
import { A_TOI } from "./atoi";
import ConjStrip from "./ConjStrip";
import TrouveErreur from "./TrouveErreur";
import v from "@/app/vocabulaire/vocabulaire.module.css";
import s from "./lecons.module.css";

// only L'Atelier has a door; the Circuit comes back as a switch inside the agreement lessons
const PLAY = { atelier: "L'Atelier" };

export default function LeconView({ lesson, room, rules, tables, recall, erreurs, nav }) {
  const [openKey, setOpenKey] = useState(null);

  const [status] = useStatus();
  const [hover] = useStored("luciole.vocab.hover", "on");
  const [ipa] = useStored("luciole.vocab.ipa", "survol");
  const words = rules.flatMap(r => r.ex);
  const i = words.findIndex(w => w.key === openKey);
  const open = i >= 0 ? words[i] : null;
  const props = { onOpen: w => setOpenKey(w.key), hoverSound: hover === "on", ipaAlways: ipa === "toujours" };
  const siblings = nav.filter(x => x.room === room.id);
  const ruleBlock = (r, n) => (
    <div key={n} className={v.section}>
      <h3 className={s.rule} style={{ "--room": room.color }}>
        <span className={s.pattern} lang="fr">{r.fr}</span>
        <span className={s.ruleEn}>{r.en}</span>
      </h3>
      {r.ex.length > 0 && (
        <ul className={`${v.rows} ${v.phrases}`}>
          {r.ex.map(w => <WordRow key={w.key} item={w} status={status[w.fr]} {...props} action={<AddToList item={w} compact />} />)}
        </ul>
      )}
    </div>
  );
  const k = siblings.findIndex(x => x.id === lesson.id);

  return (
    <div className={s.page}>

      <section aria-labelledby="lecon-titre">
        <Link className={s.backLink} href="/grammaire/lecons">← Toutes les leçons</Link>
        <header className={s.head} style={{ "--room": room.color }}>
          <p className={s.kicker}>Unité {lesson.unit} · {room.title}</p>
          <h1 id="lecon-titre" className={s.title}>{lesson.title}</h1>
          <p className={`${s.gist} ${s.gistWide}`}>{lesson.gist}</p>
        </header>

        {/* the verb's six forms on one band (several verbs: a selector); the full table is one click away */}
        {tables.length > 0 && (
          <ConjStrip tables={tables.map(t => ({ verb: t.verb, dict: t.dict, tense: t.title.split(" · ")[1] || "présent", forms: t.forms }))} />
        )}
        {!tables.length && lesson.table && (
          <div className={s.tableWrap}>
            <table className={s.table}>
              <thead><tr>{lesson.table.head.map((h, n) => <th key={n} scope="col">{h || <span className="sr">sujet</span>}</th>)}</tr></thead>
              <tbody>{lesson.table.rows.map((r, n) => <tr key={n}>{r.map((c, j) => j === 0 ? <th key={j} scope="row">{c}</th> : <td key={j} lang="fr">{c}</td>)}</tr>)}</tbody>
            </table>
          </div>
        )}
        <h2 className={s.h2Plain}>Les règles</h2>
        {rules.map(ruleBlock)}

        {lesson.id === "etre" ? <MiniEtre /> : A_TOI[lesson.id] && <MiniVerbe key={lesson.id} id={lesson.id} />}

        {(lesson.sound || lesson.trap) && (
          <div className={s.notes}>
            {lesson.sound && <section className={`${s.note} ${s.noteSound}`} aria-label="Ce qu'on entend"><p className={s.noteKicker}>🔊 Ce qu&apos;on entend</p><p>{lesson.sound}</p></section>}
            {lesson.trap && <section className={`${s.note} ${s.noteTrap}`} aria-label="Piège"><p className={s.noteKicker}>⚠ Piège</p><p>{lesson.trap}</p></section>}
          </div>
        )}

        {erreurs?.length > 0 && <TrouveErreur key={`erreur:${lesson.id}`} id={lesson.id} items={erreurs} />}

        <Rappel key={`rappel:${lesson.id}`} lesson={{ id: lesson.id, title: lesson.title }} recall={recall} />

        <footer className={s.foot}>
          {PLAY[lesson.seeIn] && <Link className={s.play} href={`/grammaire/${lesson.seeIn}`}>Manipuler dans {PLAY[lesson.seeIn]} →</Link>}
          <div className={s.pager}>
            {k > 0 && <Link href={`/grammaire/lecons/${siblings[k - 1].id}`}>← {siblings[k - 1].title}</Link>}
            {k < siblings.length - 1 && <Link href={`/grammaire/lecons/${siblings[k + 1].id}`}>{siblings[k + 1].title} →</Link>}
          </div>
        </footer>
      </section>

      {open && (
        <WordPanel key={open.key} item={open} onClose={() => setOpenKey(null)}
                   onPrev={i > 0 ? () => setOpenKey(words[i - 1].key) : null}
                   onNext={i < words.length - 1 ? () => setOpenKey(words[i + 1].key) : null} />
      )}
    </div>
  );
}
