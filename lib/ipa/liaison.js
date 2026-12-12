/* Luciole · IPA: what happens BETWEEN two words.
   Pure functions (no dictionary): the server decides with them, and the
   page re-uses the result when you switch a facultative liaison.

   decideLink(prev, next, context) → {
     type: "oblig" | "facult" | "interdite" | "enchain" | null,
     c:    the consonant you hear across the link (z, t, n, ʁ, p, v, k, or the pronounced one),
     on:   is it pronounced by default?
     why:  the rule, in English (shown when you click the link),
     prevLinked: how the first word sounds when the link is made (bon → bɔ, premier → pʁə.mjɛ),
     prevAlone:  how it sounds when it isn't (six → si before a consonant),
   }
   A word = { t: written text, ipa, pos: [...], lemma, plural, src }.          */
import { isVowel, isConsonant, firstPhoneme, lastPhoneme, splitPhonemes } from "./phonemes";

const lower = s => (s || "").toLowerCase().replace(/’/g, "'");
// the written word to reason with: for 22 that's "deux" (the last word you say)
/* The word whose spelling decides the link: for a number, its last word
   (80 → quatre-vingts → vingts · quatre-vingt-un → un)                    */
const NUMBER_WORDS = new Set("un une deux trois quatre cinq six sept huit neuf dix onze douze treize quatorze quinze seize vingt vingts trente quarante cinquante soixante cent cents mille et".split(" "));
const said = w => {
  if (w.spelled) return w.spelled.split(/[- ]/).pop();
  const parts = (w.t || "").toLowerCase().split("-");
  return parts.length > 1 && parts.every(p => NUMBER_WORDS.has(p)) ? parts[parts.length - 1] : w.t;
};
const has = (w, ...pos) => (w.pos || []).some(p => pos.includes(p));

/* h aspiré: the h blocks liaison and élision (les | haricots, le héros).
   Plus the vowel-initial words that behave the same (onze, oui, yaourt…). */
export const H_ASPIRE = new Set(`hache haie haillon haine haïr hall halle halte hamac hameau hamburger hamster hanche handicap handball hangar hanter happer harceler hardi hareng haricot harnais harpe hasard hâte hausse haut haute hauteur havre hennir héros hérisson hernie hêtre heurter hibou hic hideux hiérarchie hippie hisser hit hobby hochet hockey hollande hollandais homard hongrie hongrois honte honteux hoquet horde hors hot hotte houblon houle housse houx hublot huche huer huit huitième hululer humer hurler hutte hyène
  onze onzième oui ouistiti ouate yaourt yacht yoga yoyo uhlan`.split(/\s+/));

/* Words before which a liaison is ALWAYS made (when the next word starts with a vowel) */
const DETERMINERS = new Set("les des ces mes tes ses nos vos leurs aux un aucun mon ton son quels quelles plusieurs certains certaines quelques toutes autres deux trois six dix vingt vingts cent cents".split(" "));
const SUBJECT_PRONOUNS = new Set("nous vous ils elles on".split(" "));
const OBLIG_AFTER = {   // word → why
  en: "after en: always linked", dans: "after a short preposition: always linked", chez: "after a short preposition: always linked",
  sans: "after a short preposition: always linked", sous: "after a short preposition: always linked", dès: "after a short preposition: always linked",
  très: "after très: always linked", plus: "after plus, moins, bien: linked", moins: "after plus, moins, bien: linked", bien: "after plus, moins, bien: linked",
  tout: "after tout: linked (tout‿à fait, tout‿entier)", quand: "after quand (when): linked, and d sounds [t]", dont: "after dont: linked",
};
const FACULT_ADVERBS = new Set("pas trop jamais toujours assez beaucoup".split(" "));
// adjectives that come BEFORE the noun (petit‿ami, grand‿homme, bon‿anniversaire)
const PRENOMINAL = new Set("petit grand gros bon mauvais beau beaux belle belles bel vieux vieil vieille vieilles nouveau nouveaux nouvelle nouvelles nouvel joli long premier dernier ancien prochain certain plein faux vrai seul cher jeune autre double moyen divers différents".split(" "));
// these lose their nasal vowel in the liaison: bon‿ami [bɔ.n‿a.mi], ancien‿élève [ɑ̃.sjɛ.n‿e.lɛv]
const DENASAL = new Set("bon ancien plein certain prochain moyen vain divin lointain soudain".split(" "));
const ER_ADJ = new Set("premier dernier léger entier".split(" "));      // premier‿étage [pʁə.mjɛ.ʁ‿e.taʒ]
const PREPOSITIONS = new Set("à de chez avec pour sans sur sous par entre vers après avant comme que contre".split(" "));
const BEFORE_DET = new Set("les des ces mes tes ses nos vos leurs ceux".split(" "));

