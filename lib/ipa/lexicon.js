/* Luciole · IPA: the word list (SERVER ONLY).
   Built once from data/dict.json: 88 000 dictionary words + every conjugated
   form of 7 000 verbs, plus Luciole's own corrections for little grammar
   words and a few dictionary mistakes.

   lookup("maisons") → { ipa: "mɛ.zɔ̃", src: "forme", lemma: "maison", pos: ["nom"], plural: true }
   Order: exact word → conjugated verb → plural → feminine → null (the caller then uses the rules). */
import "server-only";
import { rawDictionary } from "@/lib/dictionnaire/engine";

/* Grammar words: always the same, and the dictionary doesn't list them all.
   [ipa, part of speech] */
const GRAMMAR = {
  le: ["lə", "article"], la: ["la", "article"], les: ["le", "article"], l: ["l", "article"],
  un: ["œ̃", "article"], une: ["yn", "article"], des: ["de", "article"], du: ["dy", "article"], au: ["o", "article"], aux: ["o", "article"],
  ce: ["sə", "déterminant"], cet: ["sɛt", "déterminant"], cette: ["sɛt", "déterminant"], ces: ["se", "déterminant"],
  mon: ["mɔ̃", "déterminant"], ton: ["tɔ̃", "déterminant"], son: ["sɔ̃", "déterminant"], ma: ["ma", "déterminant"], ta: ["ta", "déterminant"], sa: ["sa", "déterminant"],
  mes: ["me", "déterminant"], tes: ["te", "déterminant"], ses: ["se", "déterminant"], nos: ["no", "déterminant"], vos: ["vo", "déterminant"],
  notre: ["nɔtʁ", "déterminant"], votre: ["vɔtʁ", "déterminant"], leur: ["lœʁ", "déterminant"], leurs: ["lœʁ", "déterminant"],
  quel: ["kɛl", "déterminant"], quels: ["kɛl", "déterminant"], quelle: ["kɛl", "déterminant"], quelles: ["kɛl", "déterminant"],
  aucun: ["o.kœ̃", "déterminant"], aucune: ["o.kyn", "déterminant"], chaque: ["ʃak", "déterminant"],
  plusieurs: ["ply.zjœʁ", "déterminant"], quelques: ["kɛl.kə", "déterminant"], quelque: ["kɛl.kə", "déterminant"],
  certains: ["sɛʁ.tɛ̃", "déterminant"], certaines: ["sɛʁ.tɛn", "déterminant"],
  tout: ["tu", "adverbe"], toute: ["tut", "déterminant"], toutes: ["tut", "déterminant"], tous: ["tus", "pronom"],
  je: ["ʒə", "pronom"], j: ["ʒ", "pronom"], tu: ["ty", "pronom"], il: ["il", "pronom"], elle: ["ɛl", "pronom"], on: ["ɔ̃", "pronom"],
  nous: ["nu", "pronom"], vous: ["vu", "pronom"], ils: ["il", "pronom"], elles: ["ɛl", "pronom"],
  me: ["mə", "pronom"], te: ["tə", "pronom"], se: ["sə", "pronom"], lui: ["lɥi", "pronom"], eux: ["ø", "pronom"],
  moi: ["mwa", "pronom"], toi: ["twa", "pronom"], soi: ["swa", "pronom"], en: ["ɑ̃", "préposition"], y: ["i", "pronom"],
  qui: ["ki", "pronom"], que: ["kə", "conjonction"], quoi: ["kwa", "pronom"], dont: ["dɔ̃", "pronom"], où: ["u", "adverbe"],
  ça: ["sa", "pronom"], cela: ["sə.la", "pronom"], ceci: ["sə.si", "pronom"], ceux: ["sø", "pronom"], celle: ["sɛl", "pronom"],
  ne: ["nə", "adverbe"], pas: ["pa", "adverbe"], plus: ["ply", "adverbe"], moins: ["mwɛ̃", "adverbe"], très: ["tʁɛ", "adverbe"],
  bien: ["bjɛ̃", "adverbe"], rien: ["ʁjɛ̃", "pronom"], trop: ["tʁo", "adverbe"], jamais: ["ʒa.mɛ", "adverbe"], toujours: ["tu.ʒuʁ", "adverbe"],
  assez: ["a.se", "adverbe"], beaucoup: ["bo.ku", "adverbe"], peu: ["pø", "adverbe"], aussi: ["o.si", "adverbe"], quand: ["kɑ̃", "conjonction"],
  et: ["e", "conjonction"], ou: ["u", "conjonction"], mais: ["mɛ", "conjonction"], donc: ["dɔ̃k", "conjonction"], car: ["kaʁ", "conjonction"], si: ["si", "conjonction"],
  à: ["a", "préposition"], de: ["də", "préposition"], d: ["d", "préposition"], dans: ["dɑ̃", "préposition"], chez: ["ʃe", "préposition"],
  sans: ["sɑ̃", "préposition"], sous: ["su", "préposition"], sur: ["syʁ", "préposition"], dès: ["dɛ", "préposition"], pour: ["puʁ", "préposition"],
  par: ["paʁ", "préposition"], avec: ["a.vɛk", "préposition"], vers: ["vɛʁ", "préposition"], entre: ["ɑ̃tʁ", "préposition"], comme: ["kɔm", "conjonction"],
  est: ["ɛ", "verbe"], es: ["ɛ", "verbe"], suis: ["sɥi", "verbe"], sommes: ["sɔm", "verbe"], êtes: ["ɛt", "verbe"], sont: ["sɔ̃", "verbe"],
  ai: ["e", "verbe"], as: ["a", "verbe"], a: ["a", "verbe"], avons: ["a.vɔ̃", "verbe"], avez: ["a.ve", "verbe"], ont: ["ɔ̃", "verbe"],
  deux: ["dø", "nombre"], trois: ["tʁwa", "nombre"], quatre: ["katʁ", "nombre"], cinq: ["sɛ̃k", "nombre"], six: ["sis", "nombre"],
  sept: ["sɛt", "nombre"], huit: ["ɥit", "nombre"], neuf: ["nœf", "nombre"], dix: ["dis", "nombre"], onze: ["ɔ̃z", "nombre"],
  vingt: ["vɛ̃", "nombre"], cent: ["sɑ̃", "nombre"], mille: ["mil", "nombre"],
  oui: ["wi", "adverbe"], non: ["nɔ̃", "adverbe"],
  // irregular forms the dictionary doesn't list
  yeux: ["jø", "nom"], bel: ["bɛl", "adjectif"], nouvel: ["nu.vɛl", "adjectif"], vieil: ["vjɛj", "adjectif"],
  vieux: ["vjø", "adjectif"], beaux: ["bo", "adjectif"], nouveaux: ["nu.vo", "adjectif"], belles: ["bɛl", "adjectif"],
};

