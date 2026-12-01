/* Luciole · Dictionnaire: small display helpers (no data, safe in the browser) */

export const GENDER = {
  m: "masculin", f: "féminin", mf: "masculin et féminin", mp: "masculin pluriel", fp: "féminin pluriel",
};

// IPA with the article in front: "la pɔm", "laʁbʁ", "le.z‿ɑ̃.fɑ̃"
export function ipaWithArticle(e) {
  if (!e.ipa) return "";
  const startsVowel = /^[aeiouyɛɔœøəɑ]/.test(e.ipa);
  switch (e.art) {
    case "le ": return "lə " + e.ipa;
    case "la ": return "la " + e.ipa;
    case "l'": return "l" + e.ipa;
    case "les ": return startsVowel ? "le.z‿" + e.ipa : "le " + e.ipa;
    default: return e.ipa;
  }
}

/* "verbe" → "tag t-verbe", "préposition" → "tag t-preposition" (colour per word type, see globals.css) */
export const typeClass = type =>
  "tag t-" + (type || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, "-");
