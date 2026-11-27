/* Luciole · play a French word: a real recording when we have one,
   otherwise the browser voice (speak() from lib/voice.js).
   Only one sound at a time: starting a new one stops the previous one.
   Browser only: import it from Client Components.                       */
import { speak } from "./voice";

let current = null;

export function stopAll() {
  if (current) { current.pause(); current = null; }
  if (typeof window !== "undefined" && "speechSynthesis" in window) speechSynthesis.cancel();
}

/** Play `word`. `url` = recording (optional). Resolves when the sound ends. */
export function playWord(word, url) {
  stopAll();
  if (!url) return speak(word, { rate: 0.85 });
  return new Promise(resolve => {
    const a = new Audio(url);
    current = a;
    a.onended = () => { current = null; resolve(); };
    a.play().catch(() => speak(word, { rate: 0.85 }).then(resolve));   // offline or blocked → voice
  });
}