/* Dictionary entries that are wrong or not the common pronunciation */
const FIXES = { oignon: "ɔ.ɲɔ̃", chat: "ʃa", monsieur: "mə.sjø", messieurs: "me.sjø", femme: "fam", second: "sə.ɡɔ̃", seconde: "sə.ɡɔ̃d",
  soir: "swaʁ", "théâtre": "te.atʁ", "cinquante-cinq": "sɛ̃.kɑ̃t.sɛ̃k", "au ras de": "o ʁa d(ə)", "non peut-être": "nɔ̃ pø.tɛtʁ" };   // Wiktionary entries in a regional or other notation

/* Fixed expressions, read as one block (the IPA already has its links) */
export const EXPRESSIONS = {
  "est-ce": "ɛs", "qu'est-ce": "kɛs", "est-ce que": "ɛs.kə", "est-ce qu'": "ɛs.k", "qu'est-ce que": "kɛs.kə", "qu'est-ce qu'": "kɛs.k", "qu'est-ce que c'est": "kɛs.kə sɛ",
  "s'il vous plaît": "sil vu plɛ", "s'il te plaît": "sil tə plɛ", "il y a": "i.l⁀i.ja", "il n'y a pas": "il ni.ja pa",
  "tout à fait": "tu.t‿a fɛ", "tout à coup": "tu.t‿a ku", "tout à l'heure": "tu.t‿a lœʁ", "de temps en temps": "də tɑ̃.z‿ɑ̃ tɑ̃",
  "plus ou moins": "ply.z‿u mwɛ̃", "de plus en plus": "də ply.z‿ɑ̃ ply", "de moins en moins": "də mwɛ̃.z‿ɑ̃ mwɛ̃",
  "les états-unis": "le.z‿e.ta.z‿y.ni", "états-unis": "e.ta.z‿y.ni", "comment allez-vous": "kɔ.mɑ̃.t‿a.le vu",
  "petit à petit": "pə.ti.t‿a pə.ti", "mot à mot": "mo.t‿a mo", "pas à pas": "pa.z‿a pa", "nuit et jour": "nɥi.t‿e ʒuʁ",
  "c'est-à-dire": "sɛ.ta.diʁ", "bien sûr": "bjɛ̃ syʁ", "en effet": "ɑ̃.n‿e.fɛ", "avant-hier": "a.vɑ̃.tjɛʁ", "après-midi": "a.pʁɛ.mi.di",
  "vis-à-vis": "vi.za.vi", "peut-être": "pø.tɛtʁ", "au revoir": "o ʁə.vwaʁ", "à bientôt": "a bjɛ̃.to", "bon appétit": "bɔ.n‿a.pe.ti",
  "dix-sept": "di.sɛt", "dix-huit": "di.zɥit", "dix-neuf": "diz.nœf", "vingt et un": "vɛ̃.t‿e œ̃", "vingt et une": "vɛ̃.t‿e yn",
  "champs-élysées": "ʃɑ̃.z‿e.li.ze", "les champs-élysées": "le ʃɑ̃.z‿e.li.ze",
  "quatre-vingts": "ka.tʁə.vɛ̃", "quatre-vingt": "ka.tʁə.vɛ̃", "rendez-vous": "ʁɑ̃.de.vu", "pomme de terre": "pɔm də tɛʁ",
};

