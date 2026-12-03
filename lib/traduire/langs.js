/* Luciole · Traduire: what both the page and the server need to know.
   Safe on server and browser (no secrets here).                          */

export const LANGS = [
  { code: "fr", label: "Français", deepl: "FR",    formality: ["Par défaut", "Tu", "Vous"] },
  { code: "en", label: "English",  deepl: "EN-GB" },   // DeepL wants EN-GB or EN-US as a target
  { code: "es", label: "Español",  deepl: "ES",    formality: ["Por defecto", "Tú", "Usted"] },
  { code: "ja", label: "日本語",    deepl: "JA",    formality: ["標準", "くだけた", "丁寧"] },
];
export const langOf = code => LANGS.find(l => l.code === code);

// The values stored in translations.formality, in the same order as the labels above
export const FORMALITY = ["default", "less", "more"];

export const MAX_CHARS = 5000;   // our own limit per translation: protects the credit from a giant paste

/* Sentence split for the aligner's first suggestion: the browser's
   Intl.Segmenter (free, offline, knows "M. Dupont" isn't the end of a sentence). */
export function splitSentences(text, lang) {
  if (!text.trim()) return [];
  if (typeof Intl !== "undefined" && Intl.Segmenter) {
    const seg = new Intl.Segmenter(lang, { granularity: "sentence" });
    return [...seg.segment(text)].map(s => s.segment.trim()).filter(Boolean);
  }
  return text.split(/(?<=[.!?。])\s*/).map(s => s.trim()).filter(Boolean);
}

/** Check a translate request coming from the browser. Returns an error message or null. */
export function invalidRequest({ text, source, target, formality }) {
  if (typeof text !== "string" || !text.trim()) return "Texte vide.";
  if (text.trim().length > MAX_CHARS) return `Texte trop long (maximum ${MAX_CHARS} caractères).`;
  if (!langOf(source) || !langOf(target)) return "Langue inconnue.";
  if (source === target) return "Choisis deux langues différentes.";
  if (!FORMALITY.includes(formality)) return "Registre inconnu.";
  return null;
}
