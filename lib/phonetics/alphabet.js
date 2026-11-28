/* Luciole · L'alphabet
   l: letter · name: how the name is written (what the voice reads) · ipa
   fam: the sound family of the name (letters that rhyme are learnt together)
   tip: optional warning for English / Spanish speakers                      */

export const LETTERS = [
  { l: "A", name: "a",         ipa: "a",        fam: "a" },
  { l: "B", name: "bé",        ipa: "be",       fam: "e" },
  { l: "C", name: "cé",        ipa: "se",       fam: "e" },
  { l: "D", name: "dé",        ipa: "de",       fam: "e" },
  { l: "E", name: "e",         ipa: "ə",        fam: "o", tip: "E is [ə] (like “le”), not [i]. I is [i]." },
  { l: "F", name: "effe",      ipa: "ɛf",       fam: "ɛ" },
  { l: "G", name: "gé",        ipa: "ʒe",       fam: "e", tip: "G is [ʒe] and J is [ʒi]: the opposite of English!" },
  { l: "H", name: "ache",      ipa: "aʃ",       fam: "a", tip: "H is [aʃ]: never pronounced inside words." },
  { l: "I", name: "i",         ipa: "i",        fam: "i" },
  { l: "J", name: "ji",        ipa: "ʒi",       fam: "i", tip: "J is [ʒi] and G is [ʒe]: the opposite of English!" },
  { l: "K", name: "ka",        ipa: "ka",       fam: "a" },
  { l: "L", name: "elle",      ipa: "ɛl",       fam: "ɛ" },
  { l: "M", name: "emme",      ipa: "ɛm",       fam: "ɛ" },
  { l: "N", name: "enne",      ipa: "ɛn",       fam: "ɛ" },
  { l: "O", name: "o",         ipa: "o",        fam: "o" },
  { l: "P", name: "pé",        ipa: "pe",       fam: "e" },
  { l: "Q", name: "qu",        ipa: "ky",       fam: "y", tip: "Q is [ky], with the French [y] of “tu”." },
  { l: "R", name: "erre",      ipa: "ɛʁ",       fam: "ɛ", tip: "R is [ɛʁ]: the French r from the back of the throat." },
  { l: "S", name: "esse",      ipa: "ɛs",       fam: "ɛ" },
  { l: "T", name: "té",        ipa: "te",       fam: "e" },
  { l: "U", name: "u",         ipa: "y",        fam: "y", tip: "U is [y]: say [i] and round your lips." },
  { l: "V", name: "vé",        ipa: "ve",       fam: "e" },
  { l: "W", name: "double vé", ipa: "du.blə.ve", fam: "e", tip: "W = “double V” (not double U)." },
  { l: "X", name: "ixe",       ipa: "iks",      fam: "i" },
  { l: "Y", name: "i grec",    ipa: "i.ɡʁɛk",   fam: "i", tip: "Y = “i grec” (Greek i)." },
  { l: "Z", name: "zède",      ipa: "zɛd",      fam: "ɛ" },
];

// Sound families: the names rhyme, so they're easy to learn as a chant
export const FAMILIES = [
  { id: "e", label: "[e]", hint: "bé cé dé…",   color: "var(--accent)" },
  { id: "ɛ", label: "[ɛ]", hint: "effe elle…",  color: "var(--pink)" },
  { id: "a", label: "[a]", hint: "a ache ka",   color: "var(--warm)" },
  { id: "i", label: "[i]", hint: "i ji ixe…",   color: "var(--glow)" },
  { id: "y", label: "[y]", hint: "qu u",        color: "#9FE6A0" },
  { id: "o", label: "[o] [ə]", hint: "e o",     color: "#FFB38A" },
];

/* ---------- Accents and symbols: the reference row under the alphabet ---------- */
// mark: the combining character Unicode uses for this accent (see spell())
export const MARKS = [
  { id: "aigu",        shown: "´", name: "accent aigu",        ipa: "ak.sɑ̃.t‿e.ɡy",        mark: "\u0301", example: "é" },
  { id: "grave",       shown: "`", name: "accent grave",       ipa: "ak.sɑ̃ ɡʁav",          mark: "\u0300", example: "è" },
  { id: "circonflexe", shown: "^", name: "accent circonflexe", ipa: "ak.sɑ̃ siʁ.kɔ̃.flɛks", mark: "\u0302", example: "ê" },
  { id: "trema",       shown: "¨", name: "tréma",              ipa: "tʁe.ma",              mark: "\u0308", example: "ë" },
  { id: "cedille",     shown: "¸", name: "cédille",            ipa: "se.dij",              mark: "\u0327", example: "ç" },
  { id: "tilde",       shown: "~", name: "tilde",              ipa: "tild",                mark: "\u0303", example: "ñ" },
];
export const SYMBOLS = [
  { id: "espace",     shown: "␣", char: " ", name: "espace",       ipa: "ɛs.pas" },
  { id: "arobase",    shown: "@", char: "@", name: "arobase",      ipa: "a.ʁɔ.baz" },
  { id: "point",      shown: ".", char: ".", name: "point",        ipa: "pwɛ̃" },
  { id: "tiret",      shown: "-", char: "-", name: "tiret",        ipa: "ti.ʁɛ" },
  { id: "tiret-bas",  shown: "_", char: "_", name: "tiret du bas", ipa: "ti.ʁɛ dy ba" },
  { id: "apostrophe", shown: "'", char: "'", name: "apostrophe",   ipa: "a.pɔs.tʁɔf" },
];

const DIGITS = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf"];
const BY_LETTER = Object.fromEntries(LETTERS.map(x => [x.l.toLowerCase(), x]));
const BY_MARK = Object.fromEntries(MARKS.map(m => [m.mark, m]));
const BY_CHAR = Object.fromEntries(SYMBOLS.map(x => [x.char, x]));

/* Turn any text into what you say, piece by piece.
   Each step: { say: "a accent aigu", tiles: ["A", "aigu"] }  (tiles to light up)
   - accents: Unicode NFD splits "á" into "a" + U+0301 (combining acute), so ANY
     accented letter works, even ones French doesn't use (á, ñ, ö)
   - a double letter is said "double s", "double l"…                          */
export function spell(text) {
  const steps = [];
  const chars = [...text.toLowerCase().normalize("NFD")];
  for (let i = 0; i < chars.length && steps.length < 40; i++) {
    const c = chars[i];
    const letter = BY_LETTER[c];
    if (letter) {
      const marks = [];
      while (BY_MARK[chars[i + 1]]) marks.push(BY_MARK[chars[++i]]);
      const accent = marks.map(m => m.name).join(" ");
      // double letter (same letter, no accent on either): "double esse"
      if (!marks.length && chars[i + 1] === c && !BY_MARK[chars[i + 2]]) {
        steps.push({ say: "double " + letter.name, tiles: [letter.l] });
        i++;
        continue;
      }
      steps.push({ say: accent ? `${letter.name} ${accent}` : letter.name, tiles: [letter.l, ...marks.map(m => m.id)] });
    } else if (BY_CHAR[c]) {
      steps.push({ say: BY_CHAR[c].name, tiles: [BY_CHAR[c].id] });
    } else if (/[0-9]/.test(c)) {
      steps.push({ say: DIGITS[c], tiles: [] });
    }
    // anything else (emoji, other symbols) is skipped
  }
  return steps;
}
