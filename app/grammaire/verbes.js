/* Grammaire · verbs of Odyssée A1, conjugated by hand.
   Each form: [written, IPA of the verb alone]. The pronoun's IPA and the
   liaison / enchaînement / élision are added by withPronoun(), so every
   table stays short and the rules live in one place.
   Persons: 0 je · 1 tu · 2 il/elle/on · 3 nous · 4 vous · 5 ils/elles     */

export const PERSONS = [
  { id: "je",    t: "je",    ipa: "ʒə", form: 0 },
  { id: "tu",    t: "tu",    ipa: "ty", form: 1 },
  { id: "il",    t: "il",    ipa: "il", form: 2 },
  { id: "elle",  t: "elle",  ipa: "ɛl", form: 2, f: true },
  { id: "nous",  t: "nous",  ipa: "nu", form: 3 },
  { id: "vous",  t: "vous",  ipa: "vu", form: 4 },
  { id: "ils",   t: "ils",   ipa: "il", form: 5 },
  { id: "elles", t: "elles", ipa: "ɛl", form: 5, f: true },
];
// the 6 grammatical persons of a table (il/elle and ils/elles share a form)
export const SIX = ["je", "tu", "il", "nous", "vous", "ils"];
export const SIX_LABEL = ["je", "tu", "il / elle", "nous", "vous", "ils / elles"];

const REFLEXIVE = [["me", "mə"], ["te", "tə"], ["se", "sə"], ["nous", "nu"], ["vous", "vu"], ["se", "sə"]];

