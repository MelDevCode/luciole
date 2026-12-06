/* Luciole · IPA: spelling → sound rules (the fallback).
   Used for words the dictionary doesn't have (names, new words, typos), and
   to show which letters are silent. Pure JS: works on the server and in the
   browser.

   g2p("maison") → { ipa: "mɛ.zɔ̃", parts: [{ g: "m", p: "m" }, { g: "ai", p: "ɛ" },
                                              { g: "s", p: "z" }, { g: "on", p: "ɔ̃" }] }
   A part with p: "" is a silent letter.

   How it works: read the word left to right; at each position try the rules
   in order (longest spellings first); the first one whose condition matches
   wins. Then cut the sounds into syllables.                                */
import { isVowel, splitPhonemes } from "./phonemes";

const V = "aeiouyàâäéèêëîïôöùûüœæáíóú";
const isV = c => !!c && V.includes(c);
const isC = c => !!c && /[a-zç]/.test(c) && !isV(c);
const end = (w, i, n) => i + n >= w.length;                 // the grapheme reaches the end of the word
const after = (w, i, n) => w.slice(i + n);                  // what follows it

// final consonants that are usually pronounced: "CaReFuL" (+ q, k)
const FINAL_SOUNDED = { c: "k", r: "ʁ", f: "f", l: "l", q: "k", k: "k" };

