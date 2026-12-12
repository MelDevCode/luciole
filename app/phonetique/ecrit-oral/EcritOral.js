"use client";
/* Ce qu'on écrit, ce qu'on dit (browser side)
   - A1 / A2: which phrases (the level is kept in the URL: ?niveau=A2)
   - the changes (ne disparaît, e muet…): click one to see only its phrases;
     each explains itself in English
   - every card: written (what disappears faded), careful IPA, everyday
     spelling + IPA, both can be heard; « + Liste » keeps the phrase      */
import { useState } from "react";
import Ipa from "@/components/Ipa";
import AddToList from "@/components/AddToList";
import { speak } from "@/lib/voice";
import { markHeard } from "@/lib/heard";
import { CHANGES, LEVELS, plainWritten, writtenParts } from "@/lib/phonetics/ecritOral";
import s from "./ecritOral.module.css";

function Written({ w }) {
  return (
    <span className={s.written}>
      {writtenParts(w).map((p, i) => p.drop
        ? <span key={i} className={s.drop} title="ne se dit pas à l'oral, tous les jours">{p.t}</span>
        : <span key={i}>{p.t}</span>)}
    </span>
  );
}

function Card({ p, playing, onPlay }) {
  const written = plainWritten(p.w);
  return (
    <article className={s.card}>
      <div className={s.top}>
        <p className={s.w} lang="fr"><Written w={p.w} /></p>
        {/* in a list, the everyday version is the phrase's example: the word panel shows it with its IPA */}
        <AddToList item={{ fr: written, en: p.en, ipa: p.ipa, t: "phrase", ex: p.oral, exIpa: p.ipaOral, exEn: "à l'oral, tous les jours", from: "ecrit-oral" }} />
      </div>
      <p className={s.en} lang="en">{p.en}</p>

      <div className={s.lines}>
        <div className={s.line}>
          <span className={s.label}>Soigné</span>
          <span className={s.say}><Ipa text={p.ipa} className={s.ipa} /></span>
          <button type="button" className={`${s.play} ${playing === "soigne" ? s.on : ""}`} onClick={() => onPlay("soigne", written)}
                  aria-label={`Écouter : ${written}`}>🔊</button>
        </div>
        <div className={`${s.line} ${s.oral}`}>
          <span className={s.label}>Tous les jours</span>
          <span className={s.say}>
            <span className={s.oralText} lang="fr">« {p.oral} »</span>
            <Ipa text={p.ipaOral} className={s.ipa} />
          </span>
          <button type="button" className={`${s.play} ${playing === "oral" ? s.on : ""}`} onClick={() => onPlay("oral", p.oral)}
                  aria-label={`Écouter : ${p.oral}`}>🔊</button>
        </div>
      </div>

      <ul className={s.tags} aria-label="Ce qui change">
        {p.tags.map(t => <li key={t} className={s.tag}>{CHANGES[t].label}</li>)}
      </ul>
    </article>
  );
}

export default function EcritOral({ phrases, initialLevel }) {
  const [level, setLevel] = useState(initialLevel);
  const [change, setChange] = useState(null);         // a change to show alone, or null = all
  const [playing, setPlaying] = useState(null);       // "<index>:soigne" | "<index>:oral"

  function pickLevel(lv) {
    setLevel(lv);
    setChange(null);
    window.history.replaceState(null, "", `?niveau=${lv}`);
  }

  async function play(key, text) {
    setPlaying(key);
    markHeard(text);
    await speak(text);
    setPlaying(k => (k === key ? null : k));
  }

  const list = phrases[level];
  const shown = change ? list.filter(p => p.tags.includes(change)) : list;
  const present = Object.keys(CHANGES).filter(c => list.some(p => p.tags.includes(c)));   // only the changes of this level

  return (
    <div className={s.wrap}>
      <div className={s.levels} role="group" aria-label="Niveau">
        {LEVELS.map(lv => (
          <button key={lv} type="button" className="tog" aria-pressed={level === lv} onClick={() => pickLevel(lv)}>
            {lv} <span className={s.count}>{phrases[lv].length}</span>
          </button>
        ))}
      </div>

      <section className={s.changes} aria-labelledby="h-changes">
        <h2 id="h-changes" className={s.h2}>Ce qui change à l&apos;oral</h2>
        <div className={s.chips} role="group" aria-label="Voir seulement">
          {present.map(c => (
            <button key={c} type="button" className={s.chip} aria-pressed={change === c} onClick={() => setChange(change === c ? null : c)}>
              {CHANGES[c].label}
            </button>
          ))}
        </div>
        <p className={s.explain} lang="en" aria-live="polite">
          {change ? CHANGES[change].en : "Click a change to see only its phrases. Faded letters are written but not said."}
        </p>
      </section>

      <div className={s.grid}>
        {shown.map((p, i) => (
          <Card key={p.w} p={p} playing={playing?.startsWith(`${i}:`) ? playing.slice(String(i).length + 1) : null}
                onPlay={(which, text) => play(`${i}:${which}`, text)} />
        ))}
      </div>
    </div>
  );
}