export const VERBS = {
  parler:   { inf: ["parler", "paʁ.le"], en: "to speak", group: "-er", aux: "avoir", pp: ["parlé", "paʁ.le"],
              pres: [["parle", "paʁl"], ["parles", "paʁl"], ["parle", "paʁl"], ["parlons", "paʁ.lɔ̃"], ["parlez", "paʁ.le"], ["parlent", "paʁl"]],
              imp: [["parle", "paʁl"], ["parlons", "paʁ.lɔ̃"], ["parlez", "paʁ.le"]] },
  travailler: { inf: ["travailler", "tʁa.va.je"], en: "to work", group: "-er", aux: "avoir", pp: ["travaillé", "tʁa.va.je"],
              pres: [["travaille", "tʁa.vaj"], ["travailles", "tʁa.vaj"], ["travaille", "tʁa.vaj"], ["travaillons", "tʁa.va.jɔ̃"], ["travaillez", "tʁa.va.je"], ["travaillent", "tʁa.vaj"]],
              imp: [["travaille", "tʁa.vaj"], ["travaillons", "tʁa.va.jɔ̃"], ["travaillez", "tʁa.va.je"]] },
  aimer:    { inf: ["aimer", "ɛ.me"], en: "to like, to love", group: "-er", aux: "avoir", pp: ["aimé", "ɛ.me"],
              pres: [["aime", "ɛm"], ["aimes", "ɛm"], ["aime", "ɛm"], ["aimons", "ɛ.mɔ̃"], ["aimez", "ɛ.me"], ["aiment", "ɛm"]],
              imp: [["aime", "ɛm"], ["aimons", "ɛ.mɔ̃"], ["aimez", "ɛ.me"]] },
  habiter:  { inf: ["habiter", "a.bi.te"], en: "to live", group: "-er", aux: "avoir", pp: ["habité", "a.bi.te"],
              pres: [["habite", "a.bit"], ["habites", "a.bit"], ["habite", "a.bit"], ["habitons", "a.bi.tɔ̃"], ["habitez", "a.bi.te"], ["habitent", "a.bit"]],
              imp: [["habite", "a.bit"], ["habitons", "a.bi.tɔ̃"], ["habitez", "a.bi.te"]] },
  manger:   { inf: ["manger", "mɑ̃.ʒe"], en: "to eat", group: "-er", aux: "avoir", pp: ["mangé", "mɑ̃.ʒe"],
              pres: [["mange", "mɑ̃ʒ"], ["manges", "mɑ̃ʒ"], ["mange", "mɑ̃ʒ"], ["mangeons", "mɑ̃.ʒɔ̃"], ["mangez", "mɑ̃.ʒe"], ["mangent", "mɑ̃ʒ"]],
              imp: [["mange", "mɑ̃ʒ"], ["mangeons", "mɑ̃.ʒɔ̃"], ["mangez", "mɑ̃.ʒe"]] },
  finir:    { inf: ["finir", "fi.niʁ"], en: "to finish", group: "-ir", aux: "avoir", pp: ["fini", "fi.ni"],
              pres: [["finis", "fi.ni"], ["finis", "fi.ni"], ["finit", "fi.ni"], ["finissons", "fi.ni.sɔ̃"], ["finissez", "fi.ni.se"], ["finissent", "fi.nis"]],
              imp: [["finis", "fi.ni"], ["finissons", "fi.ni.sɔ̃"], ["finissez", "fi.ni.se"]] },
  etre:     { inf: ["être", "ɛtʁ"], en: "to be", group: "irrégulier", aux: "avoir", pp: ["été", "e.te"],
              pres: [["suis", "sɥi"], ["es", "ɛ"], ["est", "ɛ"], ["sommes", "sɔm"], ["êtes", "ɛt"], ["sont", "sɔ̃"]],
              imp: [["sois", "swa"], ["soyons", "swa.jɔ̃"], ["soyez", "swa.je"]] },
  avoir:    { inf: ["avoir", "a.vwaʁ"], en: "to have", group: "irrégulier", aux: "avoir", pp: ["eu", "y"],
              pres: [["ai", "e"], ["as", "a"], ["a", "a"], ["avons", "a.vɔ̃"], ["avez", "a.ve"], ["ont", "ɔ̃"]],
              imp: [["aie", "ɛ"], ["ayons", "ɛ.jɔ̃"], ["ayez", "ɛ.je"]] },
  aller:    { inf: ["aller", "a.le"], en: "to go", group: "irrégulier", aux: "être", pp: ["allé", "a.le"],
              pres: [["vais", "vɛ"], ["vas", "va"], ["va", "va"], ["allons", "a.lɔ̃"], ["allez", "a.le"], ["vont", "vɔ̃"]],
              imp: [["va", "va"], ["allons", "a.lɔ̃"], ["allez", "a.le"]] },
  faire:    { inf: ["faire", "fɛʁ"], en: "to do, to make", group: "irrégulier", aux: "avoir", pp: ["fait", "fɛ"],
              pres: [["fais", "fɛ"], ["fais", "fɛ"], ["fait", "fɛ"], ["faisons", "fə.zɔ̃"], ["faites", "fɛt"], ["font", "fɔ̃"]],
              imp: [["fais", "fɛ"], ["faisons", "fə.zɔ̃"], ["faites", "fɛt"]] },
  prendre:  { inf: ["prendre", "pʁɑ̃dʁ"], en: "to take", group: "irrégulier", aux: "avoir", pp: ["pris", "pʁi"],
              pres: [["prends", "pʁɑ̃"], ["prends", "pʁɑ̃"], ["prend", "pʁɑ̃"], ["prenons", "pʁə.nɔ̃"], ["prenez", "pʁə.ne"], ["prennent", "pʁɛn"]],
              imp: [["prends", "pʁɑ̃"], ["prenons", "pʁə.nɔ̃"], ["prenez", "pʁə.ne"]] },
  venir:    { inf: ["venir", "və.niʁ"], en: "to come", group: "irrégulier", aux: "être", pp: ["venu", "və.ny"],
              pres: [["viens", "vjɛ̃"], ["viens", "vjɛ̃"], ["vient", "vjɛ̃"], ["venons", "və.nɔ̃"], ["venez", "və.ne"], ["viennent", "vjɛn"]],
              imp: [["viens", "vjɛ̃"], ["venons", "və.nɔ̃"], ["venez", "və.ne"]] },
  pouvoir:  { inf: ["pouvoir", "pu.vwaʁ"], en: "can, to be able to", group: "modal", aux: "avoir", pp: ["pu", "py"],
              pres: [["peux", "pø"], ["peux", "pø"], ["peut", "pø"], ["pouvons", "pu.vɔ̃"], ["pouvez", "pu.ve"], ["peuvent", "pœv"]], imp: null },
  vouloir:  { inf: ["vouloir", "vu.lwaʁ"], en: "to want", group: "modal", aux: "avoir", pp: ["voulu", "vu.ly"],
              pres: [["veux", "vø"], ["veux", "vø"], ["veut", "vø"], ["voulons", "vu.lɔ̃"], ["voulez", "vu.le"], ["veulent", "vœl"]], imp: null },
  devoir:   { inf: ["devoir", "də.vwaʁ"], en: "must, to have to", group: "modal", aux: "avoir", pp: ["dû", "dy"],
              pres: [["dois", "dwa"], ["dois", "dwa"], ["doit", "dwa"], ["devons", "də.vɔ̃"], ["devez", "də.ve"], ["doivent", "dwav"]], imp: null },
  savoir:   { inf: ["savoir", "sa.vwaʁ"], en: "to know", group: "modal", aux: "avoir", pp: ["su", "sy"],
              pres: [["sais", "sɛ"], ["sais", "sɛ"], ["sait", "sɛ"], ["savons", "sa.vɔ̃"], ["savez", "sa.ve"], ["savent", "sav"]],
              imp: [["sache", "saʃ"], ["sachons", "sa.ʃɔ̃"], ["sachez", "sa.ʃe"]] },
  "se lever": { inf: ["se lever", "sə lə.ve"], en: "to get up", group: "pronominal", aux: "être", pp: ["levé", "lə.ve"], reflexive: true,
              pres: [["lève", "lɛv"], ["lèves", "lɛv"], ["lève", "lɛv"], ["levons", "lə.vɔ̃"], ["levez", "lə.ve"], ["lèvent", "lɛv"]],
              imp: [["lève-toi", "lɛv.twa"], ["levons-nous", "lə.vɔ̃.nu"], ["levez-vous", "lə.ve.vu"]] },
};

