/* phrase.js (from the retired Hologramme) · builds the sentence from the controls, as blocks.
   Every block has a stable key (its role), so the page can animate a block
   from its old place to its new one when the sentence changes.          */
import { VERBS, PERSONS, PRESENT_NOTE, conjugate } from "../verbes";

// the verbs of the hologram and what comes after them (with the negation: un / une / du → de)
export const P_VERBS = {
  habiter: { comp: [["", ""], ["à Montréal", "a mɔ̃.ʁe.al"]] },
  aimer:   { comp: [["le", "lə"], ["chocolat", "ʃɔ.kɔ.la"]] },
  manger:  { comp: [["une", "yn"], ["crêpe", "kʁɛp"]], neg: "de" },
  prendre: { comp: [["le", "lə"], ["métro", "me.tʁo"]] },
  aller:   { comp: [["", ""], ["au cinéma", "o si.ne.ma"]] },
  faire:   { comp: [["du", "dy"], ["sport", "spɔʁ"]], neg: "de" },
  avoir:   { comp: [["un", "œ̃"], ["chat", "ʃa"]], neg: "de" },
  etre:    { attr: true },
};

export const TENSES = [
  ["present", "Présent"], ["futur", "Futur proche"], ["recent", "Passé récent"], ["pc", "Passé composé"],
];

// canadien · canadienne · canadiens · canadiennes
function canadien(personId, fem) {
  const f = fem || personId === "elle" || personId === "elles";
  const pl = ["nous", "vous", "ils", "elles"].includes(personId);
  return (f ? "canadienne" : "canadien") + (pl ? "s" : "");
}

const cap = s => s.charAt(0).toUpperCase() + s.slice(1);

/** state → [{ key, t, role }] in reading order */
export function buildBlocks({ person, fem, verb, tense, neg, q }) {
  const conj = conjugate(verb, person, tense, { fem });
  const parts = conj.parts;                              // verb pieces: [v1] or [v1, v2] or [v1, de, v2]
  const blocks = [];
  const p = PERSONS.find(x => x.id === person);

  if (q === "estce") blocks.push({ key: "q", t: /^[aeiou]/.test(p.t) ? "est-ce qu'" : "est-ce que", role: "q" });
  blocks.push({ key: "subj", t: p.t, role: "subj" });
  if (neg) blocks.push({ key: "ne", t: "ne", role: "neg" });
  blocks.push({ key: "v1", t: parts[0].t, role: parts.length > 1 ? "aux" : "verb" });
  if (neg) blocks.push({ key: "pas", t: "pas", role: "neg" });
  if (parts.length === 3) blocks.push({ key: "de", t: parts[1].t, role: "de" });
  if (parts.length > 1) blocks.push({ key: "v2", t: parts[parts.length - 1].t, role: parts[parts.length - 1].role });

  const pv = P_VERBS[verb];
  if (pv.attr) blocks.push({ key: "comp", t: canadien(person, fem), role: "attr" });
  else {
    const [art, noun] = pv.comp;
    const a = neg && pv.neg ? pv.neg : art[0];
    if (a) blocks.push({ key: "art", t: a, role: neg && pv.neg ? "artNeg" : "art" });
    blocks.push({ key: "comp", t: noun[0], role: "comp" });
  }

  // élision: je → j', ne → n', de → d', que → qu' before a vowel or h muet
  for (let i = 0; i < blocks.length - 1; i++) {
    const next = blocks[i + 1].t;
    const vowel = /^[aeiouyhâàéèêîôû]/i.test(next) && !/^h(a|é)ri/i.test(next);
    if (vowel && blocks[i].t === "je") blocks[i] = { ...blocks[i], t: "j'", elided: true };
    if (vowel && blocks[i].t === "ne") blocks[i] = { ...blocks[i], t: "n'", elided: true };
  }
  blocks[0] = { ...blocks[0], t: cap(blocks[0].t) };
  return blocks;
}

/** the blocks as a sentence: "J'habite à Montréal." */
export function sentenceOf(blocks, q) {
  let s = "";
  blocks.forEach((b, i) => { s += b.t + (b.t.endsWith("'") || i === blocks.length - 1 ? "" : " "); });
  return s + (q === "none" ? "." : " ?");
}

