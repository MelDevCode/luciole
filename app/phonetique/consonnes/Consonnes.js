"use client";
/* Les consonnes (interactive part)
   - the map: every French consonant, from the lips (left) to the throat (right);
     your tricky sounds glow, the easy ones are dimmed, a dot = voiced
   - click a sound to hear it; the panel underneath shows its voiced/unvoiced
     partner (same mouth, only the vibration changes) and, for tricky sounds,
     how to make it compared with Spanish and English                        */
import { useRef, useState } from "react";
import { LEVELS, PLACES, MANNERS, MAP, PLAIN_WORDS, trapById, pairOf } from "@/lib/phonetics/consonnes";
import { RULES_AUDIO } from "@/lib/phonetics/audio";
import { playWord } from "@/lib/audio";
import { Highlighted, plainWord } from "@/components/WordChip";
import Meli from "@/components/Meli";
import styles from "./consonnes.module.css";

function Compare({ flag, c }) {
  const cls = c.rel === "=" ? styles.same : c.rel === "≈" ? styles.close : styles.diff;
  return <span className={`${styles.cmp} ${cls}`}><span aria-hidden="true">{flag}</span> <b>{c.rel}</b> {c.text.replace(/^[=≈≠]\s*/, "")}</span>;
}

// clickable examples in one line: "boire /bwaʁ/ · voir /vwaʁ/ · vin /vɛ̃/"
function ExampleLine({ examples }) {
  const [on, setOn] = useState(null);
  async function play(ex) {
    setOn(ex.w);
    await playWord(plainWord(ex.w), RULES_AUDIO[plainWord(ex.w)]);
    setOn(o => (o === ex.w ? null : o));
  }
  return (
    <div className={styles.exLine}>
      {examples.map(ex => (
        <button key={ex.w} type="button" onClick={() => play(ex)}
                className={on === ex.w ? styles.on : undefined}>
          <Highlighted word={ex.w} className={styles.exHl} /> <i aria-hidden="true">/{ex.ipa}/</i><span className="sr">, écouter</span>
        </button>
      ))}
    </div>
  );
}

// a throat with sound waves: the waves move when the vocal cords vibrate
function Throat({ on, voiced }) {
  return (
    <svg className={`${styles.throat} ${on && voiced ? styles.buzz : ""}`} viewBox="0 0 40 40" aria-hidden="true">
      <path d="M14 4 C14 14 12 22 10 36 M26 4 C26 14 28 22 30 36" />
      <circle cx="20" cy="20" r="3" className={styles.cords} />
      {voiced && <><path className={styles.wave} d="M6 16 q-3 4 0 8" /><path className={styles.wave} d="M34 16 q3 4 0 8" /></>}
    </svg>
  );
}

