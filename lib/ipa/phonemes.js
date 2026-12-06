/* Luciole · IPA: the French sound inventory, shared by the engine (server)
   and the interactive display (browser). No dictionary here, safe anywhere.

   Notation used everywhere in Luciole:
     .  syllable break        ‿  liaison        ⁀  enchaînement
     (ə) a schwa that is often dropped in everyday speech                  */

// Nasal vowels are two characters (vowel + combining tilde U+0303)
export const NASAL = ["ɑ̃", "ɔ̃", "ɛ̃", "œ̃"];
export const ORAL = ["i", "e", "ɛ", "a", "ɑ", "ɔ", "o", "u", "y", "ø", "œ", "ə"];
export const VOWELS = [...NASAL, ...ORAL];
export const GLIDES = ["j", "w", "ɥ"];
export const CONSONANTS = ["p", "b", "t", "d", "k", "ɡ", "f", "v", "s", "z", "ʃ", "ʒ", "m", "n", "ɲ", "ŋ", "l", "ʁ"];

/** Split an IPA string into phonemes, keeping ɑ̃ / ɔ̃… together and the marks . ‿ ⁀ ( ) as their own items */
export function splitPhonemes(ipa) {
  const out = [];
  for (const ch of ipa.normalize("NFD")) {
    if (ch === "̃" && out.length) out[out.length - 1] += ch;   // the tilde joins the vowel before it
    else out.push(ch);
  }
  return out.map(p => p.normalize("NFC"));
}

export const isVowel = p => VOWELS.includes(p);
export const isConsonant = p => CONSONANTS.includes(p) || p === "g";
const MARKS = new Set([".", "‿", "⁀", "(", ")", " "]);

/** First / last real phoneme of an IPA string (marks skipped) */
export function firstPhoneme(ipa) { return splitPhonemes(ipa).find(p => !MARKS.has(p)) ?? ""; }
export function lastPhoneme(ipa) { return splitPhonemes(ipa).filter(p => !MARKS.has(p)).pop() ?? ""; }

/* What each sound is, for the click-a-sound popover.
   en: explanation (English, like all explanations) · ex: example word + IPA
   page: where to practise it · es: true = a trap for Spanish speakers      */
