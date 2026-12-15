"use client";
/* The live part of a lesson: examples you can hear, then a recall (spaced repetition).
   Recall = the English, and the French with the lesson's form hidden: say it, then
   reveal. Retrieving beats re-reading (the testing effect).                        */
import { useState } from "react";
import { speak } from "@/lib/voice";
import { recordRecall, STEPS } from "./rappels";
import s from "./lecons.module.css";

/* "Je {ne} parle {pas}." → pieces, the {…} ones glow (or hide in the recall) */
function Pieces({ fr, hide }) {
  return fr.split(/(\{[^}]*\})/).filter(Boolean).map((p, k) =>
    p.startsWith("{")
      ? (hide ? <span key={k} className={s.blank}><span className="sr">(mot caché)</span><span aria-hidden="true">{"\u2003".repeat(Math.max(2, Math.ceil(p.length / 2)))}</span></span>
              : <mark key={k} className={s.target}>{p.slice(1, -1)}</mark>)
      : <span key={k}>{p}</span>);
}

export default function Rappel({ lesson, recall }) {
  const [shown, setShown] = useState({});
  const [result, setResult] = useState(null);
  const allShown = recall.every((_, k) => shown[k]);

  function done(ok) {
    const r = recordRecall(lesson.id, ok);
    setResult({ ok, days: STEPS[r.step] });
  }

  return (
    <>
      <section className={`${s.card} ${s.recall}`} aria-labelledby="rappel">
        <h2 id="rappel" className={s.h2}>Rappel</h2>
        <p className={s.recallHow}><b>New sentences, same rule.</b> Read the English, say the French out loud, then check. Applying the rule to sentences you haven&apos;t seen is what makes it stick.</p>
        <ol className={s.examples}>
          {recall.map((e, k) => (
            <li key={k} className={s.ex}>
              <div className={s.recallRow}>
                <p className={s.exEn}>{e.en}</p>
                <p className={s.exFr} lang="fr"><Pieces fr={e.fr} hide={!shown[k]} /></p>
              </div>
              {!shown[k]
                ? <button type="button" className={s.reveal} onClick={() => { setShown(x => ({ ...x, [k]: true })); }}>Vérifier</button>
                : <button type="button" className={s.listen} onClick={() => speak(e.plain.replace(/ ?↗$/, ""))} aria-label={`Écouter : ${e.plain}`}>🔊</button>}
            </li>
          ))}
        </ol>
        {allShown && !result && (
          <div className={s.verdict}>
            <p>Did you remember them?</p>
            <button type="button" className={s.btn} onClick={() => done(true)}>✓ Je m&apos;en souvenais</button>
            <button type="button" className={s.ghost} onClick={() => done(false)}>↻ À revoir</button>
          </div>
        )}
        {result && (
          <p className={s.scheduled} role="status">
            {result.ok ? "Bien !" : "Pas de souci."} Méli te la rappellera dans <b>{result.days} jour{result.days > 1 ? "s" : ""}</b>
            {result.ok ? " : chaque bon rappel espace un peu plus le suivant." : " : on recommence le cycle."}
          </p>
        )}
      </section>
    </>
  );
}
