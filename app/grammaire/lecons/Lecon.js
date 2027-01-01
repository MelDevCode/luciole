"use client";
/* The Rappel at the end of a lesson (spaced repetition).
   Recall = the English, and the French with the lesson's form missing: write it, then
   verify. Retrieving beats re-reading (the testing effect).
   The written answer is checked in reponse.js; you still decide « Je m'en souvenais /
   À revoir » yourself, because some sentences have more than one right answer.       */
import { useRef, useState } from "react";
import { speak } from "@/lib/voice";
import { recordRecall, STEPS } from "./rappels";
import { blanksOf, check } from "./reponse";
import s from "./lecons.module.css";

const FEEDBACK = {
  juste: "✓ Juste !",
  presque: "≈ Presque : regarde bien les accents et les traits d'union.",
  faux: "✗ Pas tout à fait.",
};

/* "Je {ne} parle {pas}." → pieces; each {…} is a glowing word, or whatever blank(i) draws */
function Pieces({ fr, blank }) {
  const parts = fr.split(/(\{[^}]*\})/).filter(Boolean);
  return parts.map((p, k) => {
    if (!p.startsWith("{")) return <span key={k}>{p}</span>;
    if (blank) return blank(parts.slice(0, k).filter(x => x.startsWith("{")).length);
    return <mark key={k} className={s.target}>{p.slice(1, -1)}</mark>;
  });
}

/* one sentence: write the missing words → Vérifier (or give up: Voir la réponse) */
function Phrase({ e, n, onChecked }) {
  const wanted = blanksOf(e.fr);
  const [typed, setTyped] = useState(() => wanted.map(() => ""));
  const [verdict, setVerdict] = useState(null);      // null | juste | presque | faux | vu
  const inputs = useRef([]);

  function settle(v) { setVerdict(v); onChecked(v); }
  function verify(ev) {
    ev.preventDefault();
    const empty = typed.findIndex(t => !t.trim());
    if (empty >= 0) { inputs.current[empty]?.focus(); return; }   // finish writing first
    settle(check(typed, wanted));
  }

  const blank = i => (
    <input key={`b${i}`} ref={el => { inputs.current[i] = el; }} className={s.blank} type="text" lang="fr"
           style={{ width: `${Math.max(4, wanted[i].length + 2)}ch` }} maxLength={60}
           value={typed[i]} onChange={ev => setTyped(t => t.map((x, j) => (j === i ? ev.target.value : x)))}
           aria-label={`Phrase ${n}, mot manquant${wanted.length > 1 ? ` ${i + 1} sur ${wanted.length}` : ""}`}
           autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} />
  );

  return (
    <li className={s.ex}>
      <form className={s.recallForm} onSubmit={verify}>
        <div className={s.recallRow}>
          <p className={s.exEn}>{e.en}</p>
          <p className={s.exFr} lang="fr"><Pieces fr={e.fr} blank={verdict ? null : blank} /></p>
          <div role="status">
            {FEEDBACK[verdict] && (
              <p className={s.feedback}>
                {FEEDBACK[verdict]}
                {verdict !== "juste" && <> Tu as écrit : <del lang="fr">{typed.join(" … ")}</del></>}
              </p>
            )}
          </div>
        </div>
        {!verdict ? (
          <div className={s.recallBtns}>
            <button type="submit" className={s.reveal}>Vérifier</button>
            <button type="button" className={s.ghost} onClick={() => settle("vu")}>Voir la réponse</button>
          </div>
        ) : (
          <button type="button" className={s.listen} autoFocus onClick={() => speak(e.plain)} aria-label={`Écouter : ${e.plain}`}>🔊</button>
        )}
      </form>
    </li>
  );
}

export default function Rappel({ lesson, recall }) {
  const [verdicts, setVerdicts] = useState({});
  const [result, setResult] = useState(null);
  const allChecked = recall.every((_, k) => verdicts[k]);
  const right = Object.values(verdicts).filter(v => v === "juste").length;

  function done(ok) {
    const r = recordRecall(lesson.id, ok);
    setResult({ ok, days: STEPS[r.step] });
  }

  return (
    <section className={`${s.card} ${s.recall}`} aria-labelledby="rappel">
      <h2 id="rappel" className={s.h2}>Rappel</h2>
      <p className={s.recallHow}><b>New sentences, same rule.</b> Read the English, write the missing French, then check. Applying the rule to sentences you haven&apos;t seen is what makes it stick.</p>
      <ol className={s.examples}>
        {recall.map((e, k) => <Phrase key={k} e={e} n={k + 1} onChecked={v => setVerdicts(x => ({ ...x, [k]: v }))} />)}
      </ol>
      {allChecked && !result && (
        <div className={s.verdict}>
          <p>{right} sur {recall.length} · Did you remember them?</p>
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
  );
}
