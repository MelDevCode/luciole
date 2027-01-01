/* Rappel · is the written answer right? Pure functions, no React.
   Forgiven: capitals, extra spaces, curly or straight apostrophes, a missing final apostrophe (n → n').
   Accents and hyphens are not: the answer is « presque » (right word, wrong spelling).               */

const clean = t => t.toLowerCase().replace(/[’ʼ`´]/g, "'").replace(/[‐‑]/g, "-").replace(/\s*'\s*/g, "'").replace(/\s+/g, " ").trim().replace(/'$/, "");
const bare = t => clean(t).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/œ/g, "oe").replace(/[-\s]+/g, " ");

/** "Je {n'}aime {pas} le café." → ["n'", "pas"] */
export const blanksOf = fr => [...fr.matchAll(/\{([^}]*)\}/g)].map(m => m[1]);

/** what was typed in each blank, against what was hidden → "juste" | "presque" | "faux" */
export function check(typed, wanted) {
  if (wanted.every((w, i) => clean(typed[i] || "") === clean(w))) return "juste";
  return wanted.every((w, i) => bare(typed[i] || "") === bare(w)) ? "presque" : "faux";
}
