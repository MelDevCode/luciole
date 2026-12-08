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

/* Chrome + some voices (Windows "Hortense", "Paul"…) have two bugs:
   - an utterance started right after cancel() is sometimes dropped: no sound,
     and onend never fires;
   - onend sometimes never fires at all.
   So speak() waits a moment after a cancel, retries once if the voice never
   starts, and always resolves (a timer as a safety net). The utterance is kept
   in a variable so the browser can't garbage-collect it mid-sentence.        */
let current = null;      // { u, done } : the utterance being spoken
let lastCancel = 0;

/** Stop the voice now (and settle the speak() that was playing). */
export function stopSpeech() {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
  const was = current; current = null;
  if (was) { was.u.onend = was.u.onerror = null; was.done(); }
  speechSynthesis.cancel();
  lastCancel = Date.now();
}

/** Say some French. ‿ and ⁀ marks are removed first. Returns a Promise that resolves when done. */
export function speak(text, { rate = 0.9, voice } = {}) {
  return new Promise(resolve => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return resolve();
    const synth = speechSynthesis;
    if (current || synth.speaking || synth.pending) stopSpeech();

    const clean = text.replace(/[‿⁀]/g, " ").replace(/ · /g, ", ").replace(/ +/g, " ").trim();
    if (!clean) return resolve();
    const v = voice || frVoice();
    const timers = [];
    let started = false, finished = false;
    const me = {};
    const done = () => {
      if (finished) return;
      finished = true;
      timers.forEach(clearTimeout);
      if (current === me) current = null;
      resolve();
    };
    const make = () => {
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = v?.lang || "fr-FR";
      if (v) u.voice = v;
      u.rate = rate;
      u.onstart = () => { started = true; };
      u.onend = u.onerror = done;
      return u;
    };
    me.u = make(); me.done = done;
    current = me;

    const go = () => {
      if (finished) return;
      synth.speak(me.u);
      timers.push(setTimeout(() => {          // dropped? try once more
        if (started || finished || synth.speaking) return;
        me.u.onend = me.u.onerror = null;
        synth.cancel();
        me.u = make();
        setTimeout(() => !finished && synth.speak(me.u), 60);
      }, 900));
      timers.push(setTimeout(done, 2500 + clean.length * 160 / rate));   // never wait forever
    };
    const wait = 80 - (Date.now() - lastCancel);
    if (wait > 0) timers.push(setTimeout(go, wait)); else go();
  });
}
