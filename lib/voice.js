/* Luciole · French voice (browser speech synthesis)
   Picks the most natural French voice the browser offers:
     1. "Natural" / "Online" voices (Microsoft Edge: Denise, Henri, Vivienne…)
     2. "Google français" (Chrome)
     3. any other French voice installed on the computer
   fr-FR first (standard French). The 🗣️ menu saves a manual choice.
   Only works in the browser: import it from Client Components ("use client"). */

export const VOICE_KEY = "luciole.voice";

function rank(v) {
  let s = 0;
  if (/natural|online|neural/i.test(v.name)) s += 100;
  if (/google/i.test(v.name)) s += 50;
  if (v.lang === "fr-FR" || v.lang === "fr_FR") s += 20;
  if (!v.localService) s += 5;
  return s;
}

/** All French voices, best first. */
export function frenchVoices() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return [];
  return speechSynthesis.getVoices()
    .filter(v => /^fr/i.test(v.lang))
    .sort((a, b) => rank(b) - rank(a));
}

export const isNatural = v => /natural|online|neural/i.test(v.name);

/** The voice to speak with: the saved choice, otherwise the best one. */
export function frVoice() {
  const voices = frenchVoices();
  let saved = null;
  try { saved = localStorage.getItem(VOICE_KEY); } catch {}
  return voices.find(v => v.name === saved) || voices[0];
}

/** Say some French. ‿ and ⁀ marks are removed first. Returns a Promise that resolves when done. */
export function speak(text, { rate = 0.9, voice } = {}) {
  return new Promise(resolve => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return resolve();
    speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text.replace(/[‿⁀]/g, " ").replace(/ · /g, ", ").replace(/ +/g, " "));
    const v = voice || frVoice();
    u.lang = v?.lang || "fr-FR";
    if (v) u.voice = v;
    u.rate = rate;
    u.onend = u.onerror = resolve;
    speechSynthesis.speak(u);
  });
}