/** Does this word start with a vowel sound that allows linking? */
export function startsLinkable(w) {
  if (!w || H_ASPIRE.has(lower(w.lemma || w.t)) || H_ASPIRE.has(lower(w.t))) return false;
  const p = firstPhoneme(w.ipa);
  // [w] links only when it's written ou / oi (les‿oiseaux, l'ouest). Words written
  // with w are English loans that start with a consonant: un | week-end, les | whiskys.
  return isVowel(p) || p === "j" || p === "w" && /^(ou|oi)/i.test(w.t);
}

/** The latent consonant a word can lend to the next one (from its spelling), or null */
export function latentConsonant(w) {
  const t = lower(said(w)).replace(/^.*'/, "");         // l'enfant → enfant
  const lem = lower(w.lemma);
  if (!t || isConsonant(lastPhoneme(w.ipa))) return null;   // already pronounced: that's an enchaînement
  if (ER_ADJ.has(lem) || ER_ADJ.has(t)) return t.endsWith("s") ? "z" : "ʁ";
  if (/[sxz]$/.test(t)) return "z";
  if (/[td]$/.test(t)) return "t";
  if (/n$/.test(t) && /[̃]$/.test(w.ipa.normalize("NFD"))) return "n";
  if (/p$/.test(t)) return "p";
  if (/g$/.test(t)) return "k";
  return null;
}

const dropNasal = ipa => ipa.normalize("NFD").replace(/̃$/, "").normalize("NFC").replace(/ɑ$/, "a");

/** Decide the link between two neighbouring words. ctx: { before } = the word before prev (or null) */
export function decideLink(prev, next, ctx = {}) {
  const p = lower(said(prev)), n = lower(said(next));
  const pLem = lower(prev.lemma) || p;
  const res = { type: null, c: "", on: false, why: "", prevLinked: prev.ipa, prevAlone: prev.ipa };

  // numbers that lose their last sound before a consonant: six livres [si li.vʁ], huit jours [ɥi ʒuʁ]
  const nextLinkable = startsLinkable(next);
  if (!nextLinkable && isConsonant(firstPhoneme(next.ipa))) {
    if (p === "six" || p === "dix") res.prevAlone = p === "six" ? "si" : "di";
    if (p === "huit") res.prevAlone = "ɥi";
  }
  if (p === "tous" && BEFORE_DET.has(n)) res.prevAlone = "tu";          // tous les jours [tu le ʒuʁ]

  if (!nextLinkable) {
    // h aspiré / onze / oui after a word that would link: say why nothing happens
    if (next && (H_ASPIRE.has(n) || H_ASPIRE.has(lower(next.lemma))) && (latentConsonant(prev) || isConsonant(lastPhoneme(prev.ipa)))) {
      return { ...res, type: "interdite", c: latentConsonant(prev) || "", why: `h aspiré (or a word like onze, oui): no liaison and no enchaînement before ${next.t}` };
    }
    return res;
  }

  // neuf + ans / heures / hommes: f sounds [v]
  if (p === "neuf" && /^(ans|heures?|hommes?|autres)$/.test(n)) {
    return { ...res, type: "oblig", c: "v", on: true, why: "neuf + ans / heures: f sounds [v]", prevLinked: prev.ipa.replace(/f$/, "") };
  }

  // six ans [si.z‿ɑ̃], dix euros [di.z‿ø.ʁo]: a real liaison in [z], not the [s]
  if ((p === "six" || p === "dix") && nextLinkable) {
    return { ...res, type: "oblig", c: "z", on: true, why: "six / dix + vowel: the x sounds [z].", prevLinked: p === "six" ? "si" : "di" };
  }
  // leurs‿amis [lœʁ.z‿a.mi], quelles‿amies, chers‿amis: pronounced consonant + a plural s that links
  const lastPh = lastPhoneme(prev.ipa);
  if ((isConsonant(lastPh) || lastPh === "j") && /[sx]$/.test(p) && (DETERMINERS.has(p) || /^(quels|quelles|leurs|plusieurs)$/.test(p)
      || (/^(ils|elles)$/.test(p) && !(ctx.before && PREPOSITIONS.has(lower(ctx.before.t))))
      || (prev.plural && has(prev, "adjectif") && (PRENOMINAL.has(pLem) || /^(chers|chères|seuls|seules|autres)$/.test(p)) && has(next, "nom")))) {
    const why = /^(ils|elles)$/.test(p) ? "Pronoun + verb (or + en / y): always linked. The s sounds [z]." : "Plural determiner or adjective + noun: the plural s links in [z].";
    return { ...res, type: "oblig", c: "z", on: true, why, prevLinked: prev.ipa };
  }

  // a sound already pronounced at the end glides into the next word
  const last = lastPhoneme(prev.ipa);
  if (isConsonant(last) || last === "j") {
    const ph = splitPhonemes(prev.ipa);
    return { ...res, type: "enchain", c: last, on: true, why: "Enchaînement: the final consonant you already pronounce joins the next word.",
      prevLinked: ph.slice(0, ph.length - 1).join("").replace(/\.$/, "") };
  }

  const c = latentConsonant(prev);
  if (!c) return res;
  const linked = DENASAL.has(pLem) || DENASAL.has(p) ? dropNasal(prev.ipa)
    : ER_ADJ.has(pLem) && c === "ʁ" ? prev.ipa.replace(/e$/, "ɛ") : prev.ipa;
  const make = (type, why, on) => ({ ...res, type, c, why, on, prevLinked: linked });

  // ---- never ----
  if (p === "et") return make("interdite", "Never a liaison after et.", false);
  if (/^[A-ZÀ-Ý]/.test(prev.t) && !ctx.sentenceStart) return make("interdite", "No liaison after a name.", false);
  if (has(prev, "nom") && !has(prev, "adjectif", "déterminant", "pronom", "verbe", "adverbe", "préposition", "nombre") && !prev.plural) {
    return make("interdite", "No liaison after a singular noun.", false);
  }
  if ((PRENOMINAL.has(pLem) || PRENOMINAL.has(p)) && (has(next, "nom", "adjectif") || next.src === "regles")) {
    return make("oblig", "Adjective + noun: always linked.", true);
  }
  if (prev.plural && has(prev, "nom") && !has(prev, "adjectif") && has(next, "verbe") && !has(next, "nom", "adjectif")) {
    return make("interdite", "No liaison between a plural noun (the subject) and its verb.", false);
  }
  if (p === "comment" || p === "combien") return make("interdite", "No liaison after comment / combien (except comment‿allez-vous).", false);

  // ---- always ----
  if (ctx.hyphen && /^(il|elle|on|ils|elles|en|y)$/.test(n)) return make("oblig", "Verb + pronoun joined by a hyphen (ont-ils, allez-y): always linked.", true);
  if (DETERMINERS.has(p)) return make("oblig", "Determiner or number + the word it introduces: always linked.", true);
  if (SUBJECT_PRONOUNS.has(p) && !(ctx.before && PREPOSITIONS.has(lower(ctx.before.t)))) {
    return make("oblig", "Pronoun + verb (or + en / y): always linked.", true);
  }
  if (OBLIG_AFTER[p]) return make("oblig", OBLIG_AFTER[p] + ".", true);
  if ((PRENOMINAL.has(pLem) || PRENOMINAL.has(p)) && (has(next, "nom", "adjectif") || next.src === "regles")) {
    return make("oblig", "Adjective + noun: always linked.", true);
  }
  if (prev.plural && has(prev, "adjectif") && has(next, "nom")) return make("oblig", "Plural adjective + noun: always linked.", true);

  // ---- your choice ----
  if (p === "est" || p === "c'est") return make("facult", "After est / c'est: very common, both are correct.", true);
  if (has(prev, "verbe")) return make("facult", "After a verb: formal speech links, everyday speech usually doesn't.", false);
  if (FACULT_ADVERBS.has(p)) return make("facult", "After pas, trop, jamais…: linking sounds more formal.", false);
  if (prev.plural && has(prev, "nom") && has(next, "adjectif")) return make("facult", "Plural noun + adjective: linking sounds more formal.", false);
  if (p === "rien") return make("facult", "After rien: both are heard.", false);
  return res;
}

/** How a facultative link is set for each register */
export function linkOnFor(link, register = "courant") {
  if (!link?.type) return false;
  if (link.type !== "facult") return link.type !== "interdite";
  return register === "soutenu" ? true : register === "familier" ? false : link.on;
}

/** The whole IPA line. words[i].link = the link to the next word; on[i] overrides (true/false) */
export function ipaLine(words, register = "courant", on = {}) {
  let out = "";
  words.forEach((w, i) => {
    const link = w.link;
    const linked = i < words.length - 1 && (on[i] ?? linkOnFor(link, register));
    const prevLink = words[i - 1]?.link;
    const prevLinked = i > 0 && (on[i - 1] ?? linkOnFor(prevLink, register));
    const self = linked ? link.prevLinked : (link?.prevAlone ?? w.ipa);
    if (i > 0) out += prevLinked ? "" : (words[i - 1].pause ? ` ${words[i - 1].pause} ` : " ");
    out += self;
    if (linked) out += link.type === "enchain" ? `.${link.c}⁀` : `.${link.c}‿`;
  });
  return out.replace(/\.\./g, ".").replace(/^\./, "");
}

/** The text to send to the speech synthesizer: the voice already links; we only mark the pauses. */
export const speechLine = words => words.map(w => w.t + (w.pause === "‖" ? "." : w.pause ? "," : "")).join(" ");