export const VERB_GROUPS = [
  ["-er", "Réguliers en \u2011er"], ["-ir", "En \u2011ir"], ["irrégulier", "Irréguliers"], ["modal", "Modaux"], ["pronominal", "Pronominaux"],
];

const VOWEL_IPA = /^[aeiouyɛɔœøəɑ]/;
const VOWEL_WRITTEN = /^[aeiouyhâàéèêëîïôûù]/i;      // h muet in these verbs (habiter)
export const startsVowel = (w, ipa) => VOWEL_WRITTEN.test(w) && VOWEL_IPA.test(ipa);

/** pronoun + verb form → { w, ipa }, with élision (j'), liaison (nous‿avons) and enchaînement (il⁀a) */
export function withPronoun(personId, [vw, vipa]) {
  const p = PERSONS.find(x => x.id === personId);
  const v = startsVowel(vw, vipa);
  if (p.id === "je") return v ? { w: `j'${vw}`, ipa: `ʒ${vipa}` } : { w: `je ${vw}`, ipa: `ʒə ${vipa}` };
  if (!v) return { w: `${p.t} ${vw}`, ipa: `${p.ipa} ${vipa}` };
  if (p.id === "il") return { w: `il ${vw}`, ipa: `i.l⁀${vipa}` };
  if (p.id === "elle") return { w: `elle ${vw}`, ipa: `ɛ.l⁀${vipa}` };
  if (p.id === "tu") return { w: `tu ${vw}`, ipa: `ty ${vipa}` };      // tu: no link
  return { w: `${p.t} ${vw}`, ipa: `${p.ipa}.z‿${vipa}` };              // nous‿avons, vous‿êtes, ils‿ont, elles‿aiment
}