function CartePaires() {
  const [sel, setSel] = useState("b");                 // IPA of the selected sound
  const [playing, setPlaying] = useState(null);        // IPA being played
  const run = useRef(0);

  const cellOf = ipa => MAP.find(c => c[2] === ipa);
  const wordFor = ipa => {
    const pair = pairOf(ipa);
    if (pair) return pair.voiced.ipa === ipa ? pair.words[0] : pair.words[1];
    const c = cellOf(ipa);
    return c?.[5] ? trapById(c[5]).examples[0] : PLAIN_WORDS[ipa];
  };

  async function play(ipa) {
    const id = ++run.current;
    setSel(ipa);
    setPlaying(ipa);
    const ex = wordFor(ipa);
    if (ex) await playWord(plainWord(ex.w), RULES_AUDIO[plainWord(ex.w)]);
    if (run.current === id) setPlaying(null);
  }

  const cell = cellOf(sel);
  const trap = cell?.[5] ? trapById(cell[5]) : null;
  const pair = pairOf(sel);
  const sides = pair
    ? [[pair.voiced, pair.words[0], true], [pair.unvoiced, pair.words[1], false]]
    : [[{ l: cell[3], ipa: sel }, wordFor(sel), cell[4]]];

  return (
    <>
      {/* on a phone the map keeps a readable size and scrolls sideways */}
      <div className={styles.mapScroll}>
        <div className={`${styles.map} ${styles.mapWide}`} role="table" aria-label="Consonnes par lieu et manière d'articulation">
          <div role="row" className={styles.rowGroup}>
            <div role="cell" />
            {PLACES.map(p => <div key={p.id} role="columnheader" className={styles.mapHead}>{p.label}<small>{p.sub}</small></div>)}
          </div>
          {MANNERS.map(m => (
            <div key={m.id} role="row" className={styles.rowGroup}>
            <div role="rowheader" className={styles.mapRow}>{m.label}<small>{m.sub}</small></div>
            {PLACES.map(pl => (
              <div key={m.id + pl.id} role="cell" className={styles.mapCell}>
                {MAP.filter(c => c[0] === m.id && c[1] === pl.id).map(c => (
                  <button key={c[2]} type="button" onClick={() => play(c[2])}
                          aria-label={`${c[2]} (${c[3]})${c[4] ? ", sonore" : ", sourde"}`}
                          className={`${styles.cons} ${c[5] ? styles.tricky : styles.easy} ${c[2] === sel ? styles.on : ""}`}>
                    {c[2]}{c[4] && <span className={styles.dot} aria-hidden="true" />}
                  </button>
                ))}
              </div>
            ))}
            </div>
          ))}
        </div>
      </div>
      <p className={styles.legend}><span className={styles.dot} /> sonore (vibre) · les sons <b>lumineux</b> sont tes pièges · clique sur un son pour l&apos;entendre</p>

      <section className={styles.detail} aria-live="polite">
        <div className={`${styles.pair} ${sides.length === 1 ? styles.single : ""}`}>
          {sides.map(([s, ex, voiced]) => (
            <button key={s.ipa} type="button" onClick={() => play(s.ipa)}
                    className={`${styles.side} ${voiced ? styles.voiced : styles.unvoiced} ${playing === s.ipa ? styles.on : ""} ${sel === s.ipa ? styles.picked : ""}`}>
              <Throat on={playing === s.ipa} voiced={voiced} />
              <span className={styles.pl}>{s.l.split(" ")[0]}<small>[{s.ipa}]</small></span>
              {ex && <span className={styles.pw}><Highlighted word={ex.w} /> <i>/{ex.ipa}/</i></span>}
              <span className={styles.vib}>{voiced ? "vibre" : "ne vibre pas"}</span>
            </button>
          ))}
        </div>
        <div className={styles.detailText}>
          {trap ? (
            <>
              <div className={styles.cardTop} style={{ "--lv": LEVELS[trap.level].color }}>
                <h2 className={styles.cardTitle}>{trap.title} <small>{trap.letters}</small></h2>
                <span className={styles.level}>{LEVELS[trap.level].label}</span>
              </div>
              <p className={styles.how}>{trap.how}</p>
              <div className={styles.cmps}><Compare flag="🇪🇸" c={trap.es} /><Compare flag="🇬🇧" c={trap.en} /></div>
              <div style={{ "--lv": LEVELS[trap.level].color }}><ExampleLine examples={trap.examples} /></div>
            </>
          ) : (
            <p className={styles.how}><b>[{sel}]</b> se prononce comme en espagnol et en anglais. Rien de spécial !
              {pair && <> Écoute la différence avec son partenaire : même bouche, seule la vibration change.</>}</p>
          )}
        </div>
      </section>
    </>
  );
}

export default function Consonnes() {
  return (
    <>
      <div className="page-head">
        <div>
          <h1 className="page-title c-phon">Les consonnes</h1>
          <p className={styles.lede}>Seulement les sons différents de l&apos;espagnol et de l&apos;anglais.</p>
        </div>
        <Meli pose="consonnes" priority />
      </div>
      <CartePaires />
    </>
  );
}
