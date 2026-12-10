/* Luciole · Les consonnes
   Only the sounds that are new or tricky for a Spanish + English speaker.
   (c, g, s, h that change sound are explained in De la lettre au son › groupes.)

   es / en: comparison with Spanish / English
     rel "="  same sound   ·  "≈" close   ·  "≠" different, careful
   examples: { w, ipa, en }  w with *letters* = the letters making the sound      */

export const TRAPS = [
  {
    id: "r", ipa: "ʁ", letters: "r", level: "new",
    title: "Le r français",
    how: "Made at the back of the throat, like a soft gargle. The tip of the tongue stays down, behind the lower teeth.",
    es: { rel: "≠", text: "not r / rr (tip of the tongue): closer to a soft, voiced Spanish j" },
    en: { rel: "≠", text: "not the English r" },
    examples: [{ w: "*r*ouge", ipa: "ʁuʒ", en: "red" }, { w: "Pa*r*is", ipa: "pa.ʁi", en: "Paris" }, { w: "me*r*ci", ipa: "mɛʁ.si", en: "thank you" }],
  },
  {
    id: "zh", ipa: "ʒ", letters: "j · ge · gi", level: "new",
    title: "Le j doux",
    how: "Like the s in “measure”, lips slightly forward. Never “dj”.",
    es: { rel: "≈", text: "not the Spanish j [x]: like the y of an Argentine « yo »" },
    en: { rel: "≈", text: "= s in “measure”, not j in “jam”" },
    examples: [{ w: "*j*e", ipa: "ʒə", en: "I" }, { w: "bon*j*our", ipa: "bɔ̃.ʒuʁ", en: "hello" }, { w: "pa*ge*", ipa: "paʒ", en: "page" }, { w: "*j*oue", ipa: "ʒu", en: "cheek (≠ chou)" }],
  },
  {
    id: "sh", ipa: "ʃ", letters: "ch", level: "false",
    title: "Le ch",
    how: "French ch is “sh”: lips forward, no little “t” at the start.",
    es: { rel: "≠", text: "not Spanish ch [tʃ]" },
    en: { rel: "=", text: "= sh in “shoe” (not ch in “chair”)" },
    examples: [{ w: "*ch*at", ipa: "ʃa", en: "cat" }, { w: "*ch*ocolat", ipa: "ʃɔ.kɔ.la", en: "chocolate" }, { w: "dou*ch*e", ipa: "duʃ", en: "shower" }],
  },
  {
    id: "gn", ipa: "ɲ", letters: "gn", level: "easy",
    title: "Le gn",
    how: "Exactly the Spanish ñ. Montagne sounds like montaña.",
    es: { rel: "=", text: "= ñ" },
    en: { rel: "≈", text: "≈ ny in “canyon”" },
    examples: [{ w: "monta*gn*e", ipa: "mɔ̃.taɲ", en: "mountain" }, { w: "champa*gn*e", ipa: "ʃɑ̃.paɲ", en: "champagne" }, { w: "ga*gn*er", ipa: "ɡa.ɲe", en: "to win" }],
  },
  {
    id: "bv", ipa: "b ≠ v", letters: "b · v", level: "es",
    title: "b et v : deux sons",
    how: "b: both lips together. v: upper teeth on the lower lip. In French they never sound the same.",
    es: { rel: "≠", text: "in Spanish b = v" },
    en: { rel: "=", text: "like English b / v" },
    examples: [{ w: "*b*oire", ipa: "bwaʁ", en: "to drink" }, { w: "*v*oir", ipa: "vwaʁ", en: "to see" }, { w: "*v*in", ipa: "vɛ̃", en: "wine" }, { w: "*b*ain", ipa: "bɛ̃", en: "bath (≠ vin)" }],
  },
  {
    id: "z", ipa: "z", letters: "z · s between vowels", level: "es",
    title: "Le z qui vibre",
    how: "A buzzing s: the vocal cords vibrate. A single s between two vowels is a [z].",
    es: { rel: "≠", text: "Spanish has no [z]" },
    en: { rel: "=", text: "= z in “zoo”" },
    examples: [{ w: "*z*éro", ipa: "ze.ʁo", en: "zero" }, { w: "mai*s*on", ipa: "mɛ.zɔ̃", en: "house" }, { w: "poi*s*on", ipa: "pwa.zɔ̃", en: "poison (≠ poisson)" }, { w: "dé*s*ert", ipa: "de.zɛʁ", en: "desert (≠ dessert)" }, { w: "il*s*‿ont", ipa: "il.z‿ɔ̃", en: "they have (≠ ils sont)" }],
  },
  {
    id: "ptk", ipa: "p t k", letters: "p · t · k / c / qu", level: "en",
    title: "p, t, k sans souffle",
    how: "No puff of air after p, t, k. Test: hold a paper in front of your mouth, it shouldn't move.",
    es: { rel: "=", text: "= Spanish p, t, k" },
    en: { rel: "≠", text: "not the English puff (“pin”)" },
    examples: [{ w: "*p*a*p*a", ipa: "pa.pa", en: "dad" }, { w: "*t*able", ipa: "tabl", en: "table" }, { w: "*c*afé", ipa: "ka.fe", en: "coffee" }],
  },
  {
    id: "l", ipa: "l", letters: "l", level: "en",
    title: "Le l toujours clair",
    how: "Always light: tongue tip on the upper teeth, even at the end of a word.",
    es: { rel: "=", text: "= Spanish l" },
    en: { rel: "≠", text: "not the dark l of “ball”" },
    examples: [{ w: "i*l*", ipa: "il", en: "he" }, { w: "be*ll*e", ipa: "bɛl", en: "beautiful" }, { w: "sa*ll*e", ipa: "sal", en: "room" }],
  },
];

