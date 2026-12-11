"use client";
/* A clickable example: the word (with *highlighted* letters), its IPA and
   meaning. Click → plays the recording if there is one, else the voice.
   Usage: <WordChip ex={{ w: "m*ai*son", ipa: "mɛ.zɔ̃", en: "house" }} audio={RULES_AUDIO} />  */
import { useState } from "react";
import { playWord } from "@/lib/audio";
import Ipa from "./Ipa";
import HeardMark from "./HeardMark";
import { markHeard } from "@/lib/heard";
import styles from "./WordChip.module.css";

export const plainWord = w => w.replace(/\*/g, "");

// "m*ai*son" → m<b>ai</b>son
export function Highlighted({ word, className }) {
  return word.split(/(\*[^*]+\*)/).filter(Boolean).map((part, i) =>
    part.startsWith("*") ? <b key={i} className={className ?? styles.hl}>{part.slice(1, -1)}</b> : part
  );
}

export default function WordChip({ ex, audio = {}, compact = false }) {
  const [playing, setPlaying] = useState(false);
  const word = plainWord(ex.w);

  async function play() {
    setPlaying(true);
    markHeard(word);
    // "grand · grande" → read both, with a pause
    await playWord(word.replace(/ [·|] /g, ", "), audio[word]);   // "et | un" → a pause, no liaison
    setPlaying(false);
  }

  return (
    <button type="button" onClick={play}
            className={`${styles.chip} ${compact ? styles.compact : ""} ${playing ? styles.playing : ""}`}>
      <span className={styles.w}><Highlighted word={ex.w} /><HeardMark word={word} /></span>
      <Ipa text={ex.ipa} className={styles.ipa} decorative />
      {!compact && ex.en && <><span className="sr">, </span><span className={styles.en} lang="en">{ex.en}</span></>}
      <span className="sr">, écouter</span>
    </button>
  );
}
