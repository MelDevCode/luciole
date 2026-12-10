/* Luciole · Liaison, enchaînement & élision
   Notation (as in the cuaderno): ‿ liaison · ⁀ enchaînement · | no link       */

/* ---------- The three lights ---------- */
export const LIGHTS = [
  {
    id: "oblig", label: "Obligatoire", hint: "Always link", color: "#9FE6A0",
    rules: [
      { text: "determiner + noun / adjective", ex: [{ w: "les‿amis", ipa: "le.z‿a.mi", en: "the friends" }, { w: "un‿ami", ipa: "œ̃.n‿a.mi", en: "a friend" }] },
      { text: "pronoun + verb", ex: [{ w: "nous‿avons", ipa: "nu.z‿a.vɔ̃", en: "we have" }, { w: "ils‿ont", ipa: "il.z‿ɔ̃", en: "they have" }] },
      { text: "adjective + noun", ex: [{ w: "petit‿ami", ipa: "pə.ti.t‿a.mi", en: "boyfriend" }, { w: "grand‿homme", ipa: "ɡʁɑ̃.t‿ɔm", en: "great man" }] },
      { text: "after très, plus, chez, dans, en, sans", ex: [{ w: "très‿aimable", ipa: "tʁɛ.z‿ɛ.mabl", en: "very kind" }, { w: "chez‿elle", ipa: "ʃe.z‿ɛl", en: "at her place" }] },
    ],
    guide: "Obligatoire: determiner + noun (les‿amis), pronoun + verb (nous‿avons), adjective + noun (petit‿ami), after très, chez, dans, en",
  },
  {
    id: "interdite", label: "Interdite", hint: "Never link", color: "#FF8A9A",
    rules: [
      { text: "after et", ex: [{ w: "et | un", ipa: "e | œ̃", en: "and a" }] },
      { text: "before an h aspiré", ex: [{ w: "les | héros", ipa: "le | e.ʁo", en: "the heroes" }] },
      { text: "after a singular noun", ex: [{ w: "un étudiant | intelligent", ipa: "œ̃.n‿e.ty.djɑ̃ | ɛ̃.te.li.ʒɑ̃", en: "a smart student" }] },
      { text: "before onze and oui", ex: [{ w: "les | onze", ipa: "le | ɔ̃z", en: "the eleven" }] },
    ],
    guide: "Interdite: after et (et | un), before h aspiré (les | héros), after a singular noun, before onze and oui",
  },
  {
    id: "facult", label: "Facultative", hint: "Your choice", color: "var(--warm)",
    rules: [
      { text: "after être and avoir (more formal with it)", ex: [{ w: "c'est‿important", ipa: "sɛ.t‿ɛ̃.pɔʁ.tɑ̃", en: "it's important" }, { w: "je suis‿allé", ipa: "ʒə sɥi.z‿a.le", en: "I went" }] },
      { text: "after a plural noun", ex: [{ w: "des amis‿anglais", ipa: "de.z‿a.mi.z‿ɑ̃.ɡlɛ", en: "English friends" }] },
      { text: "after pas, mais, jamais", ex: [{ w: "pas‿encore", ipa: "pa.z‿ɑ̃.kɔʁ", en: "not yet" }] },
    ],
    guide: "Facultative: after être / avoir (c'est‿important), after a plural noun, after pas, mais, jamais",
  },
];

/* ---------- How the sound changes in a liaison ---------- */
export const CHANGES = [
  { from: "s · x · z", to: "z", ex: { w: "deux‿ans", ipa: "dø.z‿ɑ̃", en: "two years" } },
  { from: "d", to: "t", ex: { w: "quand‿il", ipa: "kɑ̃.t‿il", en: "when he" } },
  { from: "f", to: "v", ex: { w: "neuf‿ans", ipa: "nœ.v‿ɑ̃", en: "nine years" } },
  { from: "n", to: "n", note: "the vowel stays nasal", ex: { w: "mon‿ami", ipa: "mɔ̃.n‿a.mi", en: "my friend" } },
];

export const ENCHAINEMENT = {
  text: "A consonant you already pronounce glides into the next word. It always happens: no rule to learn!",
  ex: [{ w: "il⁀est", ipa: "i.l⁀ɛ", en: "he is" }, { w: "avec⁀elle", ipa: "a.vɛ.k⁀ɛl", en: "with her" }, { w: "une⁀amie", ipa: "y.n⁀a.mi", en: "a friend (f.)" }],
};

/* The rhythm: French stresses the END of each group of words */
export const RYTHME = {
  text: "French puts a light stress on the last syllable of each group of words, never on the first. Spanish stresses one syllable in every word (café, teléfono); in French, keep the syllables even and let the voice lean on the end of the group.",
  ex: [{ w: "ca*fé*", ipa: "ka.fe", en: "coffee" }, { w: "télé*phone*", ipa: "te.le.fɔn", en: "phone" }, { w: "universi*té*", ipa: "y.ni.vɛʁ.si.te", en: "university" }, { w: "un petit ca*fé*", ipa: "œ̃ pə.ti ka.fe", en: "a small coffee (one group)" }],
};

export const ELISION = {
  text: "le, la, je, me, te, se, de, ne, que lose their vowel before a vowel or an h muet. si + il → s'il.",
  ex: [{ w: "l'ami", ipa: "la.mi", en: "the friend" }, { w: "j'aime", ipa: "ʒɛm", en: "I like" }, { w: "s'il vous plaît", ipa: "sil vu plɛ", en: "please" }],
};