export const LEVELS = {
  new:   { label: "Nouveau",           color: "var(--pink)" },
  false: { label: "Faux ami",          color: "var(--warm)" },
  es:    { label: "Piège 🇪🇸",          color: "var(--accent)" },
  en:    { label: "Piège 🇬🇧",          color: "var(--glow)" },
  easy:  { label: "Tu le connais !",   color: "#9FE6A0" },
};

/* Voiced / unvoiced pairs: same place in the mouth, only the vibration changes */
export const PAIRS = [
  { voiced: { l: "b", ipa: "b" }, unvoiced: { l: "p", ipa: "p" },  words: [{ w: "*b*oire", ipa: "bwaʁ", en: "to drink" }, { w: "*p*oire", ipa: "pwaʁ", en: "pear" }] },
  { voiced: { l: "d", ipa: "d" }, unvoiced: { l: "t", ipa: "t" },  words: [{ w: "*d*on", ipa: "dɔ̃", en: "gift" }, { w: "*t*on", ipa: "tɔ̃", en: "your" }] },
  { voiced: { l: "g", ipa: "ɡ" }, unvoiced: { l: "k", ipa: "k" },  words: [{ w: "*g*are", ipa: "ɡaʁ", en: "station" }, { w: "*c*ar", ipa: "kaʁ", en: "coach, because" }] },
  { voiced: { l: "j", ipa: "ʒ" }, unvoiced: { l: "ch", ipa: "ʃ" }, words: [{ w: "*j*oue", ipa: "ʒu", en: "cheek" }, { w: "*ch*ou", ipa: "ʃu", en: "cabbage" }] },
  { voiced: { l: "v", ipa: "v" }, unvoiced: { l: "f", ipa: "f" },  words: [{ w: "*v*ous", ipa: "vu", en: "you" }, { w: "*f*ou", ipa: "fu", en: "crazy" }] },
  { voiced: { l: "z", ipa: "z" }, unvoiced: { l: "s", ipa: "s" },  words: [{ w: "dou*z*e", ipa: "duz", en: "twelve" }, { w: "dou*c*e", ipa: "dus", en: "soft" }] },
];

/* The articulation map: from the lips (left) to the throat (right) */
export const PLACES = [
  { id: "bilabiale",   label: "Lèvres",          sub: "bilabiale" },
  { id: "labiodentale", label: "Lèvre + dents",  sub: "labiodentale" },
  { id: "dentale",     label: "Dents",           sub: "dentale" },
  { id: "alveolaire",  label: "Derrière les dents", sub: "alvéolaire" },
  { id: "palatale",    label: "Palais",          sub: "palatale" },
  { id: "velaire",     label: "Fond / gorge",    sub: "vélaire" },
];
export const MANNERS = [
  { id: "occlusive", label: "Occlusives", sub: "l'air est bloqué" },
  { id: "fricative", label: "Fricatives", sub: "l'air frotte" },
  { id: "liquide",   label: "Liquides",   sub: "l, r" },
  { id: "nasale",    label: "Nasales",    sub: "par le nez" },
];
// [manner, place, ipa, letters, voiced?, trap id or null]
export const MAP = [
  ["occlusive", "bilabiale", "b", "b", true, "bv"], ["occlusive", "bilabiale", "p", "p", false, "ptk"],
  ["occlusive", "dentale", "d", "d", true, null],   ["occlusive", "dentale", "t", "t", false, "ptk"],
  ["occlusive", "velaire", "ɡ", "g", true, null],   ["occlusive", "velaire", "k", "k · c · qu", false, "ptk"],
  ["fricative", "labiodentale", "v", "v", true, "bv"], ["fricative", "labiodentale", "f", "f · ph", false, null],
  ["fricative", "alveolaire", "z", "z · s", true, "z"], ["fricative", "alveolaire", "s", "s · ss · ç", false, null],
  ["fricative", "palatale", "ʒ", "j · ge", true, "zh"], ["fricative", "palatale", "ʃ", "ch", false, "sh"],
  ["liquide", "dentale", "l", "l", true, "l"],      ["liquide", "velaire", "ʁ", "r", true, "r"],
  ["nasale", "bilabiale", "m", "m", true, null],    ["nasale", "dentale", "n", "n", true, null],
  ["nasale", "palatale", "ɲ", "gn", true, "gn"],    ["nasale", "velaire", "ŋ", "ng (parking)", true, null],
];

// One example word for the sounds that are neither a trap nor in a pair
export const PLAIN_WORDS = {
  m: { w: "*m*a*m*an", ipa: "ma.mɑ̃", en: "mum" },
  n: { w: "*n*on", ipa: "nɔ̃", en: "no" },
  ŋ: { w: "parki*ng*", ipa: "paʁ.kiŋ", en: "car park" },
};

export const trapById = id => TRAPS.find(t => t.id === id);
// the voiced / unvoiced pair a sound belongs to (by IPA), or undefined
export const pairOf = ipa => PAIRS.find(p => p.voiced.ipa === ipa || p.unvoiced.ipa === ipa);
