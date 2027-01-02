"use client";
/* Les nombres (browser side), engine in lib/nombres.js:
   - search any number in digits → words, IPA, sound
   - the pieces of the number (soixante · et · onze = 60 + 11)
   - Seul / + livres / + ans: how the end changes before a noun (liaison);
     hidden when it does not change (douze, mille…)
   - tips for the traps the number uses
   - the grid from 0 to 100: click to hear, or count out loud
   Shown as the "Les nombres" theme of Vocabulaire; the number is kept in the
   URL (/vocabulaire?c=nombres&n=71).                                      */
import { useMemo, useRef, useState } from "react";
import Ipa from "@/components/Ipa";
import { playWord } from "@/lib/audio";
import { speak } from "@/lib/voice";
import { frenchNumber, parseNumber, breakdown, formatNumber, endingChanges, MAX } from "@/lib/nombres";
import s from "./nombres.module.css";

const UP_TO_100 = Array.from({ length: 101 }, (_, i) => i);
const CONTEXTS = [["seul", "Seul"], ["consonne", "+ livres"], ["voyelle", "+ ans"]];

const say = r => playWord(r.say);
const pause = ms => new Promise(ok => setTimeout(ok, ms));

function setUrl(n) {
  const p = new URLSearchParams(window.location.search);
  p.set("n", n);
  window.history.replaceState(null, "", `?${p}`);
}

/* Counting out loud: one shared helper, stops when another count starts */
function useCounter() {
  const run = useRef(0);
  const [counting, setCounting] = useState(false);
  async function count(from, to, onStep, gap = 350) {
    const me = ++run.current;
    setCounting(true);
    for (let i = from; i <= to; i++) {
      onStep(i);
      await speak(frenchNumber(i).say);
      if (run.current !== me) return;
      await pause(gap);
    }
    setCounting(false);
  }
  const stop = () => { run.current++; setCounting(false); };
  return { counting, count, stop };
}

function Search({ onFind, placeholder = "Un nombre : 71, 1 984, 2 000 000…" }) {
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  function submit(e) {
    e.preventDefault();
    const n = parseNumber(text);
    if (n === null) { setError(`Un nombre entier entre 0 et ${formatNumber(MAX)}.`); return; }
    setError("");
    onFind(n);
  }
  return (
    <form className={s.search} onSubmit={submit}>
      <input value={text} onChange={e => { setText(e.target.value); setError(""); }} inputMode="numeric"
             placeholder={placeholder} aria-label="Écrire un nombre en chiffres" maxLength={17} />
      <button type="submit">Lire</button>
      {error && <p className={s.error} role="alert">{error}</p>}
    </form>
  );
}

function ContextSwitch({ value, onChange, one }) {
  return (
    <div className={s.contexts} role="group" aria-label="Avec un nom ?">
      {CONTEXTS.map(([id, label]) => (
        <button key={id} type="button" className="tog" aria-pressed={value === id} onClick={() => onChange(id)}>{one ? label.replace(/s$/, "") : label}</button>
      ))}
    </div>
  );
}

/* From 6 digits on, the words go below the number: beside it they had no room left */
const isLong = n => n > 99_999;

const decade = n => (n >= 100 ? 10 : Math.floor(n / 10));
// one colour per ten; data-decade lets the CSS soften some of them by day
const tint = n => ({ "data-decade": decade(n), style: { "--hue": (decade(n) * 33) % 360 } });

export default function Nombres({ start = 21 }) {
  const [n, setNum] = useState(start);
  const setN = k => { setNum(k); setUrl(k); };
  const [context, setContext] = useState("seul");
  const changes = endingChanges(n);
  const r = useMemo(() => frenchNumber(n, { context: changes ? context : "seul" }), [n, context, changes]);
  const { counting, count, stop } = useCounter();
  const sum = breakdown(n);

  return (
    <div className={s.dida}>
      <Search onFind={setN} />

      <article className={s.didaCard} {...tint(n)}>
        <div className={`${s.didaTop} ${isLong(n) ? s.didaLong : ""}`} style={{ "--chars": formatNumber(n).length }}>
          <span className={s.didaNum}>{formatNumber(n)}</span>
          <div className={s.grow}>
            <p className={s.didaWords}>{r.say}</p>
            <p className={s.didaIpa}><Ipa text={r.ipa} /></p>
          </div>
          <button type="button" className={`listen ${s.listen}`} aria-label="Écouter" title="Écouter" onClick={() => say(r)}><span aria-hidden="true">🔊</span></button>
        </div>

        {/* one piece only (douze, trente): no box, it would just repeat the word above.
            dix-sept to dix-neuf keep their sum (10 + 7) */}
        {(r.parts.length > 1 || sum) && (
          <div className={s.pieces} aria-label="Les morceaux">
            {r.parts.length > 1 && r.parts.map((p, i) => (
              <span key={i} className={`${s.piece} ${p.role === "et" ? s.pieceEt : ""}`}>
                <b>{p.w}</b><small>/{p.ipa}/</small>
              </span>
            ))}
            {sum && <span className={s.sum}>= {sum}</span>}
          </div>
        )}

        {changes && <ContextSwitch value={context} onChange={setContext} one={n === 1} />}

        {r.notes.length > 0 && (
          <ul className={s.tips}>
            {r.notes.map(t => <li key={t}>💡 {t}</li>)}
          </ul>
        )}
      </article>

      <div className={s.gridHead}>
        <h2 className={s.h2}>De 0 à 100</h2>
        {counting
          ? <button type="button" className={s.smallBtn} onClick={stop}>■ Arrêter</button>
          : <button type="button" className={s.smallBtn} onClick={() => count(n >= 100 ? 0 : n, 100, setN)}>▶ Compter à partir de {n >= 100 ? 0 : n}</button>}
      </div>
      <div className={s.grid}>
        {UP_TO_100.map(i => (
          <button key={i} type="button" className={`${s.tile} ${i === n ? s.tileOn : ""}`}
                  {...tint(i)} title={frenchNumber(i).words}
                  onClick={() => { setN(i); say(frenchNumber(i)); }}>
            {i}
          </button>
        ))}
      </div>
    </div>
  );
}
