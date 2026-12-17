/* « À toi » for the verb lessons (except Le verbe être, which has its own MiniEtre):
   one small workbench per lesson, built ONLY on the verbs that lesson teaches.
   A lesson = a tense + its verbs, each verb with a few complements.
   build(cfg, state) → the sentence as blocks (subject, ne, verb, pas, complement…),
   plus its English, the agreement arcs and what to notice (for Le Décomposer).
   Pure functions, no React: MiniVerbe.js draws it.                              */
import { VERBS } from "../verbes";

/* ── the verbs: VERBS (verbes.js) first, then the few extra ones these lessons need ── */
const er = (st, nous = `${st}ons`) => [`${st}e`, `${st}es`, `${st}e`, nous, `${st}ez`, `${st}ent`];
const LOCAL = {
  jouer:    { inf: "jouer",      pres: er("jou"),   pp: "joué",    aux: "avoir" },
  partir:   { inf: "partir",     pres: ["pars", "pars", "part", "partons", "partez", "partent"], pp: "parti", aux: "être" },
  arriver:  { inf: "arriver",    pres: er("arriv"), pp: "arrivé",  aux: "être" },
  rentrer:  { inf: "rentrer",    pres: er("rentr"), pp: "rentré",  aux: "être" },
  boire:    { inf: "boire",      pres: ["bois", "bois", "boit", "buvons", "buvez", "boivent"], pp: "bu", aux: "avoir" },
  acheter:  { inf: "acheter",    pres: ["achète", "achètes", "achète", "achetons", "achetez", "achètent"], pp: "acheté", aux: "avoir" },
  voyager:  { inf: "voyager",    pres: er("voyag", "voyageons"), pp: "voyagé", aux: "avoir" },
  ecouter:  { inf: "écouter",    pres: er("écout"), pp: "écouté",  aux: "avoir" },
  coucher:  { inf: "se coucher", pres: er("couch"), pp: "couché",  aux: "être", refl: true },
  habiller: { inf: "s'habiller", pres: er("habill"), pp: "habillé", aux: "être", refl: true },
  reposer:  { inf: "se reposer", pres: er("repos"), pp: "reposé",  aux: "être", refl: true },
};
function verbOf(key) {
  const l = LOCAL[key];
  if (l) return { ...l, key, bare: l.inf.replace(/^(se |s')/, ""), imp: [l.pres[0], l.pres[3], l.pres[4]] };
  const v = VERBS[key];
  return { key, inf: v.inf[0], bare: v.inf[0].replace(/^se /, ""), pres: v.pres.map(f => f[0]), imp: v.imp?.map(f => f[0]),
           pp: v.pp[0], aux: v.aux, refl: !!v.reflexive };
}

/* ── English: [base, 3rd person, past, past participle] ── */
const EN = {
  parler: ["speak", "speaks", "spoke", "spoken"], habiter: ["live", "lives", "lived", "lived"], aimer: ["like", "likes", "liked", "liked"],
  manger: ["eat", "eats", "ate", "eaten"], travailler: ["work", "works", "worked", "worked"], aller: ["go", "goes", "went", "been"],
  faire: ["do", "does", "did", "done"], prendre: ["take", "takes", "took", "taken"], jouer: ["play", "plays", "played", "played"],
  partir: ["leave", "leaves", "left", "left"], arriver: ["arrive", "arrives", "arrived", "arrived"], rentrer: ["come back", "comes back", "came back", "come back"],
  boire: ["drink", "drinks", "drank", "drunk"], acheter: ["buy", "buys", "bought", "bought"], voyager: ["travel", "travels", "travelled", "travelled"],
  ecouter: ["listen to", "listens to", "listened to", "listened to"], finir: ["finish", "finishes", "finished", "finished"],
  "se lever": ["get up", "gets up", "got up", "got up"], coucher: ["go to bed", "goes to bed", "went to bed", "gone to bed"],
  habiller: ["get dressed", "gets dressed", "got dressed", "got dressed"], reposer: ["rest", "rests", "rested", "rested"],
  venir: ["come", "comes", "came", "come"], avoir: ["have", "has", "had", "had"], etre: ["be", "is", "was", "been"],
};
const HAVE = ["have", "has", "had", "had"], GO = ["go", "goes", "went", "gone"], DO = ["do", "does", "did", "done"], COOK = ["cook", "cooks", "cooked", "cooked"];
const BE = "be";                                     // avoir faim → be hungry

/* ── persons ── */
export const ALL = ["je", "tu", "il", "elle", "nous", "vous", "ils", "elles"];
const IDX = { je: 0, tu: 1, il: 2, elle: 2, nous: 3, vous: 4, ils: 5, elles: 5 };
const REFL = ["me", "te", "se", "nous", "vous", "se"];
export const FIXED = { il: false, elle: true, ils: false, elles: true };      // the pronoun already says the gender
export const PLURAL = p => ["nous", "vous", "ils", "elles"].includes(p);
const WHO = { je: "1re personne", tu: "2e personne", il: "3e personne", elle: "3e personne", nous: "1re pers. du pluriel",
              vous: "2e pers. du pluriel", ils: "3e pers. du pluriel", elles: "3e pers. du pluriel" };
const SUBJ = { je: "I", tu: "you", il: "he", elle: "she", nous: "we", vous: "you", ils: "they", elles: "they" };
const third = p => p === "il" || p === "elle";
const be = p => (p === "je" ? "am" : third(p) ? "is" : "are");
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

/* ── the blocks ── */
const B = (t, role, label, note) => ({ t, role, label, note });
const ELIDE = { je: "j'", ne: "n'", me: "m'", te: "t'", se: "s'", de: "d'" };
const VOWEL = /^[aeiouyhâàéèêîôûœ]/i;                 // h muet in these verbs (habiter, habiller)
function elide(blocks) {
  blocks.forEach((b, i) => {
    const next = blocks[i + 1];
    if (next && ELIDE[b.t] && VOWEL.test(next.t)) { b.note = `${b.t} → ${ELIDE[b.t]} devant une voyelle`; b.t = ELIDE[b.t]; }
  });
  return blocks;
}
export const joinBlocks = blocks => blocks.map((b, i) => b.t + (b.t.endsWith("'") || i === blocks.length - 1 ? "" : " ")).join("");

const TENSE_FR = { present: "présent", futur: "futur proche", recent: "passé récent", pc: "passé composé", imp: "impératif" };
const tail = (comp, neg) => (neg && comp.negFr) || comp.fr;
const tailEn = (comp, neg) => (neg && comp.negEn) || comp.en;

/* ── a verb in one of the lesson's tenses ── */
function verbSentence(cfg, st, verbEntry, comp) {
  const v = verbOf(verbEntry.v), p = st.person, i = IDX[p], neg = st.neg && cfg.neg, tense = cfg.tense;
  const out = [], agree = [];
  let conj = -1;                                                  // the block that agrees with the subject
  const subj = () => out.push(B(p, "subj", "sujet", WHO[p]));
  const NE = () => neg && out.push(B("ne", "neg", "négation"));
  const PAS = () => neg && out.push(B("pas", "neg", "négation"));
  const refl = (label = "pronom réfléchi") => v.refl && out.push(B(REFL[i], "subj", label, `${p} → ${REFL[i]}`));

  if (tense === "imp") {
    const k = { tu: 0, nous: 1, vous: 2 }[p];
    conj = out.push(B(v.imp[k], "verb", `${v.inf} · impératif`, `pour ${p}, sans sujet`)) - 1;
  } else {
    subj();
    if (tense === "present") { NE(); refl(); conj = out.push(B(v.pres[i], "verb", `${v.inf} · présent`, `${v.inf} · ${p}`)) - 1; PAS(); }
    if (tense === "futur") {
      NE(); conj = out.push(B(VERBS.aller.pres[i][0], "verb", "aller · présent", `aller · ${p}`)) - 1; PAS();
      refl(); out.push(B(v.bare, "verb", "infinitif", "ne change pas"));
    }
    if (tense === "recent") {
      conj = out.push(B(VERBS.venir.pres[i][0], "verb", "venir · présent", `venir · ${p}`)) - 1;
      out.push(B("de", "art", "de")); refl(); out.push(B(v.bare, "verb", "infinitif", "ne change pas"));
    }
    if (tense === "pc") {
      const etre = v.aux === "être";
      NE(); conj = out.push(B((etre ? VERBS.etre : VERBS.avoir).pres[i][0], "verb", `${etre ? "être" : "avoir"} · présent`, "auxiliaire")) - 1; PAS();
      if (etre) {
        const g = FIXED[p] ?? st.fem, pl = PLURAL(p);
        const pp = v.pp + (g ? "e" : "") + (pl ? "s" : "");
        const k = out.push(B(pp, "attr", "participe passé", `${g ? "féminin" : "masculin"}${pl ? " pluriel" : ""}`)) - 1;
        agree.push({ from: 0, to: k, label: `${g ? "féminin" : "masculin"}${pl ? " pluriel" : ""} → ${pp}` });
      } else out.push(B(v.pp, "verb", "participe passé", "ne s'accorde pas"));
    }
  }
  if (tail(comp, neg)) out.push(B(tail(comp, neg), "attr", "complément"));
  elide(out);
  if (tense !== "imp") {
    agree.unshift({ from: 0, to: conj, label: `${p} → ${out[conj].t}` });
    const r = out.findIndex(b => b.label === "pronom réfléchi");
    if (r >= 0) agree.push({ from: 0, to: r, label: `${p} → ${out[r].t}` });
  }

  // English
  const E = comp.E || EN[verbEntry.v] || EN[v.key];
  const t = tailEn(comp, neg), T = t ? ` ${t}` : "";
  let en;
  if (tense === "imp") en = `${p === "nous" ? "Let's " : ""}${p === "nous" ? E[0] : cap(E[0])}${T}!`;
  else {
    const S = SUBJ[p];
    let vEn;
    if (E === BE) vEn = `${be(p)}${neg ? " not" : ""}`;
    else if (tense === "present") vEn = neg ? `${third(p) ? "doesn't" : "don't"} ${E[0]}` : third(p) ? E[1] : E[0];
    else if (tense === "futur") vEn = `${be(p)}${neg ? " not" : ""} going to ${E[0]}`;
    else if (tense === "recent") vEn = `${third(p) ? "has" : "have"} just ${E[3]}`;
    else vEn = neg ? `didn't ${E[0]}` : E[2];
    en = `${cap(S)} ${vEn}${T}.`;
  }
  return { blocks: out, agree, en, v, form: out[conj].t, tense };
}

/* ── venir de / habiter à · en · au: the preposition follows the place ── */
const PREP = { venir: { ville: "de", f: "de", m: "du", pl: "des" }, habiter: { ville: "à", f: "en", m: "au", pl: "aux" } };
const NAME_EN = { ville: "a city", f: "a feminine country", m: "a masculine country", pl: "a plural country" };
const KIND = { ville: "une ville", f: "un pays féminin", m: "un pays masculin", pl: "un pays pluriel" };
function venirSentence(cfg, st, verbEntry, place) {
  const v = verbOf(verbEntry.v), p = st.person, i = IDX[p];
  const prep = PREP[verbEntry.v][place.kind];
  const out = elide([B(p, "subj", "sujet", WHO[p]), B(v.pres[i], "verb", `${v.inf} · présent`, `${v.inf} · ${p}`),
                     B(prep, "art", "préposition", KIND[place.kind]), B(place.fr, "attr", "lieu")]);
  const E = EN[verbEntry.v];
  const en = `${cap(SUBJ[p])} ${third(p) ? E[1] : E[0]} ${verbEntry.v === "venir" ? "from" : "in"} ${place.en}.`;
  return { blocks: out, agree: [{ from: 0, to: 1, label: `${p} → ${out[1].t}` }], en, v, form: out[1].t, place };
}

/* ── pouvoir, vouloir, devoir, savoir + infinitive ── */
const MODAL_EN = {
  pouvoir: (p, n) => (n ? "can't" : "can"),
  vouloir: (p, n) => (n ? `${third(p) ? "doesn't" : "don't"} want to` : `${third(p) ? "wants" : "want"} to`),
  devoir:  (p, n) => (n ? "mustn't" : `${third(p) ? "has" : "have"} to`),
  savoir:  (p, n) => (n ? `${third(p) ? "doesn't" : "don't"} know how to` : `${third(p) ? "knows" : "know"} how to`),
};
function modalSentence(cfg, st, verbEntry, comp) {
  const v = verbOf(verbEntry.v), p = st.person, i = IDX[p], neg = st.neg;
  const out = [B(p, "subj", "sujet", WHO[p])];
  if (neg) out.push(B("ne", "neg", "négation"));
  const conj = out.push(B(v.pres[i], "verb", `${v.inf} · présent`, `${v.inf} · ${p}`)) - 1;
  if (neg) out.push(B("pas", "neg", "négation"));
  out.push(B(comp.inf, "verb", "infinitif", "ne change pas"));
  const rest = tail(comp, neg);
  if (rest) out.push(B(rest, "attr", "complément"));
  elide(out);
  const en = `${cap(SUBJ[p])} ${MODAL_EN[verbEntry.v](p, neg)} ${tailEn(comp, neg)}.`;
  return { blocks: out, agree: [{ from: 0, to: conj, label: `${p} → ${out[conj].t}` }], en, v, form: out[conj].t };
}

/* ── il faut + infinitive: no subject to choose ── */
function fautSentence(cfg, st, verbEntry, comp) {
  const neg = !!comp.neg;                                         // each rule is either il faut or il ne faut pas
  const out = [B("il", "subj", "sujet", "impersonnel : ne change jamais")];
  if (neg) out.push(B("ne", "neg", "négation"));
  out.push(B("faut", "verb", "falloir · présent", "une seule forme"));
  if (neg) out.push(B("pas", "neg", "négation"));
  out.push(B(comp.inf, "verb", "infinitif"));
  if (comp.fr) out.push(B(comp.fr, "attr", "complément"));
  elide(out);
  const en = `You ${neg ? "mustn't" : "have to"} ${comp.en}.`;
  return { blocks: out, agree: [], en, form: "faut" };
}

/* ── the lessons ── */
const c = (fr, en, more) => ({ fr, en, ...more });
export const A_TOI = {
  avoir: {
    tense: "present", hint: "Change the subject or what you have, and watch avoir follow.",
    verbs: [{ v: "avoir", comps: [
      c("un chat", "a cat", { cat: "possession", E: HAVE }), c("deux enfants", "two children", { cat: "possession", E: HAVE }),
      c("trente ans", "thirty", { cat: "âge", E: BE }), c("faim", "hungry", { cat: "faim · soif", E: BE }), c("soif", "thirsty", { cat: "faim · soif", E: BE }),
      c("froid", "cold", { cat: "froid · chaud", E: BE }), c("chaud", "hot", { cat: "froid · chaud", E: BE }),
    ] }],
    heard: ({ p, comp }) => [
      p === "je" && "je becomes j' before a vowel: j'ai [ʒe].",
      (p === "tu" || third(p)) && "tu as and il a sound the same [a]: only the pronoun tells them apart.",
      (p === "nous" || p === "vous") && `The pronoun links with a [z]: ${p}‿${p === "nous" ? "avons [nu.z‿a.vɔ̃]" : "avez [vu.z‿a.ve]"}.`,
      (p === "ils" || p === "elles") && `${p}‿ont [${p === "ils" ? "il" : "ɛl"}.z‿ɔ̃]: that [z] is the only thing that tells it from ${p} sont (être).`,
      comp.E === BE && `English says I AM ${comp.en}; French HAS it: avoir ${comp.fr}.`,
    ] },
  "verbes-er": {
    tense: "present", hint: "Pick a subject and an -er verb: the stem stays, the ending follows the subject.",
    verbs: [
      { v: "parler", comps: [c("français", "French"), c("anglais", "English")] },
      { v: "habiter", comps: [c("à Ottawa", "in Ottawa"), c("à Montréal", "in Montreal")] },
      { v: "aimer", comps: [c("le thé", "tea"), c("la musique", "music")] },
      { v: "manger", comps: [c("à midi", "at noon"), c("une pomme", "an apple")] },
      { v: "travailler", comps: [c("à la maison", "at home"), c("le lundi", "on Mondays")] },
    ],
    heard: ({ p, v }) => {
      const i = IDX[p];
      return [
        [0, 1, 2, 5].includes(i) && `je ${v.pres[0]}, tu ${v.pres[1]}, il ${v.pres[2]}, ils ${v.pres[5]}: four spellings, one sound. The ending is silent.`,
        i === 3 && "-ons is heard [ɔ̃].",
        i === 3 && v.key === "manger" && "The e in mangeons keeps the g soft [ʒ].",
        i === 4 && "-ez is heard [e], like the infinitive.",
        VOWEL.test(v.inf) && p === "je" && `je → j' before a vowel or a silent h: j'${v.pres[0]}.`,
        VOWEL.test(v.inf) && PLURAL(p) && p !== "nous" && p !== "vous" && `Liaison: ${p}‿${v.pres[5]}, with a [z].`,
        VOWEL.test(v.inf) && (p === "nous" || p === "vous") && `Liaison: ${p}‿${v.pres[i]}, with a [z].`,
      ];
    } },
  "aller-faire-prendre": {
    tense: "present", hint: "Three irregular verbs: switch between them and watch each form change.",
    verbs: [
      { v: "aller", comps: [c("au cinéma", "to the cinema"), c("à Paris", "to Paris"), c("chez Mati", "to Mati's")] },
      { v: "faire", comps: [c("du sport", "sports"), c("la cuisine", "", { E: COOK }), c("une promenade", "for a walk", { E: GO })] },
      { v: "prendre", comps: [c("le métro", "the metro"), c("le bus", "the bus"), c("un café", "a coffee", { E: HAVE })] },
    ],
    heard: ({ p, v }) => {
      const i = IDX[p];
      const k = v.key;
      return [
        k === "aller" && [0, 1, 2].includes(i) && "vais [vɛ], vas and va [va]: short forms you'll use all the time (they also build the futur proche).",
        k === "aller" && i === 5 && "ils vont [vɔ̃]: no -ent here.",
        k === "aller" && (i === 3 || i === 4) && `${p}‿${v.pres[i]}: the pronoun links with a [z], and the stem goes back to all-.`,
        k === "faire" && [0, 1, 2].includes(i) && "fais, fais, fait all sound [fɛ].",
        k === "faire" && i === 3 && "faisons is said [fə.zɔ̃], not [fɛ.zɔ̃].",
        k === "faire" && i === 4 && "vous faites, never *faisez*.",
        k === "faire" && i === 5 && "ils font [fɔ̃].",
        k === "prendre" && [0, 1, 2].includes(i) && "The d is silent: prends, prend [pʁɑ̃].",
        k === "prendre" && (i === 3 || i === 4) && "The d disappears: prenons [pʁə.nɔ̃], prenez [pʁə.ne].",
        k === "prendre" && i === 5 && "prennent [pʁɛn]: double n, and you hear it.",
      ];
    } },
  venir: {
    kind: "venir", hint: "Pick venir or habiter and a place: the little word in between changes with the place.",
    verbs: [{ v: "venir" }, { v: "habiter" }],
    places: [
      { fr: "Ottawa", en: "Ottawa", kind: "ville" }, { fr: "Santiago", en: "Santiago", kind: "ville" },
      { fr: "France", en: "France", kind: "f" }, { fr: "Italie", en: "Italy", kind: "f" },
      { fr: "Canada", en: "Canada", kind: "m" }, { fr: "Chili", en: "Chile", kind: "m" }, { fr: "Mexique", en: "Mexico", kind: "m" },
      { fr: "États-Unis", en: "the United States", kind: "pl" },
    ],
    heard: ({ p, v, place }) => {
      const de = PREP.venir[place.kind], a = PREP.habiter[place.kind];
      const d = VOWEL.test(place.fr) && de === "de" ? "d'" : `${de} `;
      return [
        `${place.fr} is ${NAME_EN[place.kind]}: je viens ${d}${place.fr}, j'habite ${a} ${place.fr}.`,
        v.key === "venir" && (p === "ils" || p === "elles") && "viennent [vjɛn]: the n is heard in the plural, not in viens [vjɛ̃].",
        v.key === "habiter" && p === "je" && "The h is silent: je → j'habite.",
      ];
    } },
  imperatif: {
    tense: "imp", persons: ["tu", "nous", "vous"], end: " !", hint: "Give an order or a suggestion: pick who you're talking to and the verb.",
    verbs: [
      { v: "prendre", comps: [c("le métro", "the metro")] },
      { v: "ecouter", comps: [c("la radio", "the radio")] },
      { v: "aller", comps: [c("au parc", "to the park")] },
      { v: "parler", comps: [c("plus lentement", "more slowly")] },
      { v: "faire", comps: [c("attention", "careful", { E: ["be"] })] },
      { v: "etre", comps: [c("à l'heure", "on time")] },
    ],
    heard: ({ p, v }) => [
      "No subject: the verb alone gives the order.",
      p === "nous" && "With nous it means let's.",
      p === "tu" && /er$/.test(v.inf) && v.key !== "aller" && `-er verbs drop the s for tu: tu ${v.pres[1]} → ${cap(v.imp[0])} !`,
      p === "tu" && v.key === "aller" && "Va, without s (but vas-y [va.zi] before y).",
      v.key === "etre" && "être has its own forms: sois, soyons, soyez [swa], [swa.jɔ̃], [swa.je].",
    ] },
  "passe-recent": {
    tense: "recent", hint: "Something that just happened: change the subject and the verb, and watch only venir move.",
    verbs: [
      { v: "manger", comps: [c("une crêpe", "a crêpe")] },
      { v: "finir", comps: [c("le travail", "work")] },
      { v: "arriver", comps: [c("à la gare", "at the station")] },
      { v: "acheter", comps: [c("un livre", "a book")] },
      { v: "rentrer", comps: [c("à la maison", "home")] },
      { v: "prendre", comps: [c("un café", "a coffee", { E: HAVE })] },
    ],
    heard: ({ v }) => [
      "Only venir changes with the subject; the infinitive never does.",
      VOWEL.test(v.inf) && `de → d' before a vowel: d'${v.inf} [d${v.key === "arriver" ? "a.ʁi.ve" : "aʃ.te"}].`,
    ] },
  pronominaux: {
    tense: "present", neg: true, hint: "Daily routine: change the subject and watch the second pronoun follow it.",
    verbs: [
      { v: "se lever", comps: [c("tôt", "early"), c("à sept heures", "at seven")] },
      { v: "coucher", comps: [c("tard", "late"), c("à onze heures", "at eleven")] },
      { v: "habiller", comps: [c("vite", "quickly")] },
      { v: "reposer", comps: [c("le dimanche", "on Sundays")] },
    ],
    heard: ({ p, v, neg }) => [
      `The reflexive pronoun follows the subject: ${p} → ${REFL[IDX[p]]}.`,
      VOWEL.test(v.bare) && ["je", "tu", "il", "elle", "ils", "elles"].includes(p) && `me, te, se → m', t', s' before a vowel: ${REFL[IDX[p]][0]}'${v.pres[IDX[p]]}.`,
      neg && "ne … pas wraps the pronoun AND the verb: je ne me lève pas.",
    ] },
  "futur-proche": {
    tense: "futur", neg: true, hint: "Plans: change the subject, the verb, or make it negative.",
    verbs: [
      { v: "jouer", comps: [c("au tennis", "tennis")] },
      { v: "faire", comps: [c("du sport", "sports", { negFr: "de sport" }), c("la cuisine", "", { E: COOK })] },
      { v: "partir", comps: [c("en vacances", "on vacation", { E: GO })] },
      { v: "manger", comps: [c("au restaurant", "at the restaurant")] },
      { v: "voyager", comps: [c("au Chili", "to Chile")] },
    ],
    heard: ({ neg }) => [
      "Only aller changes with the subject; the infinitive never does.",
      neg && "ne … pas wraps aller, not the infinitive: je ne vais pas partir.",
      neg && "After a negation, du / de la / un become de: je ne vais pas faire de sport.",
    ] },
  modaux: {
    kind: "modal", neg: true, hint: "Can, want, must, know how: pick a verb and an infinitive, then try the negative.",
    verbs: [
      { v: "pouvoir", comps: [c("ce soir", "come tonight", { inf: "venir" }), c("maintenant", "leave now", { inf: "partir" })] },
      { v: "vouloir", comps: [c("un café", "have a coffee", { inf: "prendre", negFr: "de café", negEn: "have coffee" }), c("en vacances", "go on vacation", { inf: "partir" })] },
      { v: "devoir", comps: [c("demain", "work tomorrow", { inf: "travailler" }), c("maintenant", "leave now", { inf: "partir" })] },
      { v: "savoir", comps: [c("", "swim", { inf: "nager" }), c("", "cook", { inf: "cuisiner" }), c("espagnol", "speak Spanish", { inf: "parler" })] },
    ],
    heard: ({ v, neg }) => [
      "Only the modal changes; the infinitive after it stays as it is.",
      neg && "ne … pas wraps the modal, not the infinitive.",
      v.key === "savoir" && "savoir = a skill you've learned (je sais nager); pouvoir = able right now.",
      v.key === "devoir" && neg && "je ne dois pas = I mustn't, not I don't have to.",
    ] },
  "il-faut": {
    kind: "faut", hint: "What's necessary, or forbidden: pick a rule and watch il faut stay the same.",
    verbs: [{ v: "falloir", comps: [
      c("", "book", { inf: "réserver", cat: "il faut" }), c("un casque", "wear a helmet", { inf: "porter", cat: "il faut" }),
      c("à l'heure", "arrive on time", { inf: "arriver", cat: "il faut" }), c("français en classe", "speak French in class", { inf: "parler", cat: "il faut" }),
      c("ici", "run here", { inf: "courir", cat: "il ne faut pas", neg: true }), c("ici", "smoke here", { inf: "fumer", cat: "il ne faut pas", neg: true }),
      c("en classe", "eat in class", { inf: "manger", cat: "il ne faut pas", neg: true }),
    ] }],
    heard: ({ comp }) => [
      "il is impersonal: it never changes, whoever you mean. faut is said [fo].",
      comp.neg && "il ne faut pas = you MUSTN'T (forbidden), not you don't have to.",
    ] },
  "pc-avoir": {
    tense: "pc", neg: true, hint: "Tell what happened: change the subject and the verb, then try the negative.",
    verbs: [
      { v: "manger", comps: [c("une crêpe", "a crêpe", { negFr: "de crêpe" })] },
      { v: "finir", comps: [c("le livre", "the book")] },
      { v: "faire", comps: [c("la vaisselle", "the dishes")] },
      { v: "prendre", comps: [c("le train", "the train")] },
      { v: "boire", comps: [c("un café", "a coffee", { negFr: "de café", negEn: "any coffee" })] },
      { v: "acheter", comps: [c("des fruits", "some fruit", { negFr: "de fruits", negEn: "any fruit" })] },
    ],
    heard: ({ v, neg, comp }) => [
      "avoir changes with the subject; the participle never agrees here.",
      ["faire", "prendre", "boire"].includes(v.key) && `${v.inf} → ${v.pp}: an irregular participle to learn.`,
      v.key === "manger" && "mangé, manger and mangez all sound [mɑ̃.ʒe]: avoir is what tells you it's the past.",
      neg && "ne … pas wraps avoir: je n'ai pas mangé.",
      neg && comp.negFr && "After a negation, un / une / des become de: je n'ai pas bu de café."
    ] },
  "pc-etre": {
    tense: "pc", agree: true, hint: "Movement verbs take être: change the subject and watch the participle agree.",
    verbs: [
      { v: "aller", comps: [c("au cinéma", "to the cinema")] },
      { v: "venir", comps: [c("au Canada", "to Canada")] },
      { v: "arriver", comps: [c("hier", "yesterday")] },
      { v: "partir", comps: [c("tôt", "early")] },
      { v: "rentrer", comps: [c("à la maison", "home")] },
    ],
    heard: ({ p, fem }) => {
      const g = FIXED[p] ?? fem, pl = PLURAL(p);
      return [
        !g && !pl ? "Masculine singular: the participle as it is." : `The participle agrees with the subject: ${[g && "+ e (feminine)", pl && "+ s (plural)"].filter(Boolean).join(", ")}.`,
        (g || pl) && "You see the agreement, you don't hear it: allé, allée, allés, allées all sound [a.le].",
        p === "vous" && "vous for ONE person (politeness) takes no s: vous êtes allée.",
      ];
    } },
};

/* the sentence for a state: { blocks, agree, en, text, say, heard } */
export function build(id, st) {
  const cfg = A_TOI[id];
  const verbEntry = cfg.verbs[st.vi] || cfg.verbs[0];
  const kind = cfg.kind || "verb";
  const pick = kind === "venir" ? cfg.places[st.ci] || cfg.places[0] : (verbEntry.comps[st.ci] || verbEntry.comps[0]);
  const r = kind === "venir" ? venirSentence(cfg, st, verbEntry, pick)
          : kind === "modal" ? modalSentence(cfg, st, verbEntry, pick)
          : kind === "faut" ? fautSentence(cfg, st, verbEntry, pick)
          : verbSentence(cfg, st, verbEntry, pick);
  r.blocks[0].t = cap(r.blocks[0].t);
  const say = joinBlocks(r.blocks);
  const heard = (cfg.heard ? cfg.heard({ p: st.person, v: r.v, comp: pick, neg: st.neg && cfg.neg, fem: st.fem, place: r.place }) : [])
    .filter(Boolean).join(" ");
  return { ...r, say, text: say + (cfg.end || "."), heard };
}

/* the verbs and complements as chips */
export const verbLabel = (id, entry) => (A_TOI[id].kind === "faut" ? "" : verbOf(entry.v).inf);
export function compLabels(id, vi) {
  const cfg = A_TOI[id];
  if (cfg.kind === "venir") return cfg.places.map(p => ({ label: p.fr, cat: null }));
  return (cfg.verbs[vi] || cfg.verbs[0]).comps.map(x => ({ label: x.inf ? [x.inf, x.fr].filter(Boolean).join(" ") : x.fr, cat: x.cat || null }));
}