export const PHONEMES = {
  i: { name: "i", en: "Like Spanish i, lips spread.", ex: ["lit", "li"], page: "/phonetique/voyelles" },
  e: { name: "é fermé", en: "Closed é: smile, tongue high. Shorter and tenser than Spanish e.", ex: ["été", "e.te"], page: "/phonetique/voyelles", es: true },
  ɛ: { name: "è ouvert", en: "Open è: mouth a little more open than [e].", ex: ["mère", "mɛʁ"], page: "/phonetique/voyelles", es: true },
  a: { name: "a", en: "Like Spanish a.", ex: ["papa", "pa.pa"], page: "/phonetique/voyelles" },
  ɑ: { name: "a postérieur", en: "A back a, rare in modern French: most speakers say [a].", ex: ["pâte", "pɑt"], page: "/phonetique/voyelles" },
  ɔ: { name: "o ouvert", en: "Open o, rounder and more open than Spanish o.", ex: ["porte", "pɔʁt"], page: "/phonetique/voyelles", es: true },
  o: { name: "o fermé", en: "Closed o: very round lips, like in “eau”.", ex: ["beau", "bo"], page: "/phonetique/voyelles", es: true },
  u: { name: "ou", en: "Like Spanish u, lips pushed forward.", ex: ["nous", "nu"], page: "/phonetique/voyelles" },
  y: { name: "u français", en: "Say [i] and round your lips like for [u]. Doesn't exist in Spanish.", ex: ["tu", "ty"], page: "/phonetique/voyelles", es: true },
  ø: { name: "eu fermé", en: "Say [e] with rounded lips.", ex: ["deux", "dø"], page: "/phonetique/voyelles", es: true },
  œ: { name: "eu ouvert", en: "Say [ɛ] with rounded lips.", ex: ["peur", "pœʁ"], page: "/phonetique/voyelles", es: true },
  ə: { name: "e muet (schwa)", en: "A short, relaxed sound, often dropped in everyday speech: petit → p'tit.", ex: ["le", "lə"], page: "/phonetique/voyelles", es: true },
  "ɑ̃": { name: "an / en", en: "Nasal: air through the nose, mouth open, no [n] at the end.", ex: ["enfant", "ɑ̃.fɑ̃"], page: "/phonetique/voyelles", es: true },
  "ɔ̃": { name: "on", en: "Nasal o: round lips, air through the nose, no [n].", ex: ["bon", "bɔ̃"], page: "/phonetique/voyelles", es: true },
  "ɛ̃": { name: "in / ain", en: "Nasal è: smile, air through the nose, no [n].", ex: ["vin", "vɛ̃"], page: "/phonetique/voyelles", es: true },
  "œ̃": { name: "un", en: "Nasal eu. Many speakers today say [ɛ̃] instead.", ex: ["brun", "bʁœ̃"], page: "/phonetique/voyelles", es: true },
  j: { name: "y (yod)", en: "Like Spanish y in “yo”, but lighter.", ex: ["fille", "fij"], page: "/phonetique/voyelles" },
  w: { name: "w", en: "Like Spanish u in “huevo”.", ex: ["oui", "wi"], page: "/phonetique/voyelles" },
  ɥ: { name: "u + voyelle", en: "A quick French [y] gliding into the next vowel. No Spanish equivalent.", ex: ["nuit", "nɥi"], page: "/phonetique/voyelles", es: true },
  p: { name: "p", en: "Like Spanish p.", ex: ["papa", "pa.pa"], page: "/phonetique/consonnes" },
  b: { name: "b", en: "Both lips, always a real [b], even between vowels (Spanish softens it).", ex: ["bébé", "be.be"], page: "/phonetique/consonnes", es: true },
  t: { name: "t", en: "Tongue against the upper teeth, like Spanish t.", ex: ["tête", "tɛt"], page: "/phonetique/consonnes" },
  d: { name: "d", en: "Always a real [d], even between vowels.", ex: ["dent", "dɑ̃"], page: "/phonetique/consonnes", es: true },
  k: { name: "k", en: "Like Spanish c in “casa”.", ex: ["café", "ka.fe"], page: "/phonetique/consonnes" },
  ɡ: { name: "g dur", en: "Always a hard [ɡ], like in “gato”.", ex: ["gare", "ɡaʁ"], page: "/phonetique/consonnes" },
  f: { name: "f", en: "Like Spanish f.", ex: ["feu", "fø"], page: "/phonetique/consonnes" },
  v: { name: "v", en: "Upper teeth on the lower lip. Different from [b]!", ex: ["vin", "vɛ̃"], page: "/phonetique/consonnes", es: true },
  s: { name: "s", en: "Like Spanish s.", ex: ["sel", "sɛl"], page: "/phonetique/consonnes" },
  z: { name: "z", en: "A buzzing [s], like a bee. Spanish doesn't have it.", ex: ["rose", "ʁoz"], page: "/phonetique/consonnes", es: true },
  ʃ: { name: "ch", en: "Like English “sh”.", ex: ["chat", "ʃa"], page: "/phonetique/consonnes", es: true },
  ʒ: { name: "j", en: "A buzzing “sh”, like the Argentinian “yo”.", ex: ["jour", "ʒuʁ"], page: "/phonetique/consonnes", es: true },
  m: { name: "m", en: "Like Spanish m.", ex: ["mer", "mɛʁ"], page: "/phonetique/consonnes" },
  n: { name: "n", en: "Like Spanish n.", ex: ["nez", "ne"], page: "/phonetique/consonnes" },
  ɲ: { name: "gn", en: "Like Spanish ñ.", ex: ["montagne", "mɔ̃.taɲ"], page: "/phonetique/consonnes" },
  ŋ: { name: "ng", en: "Only in English loanwords: parking.", ex: ["parking", "paʁ.kiŋ"], page: "/phonetique/consonnes" },
  l: { name: "l", en: "Like Spanish l, always clear.", ex: ["lune", "lyn"], page: "/phonetique/consonnes" },
  ʁ: { name: "r français", en: "Made at the back of the throat, like a soft gargle. Never rolled.", ex: ["rouge", "ʁuʒ"], page: "/phonetique/consonnes", es: true },
};
PHONEMES.g = PHONEMES.ɡ;   // the ordinary letter g is sometimes used for [ɡ]

/* What each kind of link means, for the junction popover (English) */
export const LINKS = {
  oblig: { label: "Liaison obligatoire", short: "obligatoire" },
  facult: { label: "Liaison facultative", short: "facultative" },
  interdite: { label: "Liaison interdite", short: "interdite" },
  enchain: { label: "Enchaînement", short: "enchaînement" },
};
