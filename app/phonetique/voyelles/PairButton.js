"use client";
/* One word of a minimal pair ("tu ≠ tout"): click to hear it. */
import { useState } from "react";
import { playWord } from "@/lib/audio";
import { VOWEL_AUDIO } from "@/lib/vowels";
import styles from "./voyelles.module.css";

export default function PairButton({ word, ipa }) {
  const [playing, setPlaying] = useState(false);

  async function play() {
    setPlaying(true);
    await playWord(word, VOWEL_AUDIO[word]);
    setPlaying(false);
  }

  return (
    <button type="button" className={`${styles.pword} ${playing ? styles.playing : ""}`} onClick={play}>
      <span>{word}</span>
      <span className={styles.ipa}>[{ipa}]</span>
    </button>
  );
}
