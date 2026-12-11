"use client";
/* L'alphabet (interactive part):
   - type anything (a name, an e-mail) and 🔊 Épeler reads it letter by letter;
     each letter / accent / symbol lights up on the grid as it's said
   - click any tile to hear it
   - letters with "!" are tricky for English and Spanish speakers: clicking one
     shows why, under the grid                                                 */
import { useRef, useState } from "react";
import { LETTERS, MARKS, SYMBOLS, spell } from "@/lib/phonetics/alphabet";
import { speak, stopSpeech } from "@/lib/voice";
import Ipa from "@/components/Ipa";
import Meli from "@/components/Meli";
import styles from "./alphabet.module.css";

// The accessible name is the visible letter + its name (said for screen readers),
// so voice control users can say what they see ("click C").
function Tile({ id, big, ipa, warn, lit, onClick, label, compact = false }) {
  return (
    <button type="button" onClick={onClick} data-id={id}
            className={`${styles.tile} ${compact ? styles.compact : ""} ${lit ? styles.on : ""}`}>
      <span className={styles.letter}>{big}</span>
      <Ipa text={ipa} className={styles.ipa} decorative />
      {label && <span className="sr">{`, ${label}`}</span>}
      {warn && <><span className={styles.warn} aria-hidden="true">!</span><span className="sr">, attention</span></>}
    </button>
  );
}

export default function Alphabet() {
  const [text, setText] = useState("Chávez");
  const [lit, setLit] = useState([]);           // tile ids lit right now
  const [tip, setTip] = useState(null);         // last tricky letter clicked
  const [spelling, setSpelling] = useState(false);
  const run = useRef(0);                         // increases on every new action, to stop older ones

  async function sayOne(ids, words, tipLetter = null) {
    const id = ++run.current;
    setSpelling(false);
    setTip(tipLetter);
    setLit(ids);
    await speak(words, { rate: 0.85 });
    if (run.current === id) setLit([]);
  }

  async function spellAll() {
    if (spelling) {                              // second click = stop
      run.current++;
      stopSpeech();
      setSpelling(false);
      setLit([]);
      return;
    }
    const id = ++run.current;
    setSpelling(true);
    setTip(null);
    for (const step of spell(text)) {
      setLit(step.tiles);
      await speak(step.say, { rate: 0.85 });
      if (run.current !== id) return;
    }
    setLit([]);
    setSpelling(false);
  }

  const steps = spell(text);

  return (
    <>
      {/* same header as Phonétique: text on the left, Méli in her own column on the right */}
      <div className="page-head">
        <div className={styles.headText}>
          <h1 className="page-title c-phon">L&apos;alphabet</h1>
          <form className={styles.spellIn} onSubmit={e => { e.preventDefault(); spellAll(); }}>
            <label htmlFor="epeler">Épeler :</label>
            <input id="epeler" value={text} onChange={e => setText(e.target.value)}
                   placeholder="ton nom, ton e-mail…" maxLength={60} spellCheck={false} autoComplete="off" />
            <button type="submit" disabled={!steps.length}>{spelling ? "⏹ Stop" : "🔊 Épeler"}</button>
          </form>
        </div>
        <Meli pose="alphabet" priority />
      </div>

      <div className={styles.grid}>
        {LETTERS.map(x => (
          <Tile key={x.l} id={x.l} big={x.l} ipa={x.ipa} warn={!!x.tip}
                lit={lit.includes(x.l)} label={x.name}
                onClick={() => sayOne([x.l], x.name, x.tip ? x : null)} />
        ))}
      </div>

      {/* the warning of the last tricky letter clicked; the line keeps its height when empty, so nothing jumps */}
      <p className={styles.tip} aria-live="polite">
        {tip && <><b>{tip.l} :</b> {tip.tip}</>}
      </p>

      <h2 className={styles.refTitle}>Accents et symboles</h2>
      <div className={styles.refGrid}>
        {MARKS.map(m => (
          <Tile key={m.id} id={m.id} big={m.example} ipa={m.ipa} compact lit={lit.includes(m.id)}
                label={m.name} onClick={() => sayOne([m.id], m.name)} />
        ))}
        {SYMBOLS.map(s => (
          <Tile key={s.id} id={s.id} big={s.shown} ipa={s.ipa} compact lit={lit.includes(s.id)}
                label={s.name} onClick={() => sayOne([s.id], s.name)} />
        ))}
      </div>

    </>
  );
}
