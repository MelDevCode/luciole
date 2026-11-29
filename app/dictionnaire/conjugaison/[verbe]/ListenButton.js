"use client";
/* Hear the infinitive: native recording if there is one, otherwise the voice */
import { playWord } from "@/lib/audio";

export default function ListenButton({ word, audio }) {
  return (
    <button className="listen" type="button" onClick={() => playWord(word, audio)}>
      {audio ? "🔊 Écouter (voix native)" : "🔊 Écouter"}
    </button>
  );
}