let LEX = null;

// stress marks, long vowels (fɛːt → fɛt) and the devoicing ring (tʁ̥) are not part of Luciole's IPA
const clean = ipa => (ipa || "").replace(/[ˈˌ]/g, "").replace(/ᵑ/g, "").replace(/\(ː\)|ː|\u0325/g, "").replace(/^‿|‿$/g, "").trim();

/* Wiktionary writes ‿ for every link inside an expression ("quel âge as-tu"
   = kɛ.l‿a.ʒ‿a.ty). For Luciole, ‿ = liaison (a silent consonant wakes up)
   and ⁀ = enchaînement (a consonant you always say glides on). So each link
   is checked against the word before it: a latent final letter (s x z t d p g,
   or a nasal n) makes a liaison; anything else (quel, âge, avec…) is an
   enchaînement. If the links can't be matched to the words, nothing changes. */
const LATENT_END = /([sxztdpg]|[aeiouy]n)$/;
function fixLinks(key, ipa) {
  if (!ipa.includes("‿") || !/[ -]/.test(key)) return ipa;
  const words = key.split(/[ -]/).filter(Boolean);
  const kinds = [];
  for (let i = 0; i < words.length - 1; i++) {
    if (/^[aeiouyhàâéèêëîïôûùüœ]/.test(words[i + 1])) kinds.push(LATENT_END.test(words[i]) ? "‿" : "⁀");
  }
  const marks = ipa.match(/‿/g).length;
  if (marks !== kinds.length) return ipa;
  let n = 0;
  return ipa.replace(/‿/g, () => kinds[n++]);
}
export const normalizeWord = w => w.toLowerCase().replace(/’/g, "'").normalize("NFC");

function build() {
  const d = rawDictionary();
  const lex = new Map();
  const add = (word, ipa, pos, extra = {}) => {
    const k = normalizeWord(word);
    const prev = lex.get(k);
    if (prev) { if (!prev.locked && pos && !prev.pos.includes(pos)) prev.pos.push(pos); return; }
    let v = clean(ipa);
    if (k.includes("'")) v = v.replace(/‿/g, "");           // c'est s‿ɛ → sɛ: an elision, not a liaison
    else v = fixLinks(k, v);                                 // quel âge: l⁀a, not l‿a
    lex.set(k, { ipa: v, pos: pos ? [pos] : [], ...extra });
  };
  // 1. Luciole's grammar words and fixes win
  for (const [w, [ipa, pos]] of Object.entries(GRAMMAR)) add(w, ipa, pos, { src: "dict", locked: true });
  for (const [w, ipa] of Object.entries(FIXES)) add(w, ipa, "nom", { src: "dict" });
  // 2. the dictionary
  for (const e of d.e) if (e[4]) add(e[0], e[4], e[1], { src: "dict" });
  // 3. every conjugated form: "parl[ent]" → parlent
  for (const [verb, c] of Object.entries(d.conj)) {
    const [, part, ...tenses] = c;
    for (const t of tenses) for (const f of t || []) if (f) add(f[0].replace(/[[\]]/g, ""), f[1], "verbe", { src: "forme", lemma: verb });
    if (part) {
      const [pw, pi] = [part[0].replace(/[[\]]/g, ""), part[1]];
      add(pw, pi, "verbe", { src: "forme", lemma: verb, participle: true });
      // feminine / plural of the participle: parlée, parlés · prise [pʁiz], faite [fɛt]
      const fem = /[st]$/.test(pw) ? pi + (pw.endsWith("s") ? "z" : "t") : pi;
      add(pw + "e", fem, "verbe", { src: "forme", lemma: verb, participle: true });
      add(pw + "es", fem, "verbe", { src: "forme", lemma: verb, participle: true });
      if (!/[sx]$/.test(pw)) add(pw + "s", pi, "verbe", { src: "forme", lemma: verb, participle: true, plural: true });
    }
  }
  return lex;
}