/* past participle agreeing with the subject (passé composé with être) */
export function agree([w, ipa], personId, fem) {
  const plural = ["nous", "vous", "ils", "elles"].includes(personId);
  const f = fem || personId === "elle" || personId === "elles";
  return [w + (f ? "e" : "") + (plural ? "s" : ""), ipa];               // allé · allée · allés · allées: one sound
}

/** a full conjugated form for a person and a tense → { w, ipa, parts } (parts: the pieces, for colouring) */
export function conjugate(key, personId, tense, { fem = false } = {}) {
  const verb = VERBS[key];
  const i = PERSONS.find(x => x.id === personId).form;
  const refl = verb.reflexive ? REFLEXIVE[i] : null;
  const withRefl = form => (refl ? [`${refl[0]} ${form[0]}`, `${refl[1]} ${form[1]}`] : form);
  if (tense === "present") {
    const f = withRefl(verb.pres[i]);
    return { ...withPronoun(personId, f), parts: [{ t: verb.pres[i][0], role: "verb" }] };
  }
  if (tense === "futur") {
    const a = withPronoun(personId, VERBS.aller.pres[i]);
    const inf = refl ? [`${refl[0]} ${verb.inf[0].replace(/^se /, "")}`, `${refl[1]} ${verb.inf[1].replace(/^sə /, "")}`] : verb.inf;
    return { w: `${a.w} ${inf[0]}`, ipa: `${a.ipa} ${inf[1]}`, parts: [{ t: VERBS.aller.pres[i][0], role: "aux" }, { t: inf[0], role: "inf" }] };
  }
  if (tense === "recent") {
    const a = withPronoun(personId, VERBS.venir.pres[i]);
    const inf = refl ? [`${refl[0]} ${verb.inf[0].replace(/^se /, "")}`, `${refl[1]} ${verb.inf[1].replace(/^sə /, "")}`] : verb.inf;
    const vowel = !refl && startsVowel(inf[0], inf[1]);
    const de = vowel ? ["d'", "d"] : ["de", "də "];
    return { w: `${a.w} ${de[0]}${vowel ? "" : " "}${inf[0]}`, ipa: `${a.ipa} ${de[1]}${inf[1]}`,
             parts: [{ t: VERBS.venir.pres[i][0], role: "aux" }, { t: de[0], role: "de" }, { t: inf[0], role: "inf" }] };
  }
  if (tense === "pc") {
    const auxVerb = VERBS[verb.aux === "être" ? "etre" : verb.aux];
    let auxForm = auxVerb.pres[i];
    // me suis, but t'es / s'est: the reflexive pronoun elides before a vowel
    if (refl) auxForm = [`${refl[0]} ${auxForm[0]}`, `${refl[1]} ${auxForm[1]}`];
    if (refl && /^[aeiouyê]/.test(auxVerb.pres[i][0])) {
      auxForm = [`${refl[0][0]}'${auxVerb.pres[i][0]}`, `${refl[1][0]}${auxVerb.pres[i][1]}`];
    }
    const a = withPronoun(personId, auxForm);
    const pp = verb.aux === "être" ? agree(verb.pp, personId, fem) : verb.pp;
    const link = /(est|sont)$/.test(a.w) && startsVowel(pp[0], pp[1]) ? ".t‿" : " ";
    return { w: `${a.w} ${pp[0]}`, ipa: `${a.ipa}${link}${pp[1]}`, parts: [{ t: auxVerb.pres[i][0], role: "aux" }, { t: pp[0], role: "pp" }] };
  }
  if (tense === "imp") {
    if (!verb.imp) return null;
    const k = { tu: 0, nous: 1, vous: 2 }[personId];
    if (k === undefined) return null;
    const f = verb.imp[k];
    return { w: f[0], ipa: f[1], parts: [{ t: f[0], role: "verb" }] };
  }
  return null;
}