/* ---------- The lab: sentences with switchable links ----------
   words: [written, ipa]
   j[i]: the junction between word i and i+1 (null = nothing happens there)
     t: oblig | facult | interdite | enchain
     c: the consonant you hear across the link
     replace: the final sound it replaces (neuf → neu.v‿ans)
     on: default for a facultative liaison
     why: shown when you switch it                                     */
export const SENTENCES = [
  { en: "We have two children.",
    words: [["Nous", "nu"], ["avons", "a.vɔ̃"], ["deux", "dø"], ["enfants.", "ɑ̃.fɑ̃"]],
    j: [{ t: "oblig", c: "z", why: "pronoun + verb" }, null, { t: "oblig", c: "z", why: "number + noun" }] },
  { en: "Do you have a credit card?", src: "cours du 17 nov",
    words: [["Vous", "vu"], ["avez", "a.ve"], ["une", "yn"], ["carte", "kaʁt"], ["de", "də"], ["crédit ?", "kʁe.di"]],
    j: [{ t: "oblig", c: "z", why: "pronoun + verb" }, { t: "facult", c: "z", on: false, why: "after a verb: formal speech links, everyday speech usually doesn't" }, null, null, null] },
  { en: "She is a lawyer.", src: "cours du 19 nov",
    words: [["Elle", "ɛl"], ["est", "ɛ"], ["avocate.", "a.vɔ.kat"]],
    j: [{ t: "enchain", c: "l" }, { t: "facult", c: "t", on: true, why: "after est: very common, both are correct" }] },
  { en: "A student and a friend.",
    words: [["Un", "œ̃"], ["étudiant", "e.ty.djɑ̃"], ["et", "e"], ["un", "œ̃"], ["ami.", "a.mi"]],
    j: [{ t: "oblig", c: "n", why: "determiner + noun" }, { t: "interdite", c: "t", why: "after a singular noun" }, { t: "interdite", c: "t", why: "never after et" }, { t: "oblig", c: "n", why: "determiner + noun" }] },
  { en: "He's a great man.",
    words: [["C'est", "sɛ"], ["un", "œ̃"], ["grand", "ɡʁɑ̃"], ["homme.", "ɔm"]],
    j: [{ t: "facult", c: "t", on: true, why: "c'est‿un: so common it's almost always linked" }, null, { t: "oblig", c: "t", why: "adjective + noun, and d sounds [t]" }] },
  { en: "She is nine years old.",
    words: [["Elle", "ɛl"], ["a", "a"], ["neuf", "nœf"], ["ans.", "ɑ̃"]],
    j: [{ t: "enchain", c: "l" }, null, { t: "oblig", c: "v", replace: "f", why: "neuf + ans / heures: f sounds [v]" }] },
  { en: "The heroes have arrived.",
    words: [["Les", "le"], ["héros", "e.ʁo"], ["sont", "sɔ̃"], ["arrivés.", "a.ʁi.ve"]],
    j: [{ t: "interdite", c: "z", why: "h aspiré: héros never links" }, null, { t: "facult", c: "t", on: false, why: "after être: more formal with the liaison" }] },
  { en: "You are very kind.",
    words: [["Vous", "vu"], ["êtes", "ɛt"], ["très", "tʁɛ"], ["aimable.", "ɛ.mabl"]],
    j: [{ t: "oblig", c: "z", why: "pronoun + verb" }, null, { t: "oblig", c: "z", why: "after très" }] },
];

/** The correct state of each junction: obligatoire on, interdite off, enchaînement on. */
export const defaultState = s => s.j.map(j => !j ? false : j.t === "interdite" ? false : j.t === "facult" ? (j.on ?? true) : true);

/** IPA as segments, so the links can be coloured: [{ t: "vu" }, { t: ".z‿", k: "lz" }, …] */
export function ipaSegments(s, state) {
  const out = [{ t: s.words[0][1] }];
  s.j.forEach((j, i) => {
    const next = s.words[i + 1][1];
    const last = out[out.length - 1];
    if (j && state[i]) {
      const cut = j.t === "enchain" ? j.c : j.replace;
      if (cut && last.t.endsWith(cut)) last.t = last.t.slice(0, -cut.length);
      out.push({ t: "." + j.c + (j.t === "enchain" ? "⁀" : "‿"), k: j.t === "enchain" ? "enc" : j.t === "interdite" ? "bad" : "lz" });
    } else {
      out.push({ t: " " });
    }
    out.push({ t: next });
  });
  return out;
}

/** What the voice reads. Browsers make their own liaisons, so we nudge them:
    a link on → the consonant is written onto the next word ("nous zavons");
    a compulsory link switched off → a short pause (comma).                  */
export function speechText(s, state) {
  let text = s.words[0][0];
  s.j.forEach((j, i) => {
    const next = s.words[i + 1][0];
    if (!j) { text += " " + next; return; }
    if (!state[i]) {
      // a link that should be there, switched off → a short pause, so you hear the gap
      text += (j.t === "oblig" || j.t === "enchain" ? ", " : " ") + next;
      return;
    }
    if (j.t === "enchain") { text += " " + next; return; }
    if (j.replace) text = text.slice(0, -j.replace.length);
    const letter = { z: "z", t: "t", n: "n", v: "v", ʁ: "r", p: "p" }[j.c] ?? j.c;
    text += " " + letter + next.toLowerCase();
  });
  return text;
}
