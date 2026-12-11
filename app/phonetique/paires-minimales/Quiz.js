"use client";
/* Paires minimales: listen, then pick the word you heard.
   - choose which contrasts to practise (chips)
   - after each answer, both words can be replayed to compare
   - mistakes are remembered: "Réviser mes erreurs" practises only those
   - scores per contrast and the mistakes are saved in this browser
     (localStorage "luciole.paires"), so they're still there next time       */
import { useMemo, useRef, useState } from "react";
import { useStored } from "@/lib/useStored";
import { CONTRASTS, contrastById } from "@/lib/phonetics/paires";
import { RULES_AUDIO } from "@/lib/phonetics/audio";
import { playWord } from "@/lib/audio";
import Ipa from "@/components/Ipa";
import styles from "./paires.module.css";

const key = (cid, si) => `${cid}:${si}`;
// random helpers live outside the component: React's purity rule keeps Math.random out of components
const randomIndex = n => Math.floor(Math.random() * n);
function pickFrom(pool, avoidKey) {
  let pick;
  do { pick = pool[randomIndex(pool.length)]; }
  while (pool.length > 1 && key(pick.cid, pick.si) === avoidKey);
  return pick;
}

export default function Quiz() {
  const [chosen, setChosen] = useState(() => CONTRASTS.map(c => c.id));   // contrasts selected
  const [q, setQ] = useState(null);           // { cid, si, answer }
  const [picked, setPicked] = useState(null); // index clicked
  const [score, setScore] = useState({ ok: 0, total: 0 });   // this session
  // saved: { by: { cid: { ok, total } }, missed: ["cid:si", …] }
  const [savedRaw, setSavedRaw] = useStored("luciole.paires", "{}");
  const saved = useMemo(() => { try { return JSON.parse(savedRaw); } catch { return {}; } }, [savedRaw]);
  const byContrast = saved.by ?? {};
  const missed = useMemo(() => saved.missed ?? [], [saved]);
  const save = next => setSavedRaw(JSON.stringify({ by: byContrast, missed, ...next }));
  const [confirmReset, setConfirmReset] = useState(false);
  const [review, setReview] = useState(false);
  const [playing, setPlaying] = useState(null);
  const last = useRef(null);

  async function play(word, tag) {
    setPlaying(tag);
    await playWord(word, RULES_AUDIO[word]);
    setPlaying(p => (p === tag ? null : p));
  }

  function next(useReview = review, selection = chosen, misses = missed) {
    let pool;
    if (useReview) pool = misses.map(k => { const [cid, si] = k.split(":"); return { cid, si: +si }; });
    else pool = selection.flatMap(cid => contrastById(cid).sets.map((_, si) => ({ cid, si })));
    if (!pool.length) { setQ(null); return; }
    const pick = pickFrom(pool, last.current);
    last.current = key(pick.cid, pick.si);
    const set = contrastById(pick.cid).sets[pick.si];
    const answer = randomIndex(set.length);
    setQ({ ...pick, answer });
    setPicked(null);
    play(set[answer][0], "q");
  }

  function answer(i) {
    if (picked !== null) return;
    setPicked(i);
    const ok = i === q.answer;
    const k = key(q.cid, q.si);
    setScore(s => ({ ok: s.ok + ok, total: s.total + 1 }));
    const b = byContrast[q.cid];
    save({
      by: { ...byContrast, [q.cid]: { ok: (b?.ok ?? 0) + ok, total: (b?.total ?? 0) + 1 } },
      missed: ok ? (review ? missed.filter(x => x !== k) : missed) : (missed.includes(k) ? missed : [...missed, k]),
    });
  }

  function toggleContrast(id) {
    const sel = chosen.includes(id) ? chosen.filter(x => x !== id) : [...chosen, id];
    if (!sel.length) return;                     // keep at least one
    setChosen(sel);
    if (q && !review && !sel.includes(q.cid)) next(false, sel);
  }

  function startReview(on) {
    setReview(on);
    next(on);
  }

  const set = q && contrastById(q.cid).sets[q.si];
  const done = picked !== null;

  return (
    <div className={styles.wrap}>
      <div className={styles.chips} role="group" aria-label="Sons à travailler">
        {CONTRASTS.map(c => {
          const st = byContrast[c.id];
          return (
            <button key={c.id} type="button" aria-pressed={chosen.includes(c.id)} onClick={() => toggleContrast(c.id)}
                    className={styles.chip} title={c.hint} disabled={review}>
              <span className={styles.chipIpa}>{c.label}</span>
              {st && <small title={`Réussi ${st.ok} fois sur ${st.total}`}>{Math.round((st.ok / st.total) * 100)} %</small>}
            </button>
          );
        })}
      </div>

      <section className={styles.card} aria-live="polite">
        {!q && !review && (
          <div className={styles.start}>
            <p>Écoute un mot, puis choisis celui que tu as entendu.</p>
            <button type="button" className={styles.big} onClick={() => next()}>▶ Commencer</button>
          </div>
        )}
        {!q && review && (
          <div className={styles.start}>
            <p>✨ Bravo, plus d&apos;erreurs à réviser !</p>
            <button type="button" className={styles.big} onClick={() => startReview(false)}>Continuer l&apos;entraînement</button>
          </div>
        )}

        {q && (
          <>
            <div className={styles.qTop}>
              <span className={styles.qLabel}>{contrastById(q.cid).label}{review && <em> · révision</em>}</span>
              <span className={styles.score}>{score.ok} / {score.total}</span>
            </div>
            <button type="button" className={`${styles.listen} ${playing === "q" ? styles.on : ""}`}
                    onClick={() => play(set[q.answer][0], "q")} aria-label="Réécouter le mot">🔊</button>
            <p className={styles.ask}>{done ? (picked === q.answer ? "✨ Bravo !" : "Presque… compare les deux :") : "Quel mot as-tu entendu ?"}</p>

            <div className={`${styles.opts} ${set.length === 3 ? styles.three : ""}`}>
              {set.map(([w, ipa, en], i) => {
                const state = !done ? "" : i === q.answer ? styles.right : i === picked ? styles.wrong : styles.dim;
                return (
                  <button key={w} type="button" className={`${styles.opt} ${state}`}
                          onClick={() => (done ? play(w, "o" + i) : answer(i))}>
                    <span className={styles.ow}>{w}</span>
                    <Ipa text={ipa} className={styles.oipa} />
                    {/* inline style: paires.module.css also holds the unfinished day theme */}
                    {en && <span lang="en" style={{ fontSize: "var(--fs-xs)", color: "var(--soft)", fontStyle: "italic" }}>{en}</span>}
                    {done && <span className={styles.replay} aria-hidden="true">{playing === "o" + i ? "♪" : "🔊"}</span>}
                  </button>
                );
              })}
            </div>

            <div className={styles.foot}>
              <span className={styles.hint}>{contrastById(q.cid).hint}</span>
              {done && <button type="button" className={styles.big} onClick={() => next()}>Suivant →</button>}
            </div>
          </>
        )}
      </section>

      <div className={styles.reviewRow}>
        {!review
          ? <button type="button" className={styles.ghost} disabled={!missed.length} onClick={() => startReview(true)}>
              ↺ Réviser mes erreurs{missed.length ? ` (${missed.length})` : ""}
            </button>
          : <button type="button" className={styles.ghost} onClick={() => startReview(false)}>← Retour à tous les sons</button>}
        {!review && Object.keys(byContrast).length > 0 && (confirmReset
          ? <span className={styles.resetAsk}>Effacer tous les scores ?
              <button type="button" className={styles.resetBtn} onClick={() => { setSavedRaw("{}"); setScore({ ok: 0, total: 0 }); setConfirmReset(false); }}>Oui, effacer</button>
              <button type="button" className={styles.resetBtn} onClick={() => setConfirmReset(false)}>Non</button>
            </span>
          : <button type="button" className={styles.resetBtn} onClick={() => setConfirmReset(true)}>Effacer mes scores</button>)}
      </div>
    </div>
  );
}