const lex = () => (LEX ??= build());
export const lexiconSize = () => lex().size;

/* Masculine → feminine sound, from the spelling of the ending.
   [masc. ending, fem. ending, how the IPA changes] */
const FEMININE = [
  ["eux", "euse", ipa => ipa + "z"], ["er", "ère", ipa => ipa.replace(/e$/, "ɛʁ")], ["ier", "ière", ipa => ipa.replace(/e$/, "ɛʁ")],
  ["ien", "ienne", ipa => ipa.replace(/ɛ̃$/, "ɛn")], ["on", "onne", ipa => ipa.replace(/ɔ̃$/, "ɔn")], ["ain", "aine", ipa => ipa.replace(/ɛ̃$/, "ɛn")],
  ["ein", "eine", ipa => ipa.replace(/ɛ̃$/, "ɛn")], ["in", "ine", ipa => ipa.replace(/ɛ̃$/, "in")], ["an", "ane", ipa => ipa.replace(/ɑ̃$/, "an")],
  ["un", "une", ipa => ipa.replace(/œ̃$/, "yn")], ["f", "ve", ipa => ipa.replace(/f$/, "v")], ["c", "que", ipa => ipa], ["g", "gue", ipa => ipa + "ɡ"],
  ["el", "elle", ipa => ipa], ["et", "ette", ipa => ipa.replace(/ɛ$/, "ɛt")], ["ot", "otte", ipa => ipa.replace(/o$/, "ɔt")],
  ["t", "te", ipa => ipa + "t"], ["d", "de", ipa => ipa + "d"], ["s", "se", ipa => ipa + "z"], ["x", "se", ipa => ipa + "z"],
  ["", "e", ipa => ipa],        // ami → amie, aimé → aimée: same sound
];

/** One word (no spaces) → what the dictionary knows, or null */
export function lookup(word) {
  const w = normalizeWord(word);
  const L = lex();
  const hit = L.get(w);
  if (hit) {
    // élèves is a form of élever AND the plural of élève: keep both
    if (hit.src === "forme" && /[sx]$/.test(w)) {
      const base = L.get(w.replace(/[sx]$/, ""));
      if (base && base.pos.some(p => p === "nom" || p === "adjectif")) {
        return { ...hit, pos: [...new Set([...base.pos, ...hit.pos])], lemma: w.replace(/[sx]$/, ""), plural: true };
      }
    }
    return { ...hit, lemma: hit.lemma ?? w };
  }

  // plural: maisons → maison, chevaux → cheval, jeux → jeu
  const plural = [[/aux$/, "al", ipa => ipa.replace(/al$/, "o")], [/x$/, "", i => i], [/s$/, "", i => i]];
  for (const [re, rep, change] of plural) {
    if (!re.test(w) || w.length < 3) continue;
    const base = w.replace(re, rep);
    const b = L.get(base) ?? (base.endsWith("e") ? feminine(base) : null);
    if (b && !(rep === "al" && !b.ipa.endsWith("al"))) {
      return { ...b, ipa: change(b.ipa), src: "forme", lemma: b.lemma ?? base, plural: true };
    }
  }
  return feminine(w);
}

function feminine(w) {
  const L = lex();
  for (const [m, f, change] of FEMININE) {
    if (!w.endsWith(f) || w.length <= f.length + 1) continue;
    const base = w.slice(0, w.length - f.length) + m;
    const b = L.get(base);
    if (b && b.pos.some(p => p === "adjectif" || p === "nom")) {
      return { ...b, ipa: change(b.ipa), src: "forme", lemma: b.lemma ?? base, feminine: true };
    }
  }
  return null;
}
