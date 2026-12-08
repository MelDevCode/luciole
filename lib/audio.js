/* Luciole · play a French word: a real recording when we have one,
   otherwise the browser voice (speak() from lib/voice.js).
   Only one sound at a time: starting a new one stops the previous one.
   Browser only: import it from Client Components.                       */
import { speak, stopSpeech } from "./voice";

let current = null;      // { audio, done }

export function stopAll() {
  if (current) { const c = current; current = null; c.audio.pause(); c.done(); }   // settle it: its button stops "playing"
  stopSpeech();
}

/** Play `word`. `url` = recording (optional). Resolves when the sound ends (or is stopped). */
export function playWord(word, url) {
  stopAll();
  if (!url) return speak(word, { rate: 0.85 });
  return new Promise(resolve => {
    const audio = new Audio(url);
    let settled = false;
    const done = () => { if (settled) return; settled = true; if (current?.audio === audio) current = null; resolve(); };
    current = { audio, done };
    audio.onended = done;
    audio.play().catch(() => {                        // offline, blocked or missing → voice
      if (settled) return;
      current = null;
      speak(word, { rate: 0.85 }).then(done);
    });
  });
}