/* What each block is, in English (the side panel). */
export function explain(block, state) {
  const v = VERBS[state.verb];
  const inf = v.inf[0];
  const tense = TENSES.find(t => t[0] === state.tense)[1];
  switch (block.key) {
    case "q": return { title: "Question", text: "Est-ce que turns a statement into a yes/no question, and nothing else moves. Before a vowel it becomes est-ce qu' (est-ce qu'il…)." };
    case "subj": return { title: "Sujet", text: block.elided
      ? "The subject pronoun je becomes j' before a vowel or a silent h: that's élision. You hear one syllable: j'habite [ʒa.bit]."
      : "The subject: who does the action. The verb's ending agrees with it." };
    case "ne": case "pas": return { title: "Négation", text: `ne … pas wraps around the CONJUGATED verb: here « ${state.blocks.find(b => b.key === "v1").t} ». In the passé composé that's the auxiliary (je n'ai pas mangé); in the futur proche it's aller (je ne vais pas manger). ne becomes n' before a vowel, and in everyday speech it often disappears.` };
    case "v1": {
      if (state.tense === "present") return { title: `${inf} · ${tense}`, text: PRESENT_NOTE[state.verb] || `${inf} in the present.` };
      if (state.tense === "futur") return { title: "Aller · futur proche", text: "aller in the present + an infinitive = what's going to happen. Only aller changes: je vais, tu vas, nous allons…" };
      if (state.tense === "recent") return { title: "Venir · passé récent", text: "venir in the present + de + an infinitive = what has JUST happened. Only venir changes: je viens de, nous venons de…" };
      return { title: `Auxiliaire ${v.aux}`, text: v.aux === "être"
        ? `${inf} takes être in the passé composé (verbs of movement and change of state: aller, venir, arriver, partir… and every pronominal verb).`
        : `Most verbs take avoir in the passé composé: j'ai mangé, nous avons pris.` };
    }
    case "de": return { title: "de", text: "Passé récent: venir + de + infinitive. de becomes d' before a vowel (je viens d'arriver)." };
    case "v2": return block.role === "inf"
      ? { title: "Infinitif", text: `${inf} stays in the infinitive: it never changes, whoever the subject is.` }
      : { title: "Participe passé", text: v.aux === "être"
        ? `With être, the participle agrees with the subject like an adjective: allé, allée, allés, allées. Four spellings, ONE sound [a.le].`
        : `With avoir, the participle doesn't change: j'ai ${v.pp[0]}, elles ont ${v.pp[0]}.` };
    case "art": return block.role === "artNeg"
      ? { title: "Article après la négation", text: "After a negation, un, une, des, du and de la become de: je mange une crêpe → je ne mange pas de crêpe. (le, la, les don't change: je n'aime pas le chocolat.)" }
      : { title: "Article", text: "un / une / du come back when the sentence is positive; le / la / les never change with the negation." };
    case "comp": return block.role === "attr"
      ? { title: "Adjectif (attribut)", text: "After être, the adjective agrees with the subject: canadien, canadienne, canadiens, canadiennes. Listen: the feminine is HEARD, [ka.na.djɛ̃] → [ka.na.djɛn]." }
      : { title: "Complément", text: "What the verb is about: where, what. It doesn't change with the tense." };
    default: return { title: "", text: "" };
  }
}

/* Missions: an English sentence to build with the controls. `q: "any"` = either kind of question. */
export const MISSIONS = [
  { en: "I live in Montreal.",                    s: { person: "je", verb: "habiter", tense: "present", neg: false, q: "none" } },
  { en: "We don't take the metro.",               s: { person: "nous", verb: "prendre", tense: "present", neg: true, q: "none" } },
  { en: "She's going to go to the cinema.",       s: { person: "elle", verb: "aller", tense: "futur", neg: false, q: "none" } },
  { en: "Are you Canadian? (tu)",                 s: { person: "tu", verb: "etre", tense: "present", neg: false, q: "any" } },
  { en: "He has just done some sport.",           s: { person: "il", verb: "faire", tense: "recent", neg: false, q: "none" } },
  { en: "I don't have a cat.",                    s: { person: "je", verb: "avoir", tense: "present", neg: true, q: "none" } },
  { en: "They (women) went to the cinema.",       s: { person: "elles", verb: "aller", tense: "pc", neg: false, q: "none" } },
  { en: "Did you eat a crêpe? (vous)",            s: { person: "vous", verb: "manger", tense: "pc", neg: false, q: "any" } },
  { en: "We're not going to eat a crêpe.",        s: { person: "nous", verb: "manger", tense: "futur", neg: true, q: "none" } },
  { en: "She didn't go to the cinema.",           s: { person: "elle", verb: "aller", tense: "pc", neg: true, q: "none" } },
];

export const matches = (state, m) => Object.entries(m.s).every(([k, v]) => (k === "q" && v === "any" ? state.q !== "none" : state[k] === v));