/* What to notice in the PRESENT, verb by verb (the regular -er note doesn't fit the irregulars). */
export const PRESENT_NOTE = {
  parler: "A regular -er verb: stem parl- + ending. Look at the ending, then listen: je parle, tu parles, il parle and ils parlent all sound the same [paʁl], so the subject pronoun is what you hear. Only nous parlons and vous parlez sound different.",
  travailler: "A regular -er verb: je travaille, tu travailles, il travaille, ils travaillent all sound the same [tʁa.vaj]; only nous travaillons and vous travaillez sound different.",
  aimer: "A regular -er verb that starts with a vowel: je → j' (j'aime), and the plural pronouns link: nous‿aimons [nu.z‿ɛ.mɔ̃], ils‿aiment [il.z‿ɛm]. j'aime, tu aimes, il aime and ils aiment sound the same [ɛm].",
  habiter: "A regular -er verb with a silent h (h muet): it behaves like a vowel. je → j' (j'habite) and the plural links: nous‿habitons, ils‿habitent [il.z‿a.bit].",
  manger: "A regular -er verb with one spelling twist: nous mangeons keeps an e so the g stays soft [ʒ]. Otherwise je mange, tu manges, il mange, ils mangent all sound the same [mɑ̃ʒ].",
  finir: "A regular -ir verb: je finis, tu finis, il finit sound the same [fi.ni]; the plural adds -ss-: nous finissons, vous finissez, ils finissent.",
  etre: "être is irregular: six different forms, no stem + ending to find, so learn it as a whole: je suis, tu es, il est, nous sommes, vous êtes, ils sont. tu es and il est sound the same [ɛ]. Liaison: vous‿êtes [vu.z‿ɛt]. Careful: ils sont [il sɔ̃] (être) ≠ ils‿ont [il.z‿ɔ̃] (avoir): the [z] is the whole difference.",
  avoir: "avoir is irregular: j'ai, tu as, il a, nous avons, vous avez, ils ont. je → j' (j'ai [ʒe]). The plural links with a [z]: nous‿avons, vous‿avez, ils‿ont [il.z‿ɔ̃]. That [z] is what tells ils‿ont (avoir) from ils sont (être).",
  aller: "aller ends in -er but is irregular, with three stems: je vais, tu vas, il va / nous allons, vous allez / ils vont. vais, vas and va are the forms you'll use most: they also build the futur proche (je vais manger).",
  faire: "faire is irregular: je fais, tu fais, il fait all sound [fɛ]; nous faisons is said [fə.zɔ̃] (not [fɛ]); vous faites (never *faisez*) and ils font.",
  prendre: "prendre is irregular: je prends, tu prends, il prend all sound [pʁɑ̃] (the d is silent). In the plural the d disappears: nous prenons, vous prenez, and ils prennent doubles the n and you hear it [pʁɛn].",
  venir: "venir is irregular: je viens, tu viens, il vient [vjɛ̃]; nous venons, vous venez; ils viennent [vjɛn] (you hear the n). venir de + infinitive = what just happened.",
  pouvoir: "pouvoir is irregular: je peux, tu peux, il peut [pø]; nous pouvons, vous pouvez; ils peuvent [pœv]. Always followed by an infinitive: je peux venir.",
  vouloir: "vouloir is irregular: je veux, tu veux, il veut [vø]; nous voulons, vous voulez; ils veulent [vœl]. Polite form: je voudrais.",
  devoir: "devoir is irregular: je dois, tu dois, il doit [dwa]; nous devons, vous devez; ils doivent [dwav]. devoir + infinitive = have to.",
  savoir: "savoir is irregular: je sais, tu sais, il sait [sɛ]; nous savons, vous savez; ils savent [sav]. savoir + infinitive = know how to.",
  "se lever": "A pronominal verb: the pronoun follows the subject (je me lève, tu te lèves, nous nous levons). lever adds a grave accent when the ending is silent: je lève [lɛv] but nous levons [lə.vɔ̃].",
};