/* Each rule: [spelling, sound, condition?(word, index)]. Order matters. */
const RULES = [
  // --- groups of vowels ---
  ["eaux", "o"], ["eau", "o"],
  // vowel + ill / il (travaille, soleil, feuille, grenouille, accueil)
  ["aill", "aj"], ["eill", "ɛj"], ["euill", "œj"], ["ueill", "œj"], ["ouill", "uj"], ["œill", "œj"],
  ["ail", "aj", (w, i) => end(w, i, 3)], ["eil", "ɛj", (w, i) => end(w, i, 3)],
  ["euil", "œj", (w, i) => end(w, i, 4)], ["ueil", "œj", (w, i) => end(w, i, 4)], ["ouil", "uj", (w, i) => end(w, i, 4)],
  ["aient", "ɛ", (w, i) => end(w, i, 5)],
  ["oin", "wɛ̃", (w, i) => !isV(w[i + 3]) && w[i + 3] !== "n"],
  ["oî", "wa"], ["oi", "wa"],
  ["oy", "waj", (w, i) => isV(w[i + 2])],
  ["aim", "ɛ̃", (w, i) => !isV(w[i + 3]) && w[i + 3] !== "m"],
  ["ain", "ɛ̃", (w, i) => !isV(w[i + 3]) && w[i + 3] !== "n"],
  ["ein", "ɛ̃", (w, i) => !isV(w[i + 3]) && w[i + 3] !== "n"],
  ["eim", "ɛ̃", (w, i) => !isV(w[i + 3]) && w[i + 3] !== "m"],
  ["ai", "e", (w, i) => end(w, i, 2)],                       // j'ai, parlai
  ["ay", "ɛj", (w, i) => isV(w[i + 2])],                     // crayon
  ["aî", "ɛ"], ["ai", "ɛ"], ["ei", "ɛ"],
  ["au", "o"],
  ["où", "u"], ["oû", "u"],
  ["ou", "w", (w, i) => isV(w[i + 2]) && w[i + 2] !== "e"],  // oui, ouest
  ["ou", "u"],
  ["œu", "œ", (w, i) => /^(r|f|l)/.test(after(w, i, 3))],   // cœur, bœuf, œuf
  ["œu", "ø"],
  ["eu", "œ", (w, i) => /^(r|f|l|ve|ne|ble|ple|vre)/.test(after(w, i, 2)) && !end(w, i, 2)],
  ["eû", "ø"], ["eu", "ø"],
  ["œ", "œ"],
  // --- i / y as a glide, and -ill- ---
  ["ill", "j", (w, i) => i > 0 && isV(w[i - 1])],            // travaille, feuille
  ["ill", "ij", (w, i) => i > 0],                             // fille, famille
  ["il", "j", (w, i) => i > 0 && isV(w[i - 1]) && end(w, i, 2)],   // travail, soleil
  ["ien", "jɛ̃", (w, i) => !isV(w[i + 3]) && w[i + 3] !== "n"],
  ["i", "j", (w, i) => isV(w[i + 1]) && w[i + 1] !== "e" && i > 0],
  ["y", "j", (w, i) => isV(w[i + 1]) && (i === 0 || isV(w[i - 1]))],
  // --- nasal vowels (not before a vowel or the same nasal consonant) ---
  ["emm", "am", (w, i) => i > 0],                             // femme, prudemment
  ["enn", "ɛn"], ["ann", "an"], ["amm", "am"], ["onn", "ɔn"], ["omm", "ɔm"], ["inn", "in"],
  ["en", "ɛ̃", (w, i) => end(w, i, 2) && i > 0 && /[iyé]/.test(w[i - 1])],   // bien, moyen, européen
  ["ent", "ɑ̃", (w, i) => end(w, i, 3)],                      // dent, lent (verbs come from the dictionary)
  ["an", "ɑ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "n"],
  ["am", "ɑ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "m"],
  ["en", "ɑ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "n"],
  ["em", "ɑ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "m"],
  ["on", "ɔ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "n"],
  ["om", "ɔ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "m"],
  ["in", "ɛ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "n"],
  ["im", "ɛ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "m"],
  ["yn", "ɛ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "n"],
  ["ym", "ɛ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "m"],
  ["un", "œ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "n"],
  ["um", "ɔm", (w, i) => end(w, i, 2)],                       // album, maximum
  ["um", "œ̃", (w, i) => !isV(w[i + 2]) && w[i + 2] !== "m"],
  // --- endings ---
  ["er", "e", (w, i) => end(w, i, 2) && w.length > 3],        // parler, premier
  ["ez", "e", (w, i) => end(w, i, 2)],                        // nez, parlez
  ["et", "ɛ", (w, i) => end(w, i, 2) && w.length > 2],        // ballet
  ["es", "e", (w, i) => end(w, i, 2) && w.length <= 3],       // les, des, mes
  ["es", "", (w, i) => end(w, i, 2) && i > 0],                // plural ending: silent
  ["e", "", (w, i) => end(w, i, 1) && i > 0],                 // final e: silent
  // --- single vowels ---
  ["é", "e"], ["è", "ɛ"], ["ê", "ɛ"], ["ë", "ɛ"],
  ["e", "ɛ", (w, i) => isC(w[i + 1]) && (isC(w[i + 2]) && !/[rl]/.test(w[i + 2]) || w[i + 1] === "x" || (end(w, i, 2) && FINAL_SOUNDED[w[i + 1]]))],
  ["e", "ɛ", (w, i) => isC(w[i + 1]) && w[i + 1] === w[i + 2]],   // belle, terre
  ["e", "ə"],
  ["à", "a"], ["â", "ɑ"], ["á", "a"], ["a", "a"], ["í", "i"], ["ó", "o"], ["ú", "u"],
  ["î", "i"], ["ï", "i"], ["i", "i"], ["y", "i"],
  ["ô", "o"],
  ["o", "o", (w, i) => end(w, i, 1) || /^(s|t|x|z|d|p)$/.test(after(w, i, 1)) || /^se?s?$/.test(after(w, i, 1)) || /^tion/.test(after(w, i, 1))],
  ["o", "ɔ"],
  ["u", "ɥ", (w, i) => isV(w[i + 1]) && !"qg".includes(w[i - 1] ?? "") && w[i + 1] !== "e"],
  ["û", "y"], ["ù", "y"], ["ü", "y"], ["u", "y"],
  // --- consonants ---
  ["chr", "kʁ"], ["ch", "ʃ"],
  ["cc", "ks", (w, i) => /[eéèêiy]/.test(w[i + 2] ?? "")],
  ["cq", "k"], ["ck", "k"],
  ["c", "s", (w, i) => /[eéèêëiîy]/.test(w[i + 1] ?? "")],
  ["c", "k"],
  ["ç", "s"],
  ["gu", "ɡ", (w, i) => /[eéèêiy]/.test(w[i + 2] ?? "")],
  ["gn", "ɲ"],
  ["ge", "ʒ", (w, i) => /[aoâôu]/.test(w[i + 2] ?? "")],      // mangeons
  ["g", "ʒ", (w, i) => /[eéèêëiîy]/.test(w[i + 1] ?? "")],
  ["gt", "", (w, i) => end(w, i, 2)],                         // vingt, doigt
  ["g", "", (w, i) => end(w, i, 1) && i > 0],                 // long, sang
  ["g", "ɡ"],
  ["qu", "k"], ["q", "k"],
  ["ph", "f"], ["th", "t"], ["rh", "ʁ"],
  ["h", ""],
  ["ss", "s"],
  ["sc", "s", (w, i) => /[eéèiy]/.test(w[i + 2] ?? "")],
  ["s", "z", (w, i) => i > 0 && isV(w[i - 1]) && isV(w[i + 1])],
  ["s", "", (w, i) => end(w, i, 1) && i > 0],
  ["s", "s"],
  ["x", "ɡz", (w, i) => i === 1 && w[0] === "e" && isV(w[i + 1])],   // exemple, examen
  ["x", "", (w, i) => end(w, i, 1) && i > 0],
  ["x", "ks"],
  ["tion", "sjɔ̃", (w, i) => i > 0 && w[i - 1] !== "s" && w[i - 1] !== "x"],
  ["tie", "si", (w, i) => end(w, i, 3) && i > 1 && w[i - 1] !== "s"],   // démocratie
  ["t", "", (w, i) => end(w, i, 1) && i > 0],
  ["tt", "t"], ["t", "t"],
  ["d", "", (w, i) => end(w, i, 1) && i > 0],
  ["dd", "d"], ["d", "d"],
  ["p", "", (w, i) => end(w, i, 1) && i > 0],
  ["pp", "p"], ["p", "p"],
  ["b", "", (w, i) => end(w, i, 1) && i > 2],
  ["bb", "b"], ["b", "b"],
  ["z", "", (w, i) => end(w, i, 1) && i > 0],
  ["z", "z"],
  ["r", "", (w, i) => end(w, i, 1) && w[i - 1] === "e" && w.length > 3],
  ["rr", "ʁ"], ["r", "ʁ"],
  ["ll", "l"], ["l", "l"],
  ["ff", "f"], ["f", "f"],
  ["mm", "m"], ["m", "m"],
  ["nn", "n"], ["n", "n"],
  ["j", "ʒ"], ["k", "k"], ["v", "v"], ["w", "w"],
];

/** Spelling → { ipa, parts }. Lowercases; letters it doesn't know are skipped. */
export function g2p(word) {
  const w = word.toLowerCase().normalize("NFC");
  const parts = [];
  let i = 0;
  while (i < w.length) {
    const rule = RULES.find(([g, , cond]) => w.startsWith(g, i) && (!cond || cond(w, i)));
    if (rule) { parts.push({ g: rule[0], p: rule[1] }); i += rule[0].length; }
    else { parts.push({ g: w[i], p: "" }); i += 1; }        // apostrophe, digit, unknown letter
  }
  return { ipa: syllabify(parts.map(x => x.p).join("")), parts };
}

/* ---------- syllables ----------
   A consonant between two vowels starts the next syllable (a.mi);
   two consonants are split (paʁ.le), except consonant + l / ʁ which stay
   together (ta.blo, ɑ̃.tʁe); glides j w ɥ go with the vowel after them. */
const ONSET_CLUSTERS = /^[pbtdkɡfv][lʁ]$/;

export function syllabify(ipa) {
  const ph = splitPhonemes(ipa.replace(/\./g, ""));
  const vowels = ph.map((p, k) => (isVowel(p) ? k : -1)).filter(k => k >= 0);
  const cuts = new Set();                       // indexes where a new syllable starts
  for (let n = 1; n < vowels.length; n++) {
    const a = vowels[n - 1], b = vowels[n];
    const cluster = ph.slice(a + 1, b);
    let glides = 0;
    while (glides < cluster.length && GLIDE.has(cluster[cluster.length - 1 - glides])) glides++;
    const rest = cluster.slice(0, cluster.length - glides);
    let onset = glides;
    if (rest.length >= 2 && ONSET_CLUSTERS.test(rest.slice(-2).join(""))) onset += 2;
    else if (rest.length >= 1) onset += 1;
    cuts.add(b - onset);
  }
  return ph.map((p, k) => (cuts.has(k) && k > 0 ? "." : "") + p).join("");
}
const GLIDE = new Set(["j", "w", "ɥ"]);

/** A word's sound without the syllable dots and stress marks, for comparing two transcriptions */
export const plain = ipa => (ipa || "").replace(/[.ˈˌ‿⁀()]/g, "").replace(/g/g, "ɡ").normalize("NFC");
