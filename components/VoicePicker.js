"use client";
/* Round voice button at the end of the menu (lips icon): choose the French voice.
   The list of voices arrives a moment after the page loads
   ("voiceschanged" event), so we keep it in state and refresh it then. */
import { useEffect, useState } from "react";
import ThemeIcon from "@/components/ThemeIcon";
import { frenchVoices, frVoice, isNatural, speak, VOICE_KEY } from "@/lib/voice";

const shortName = v =>
  v.name.replace(/^Microsoft /, "").replace(/ - .*$/, "").replace(/\s*\(.*?\)\s*/g, " ")
        .replace(/\b(Online|Multilingual|Multilingue)\b/g, "").replace(/\s+/g, " ").trim();   // "Denise Online (Natural)" → "Denise"

export default function VoicePicker() {
  const [voices, setVoices] = useState([]);
  const [current, setCurrent] = useState("");

  useEffect(() => {
    if (!("speechSynthesis" in window)) return;
    const load = () => {
      setVoices(frenchVoices());
      setCurrent(frVoice()?.name ?? "");
    };
    load();
    speechSynthesis.addEventListener("voiceschanged", load);
    return () => speechSynthesis.removeEventListener("voiceschanged", load);   // clean up when the component goes away
  }, []);

  if (!voices.length) return null;

  function choose(e) {
    const name = e.target.value;
    setCurrent(name);
    try { localStorage.setItem(VOICE_KEY, name); } catch {}
    const v = voices.find(x => x.name === name);
    if (v) speak("Bonjour Melissa ! Vous avez passé une bonne journée ?", { voice: v });
  }

  return (
    <label className="voice-pick">
      <ThemeIcon className="voice-ico" src="/img/icons/app/voix.png" width={128} height={128} alt="" />
      {/* our own tooltip (a native title="" tooltip can't be styled) */}
      <span className="voice-tip" aria-hidden="true">Choisir la voix</span>
      <select aria-label="Voix française" value={current} onChange={choose}>
        {voices.map(v => (
          <option key={v.name} value={v.name} className={isNatural(v) ? "natural" : undefined}>
            {shortName(v)} · {v.lang}{isNatural(v) ? " ✨" : ""}
          </option>
        ))}
      </select>
    </label>
  );
}
