/* L'Atelier · the sentence model (pure functions, no React).
   The sentence is a state; every gesture in the workshop changes the state;
   the French tiles, the English line and the lens are all computed from it.
   Built on phrase.js, the sentence builder (same verbs, same blocks).        */
import { VERBS, PERSONS, PRESENT_NOTE, conjugate } from "../verbes";
import { buildBlocks, explain } from "./phrase";

export const START = { person: "je", fem: true, verb: "avoir", comp: "chat", tense: "present", neg: false, q: "none", adj: null, conn: null };

/* ── the toolbelt ── */
export const PRONOUNS = ["je", "tu", "il", "elle", "nous", "vous", "ils", "elles"];
export const VERB_KEYS = ["avoir", "manger", "aimer", "prendre", "habiter", "aller", "faire", "etre"];
export const TIMELINE = [                                   // left = past, right = future (a mental timeline)
  { id: "pc",      label: "passé composé", cue: "hier" },
  { id: "recent",  label: "passé récent",  cue: "à l'instant" },
  { id: "present", label: "présent",       cue: "maintenant" },
  { id: "futur",   label: "futur proche",  cue: "bientôt" },
];

/* ── adjectives that describe a noun (position before / after the noun is the lesson) ── */
export const ADJ = {
  petit:   { pos: "before", m: "petit",   f: "petite",   en: "little", enBy: { appartement: "small", cinéma: "small", promenade: "short" } },
  grand:   { pos: "before", m: "grand",   f: "grande",   en: "big" },
  beau:    { pos: "before", m: "beau",    f: "belle",    mv: "bel",    en: "beautiful", enBy: { promenade: "lovely" } },
  nouveau: { pos: "before", m: "nouveau", f: "nouvelle", mv: "nouvel", en: "new" },
  vieux:   { pos: "before", m: "vieux",   f: "vieille",  mv: "vieil",  en: "old" },
  long:    { pos: "before", m: "long",    f: "longue",   en: "long" },
  noir:    { pos: "after",  m: "noir",    f: "noire",    en: "black", enBy: { chocolat: "dark" } },
  blanc:   { pos: "after",  m: "blanc",   f: "blanche",  en: "white" },
  roux:    { pos: "after",  m: "roux",    f: "rousse",   en: "ginger" },
  sucre:   { pos: "after",  m: "sucré",   f: "sucrée",   en: "sweet" },
};
const startsVowelW = w => /^[aeiouyhâàéèêîôû]/i.test(w);

export const CONNECTORS = {
  et:       { fr: "et",        en: "and",     lesson: "mais-et" },
  mais:     { fr: "mais",      en: "but",     lesson: "mais-et" },
  parceque: { fr: "parce que", en: "because", lesson: "cause" },
  donc:     { fr: "donc",      en: "so",      lesson: "consequence" },
};

/* The second half of a sentence with a link (et, mais, parce que, donc).
   It follows the subject of the sentence (je → j'ai, nous → nous avons…).
     v: clause verb · t: "p" présent, "f" futur proche, "c" passé composé, "r" passé récent,
        "=" same tense as the sentence (passé récent → présent)
     n: negative · fr / en: the rest · adj: { m, f, pm, pf, en, enp } agrees with the subject
     ev: the English verb (« avoir faim » → be) · pg: English progressive in the present
     F(fr, en): an impersonal clause (c'est…, il fait…)
   Keys: aff / neg → link → "*" or a tense. No entry = that link makes no sense here.   */
const C = (v, t, n, fr, ev, en, adj) => ({ v, t, n, fr, ev, en, adj });
const P = (...a) => ({ ...C(...a), pg: true });
const F = (fr, en) => ({ fixed: [fr, en] });
const A = (m, f, en, pm, pf, enp) => ({ m, f, en, pm, pf, enp });

const SEUL = A("seul", "seule", "alone");
const FATIGUE = A("fatigué", "fatiguée", "tired");
const CONTENT = A("content", "contente", "happy");
const ALL = ["pc", "recent", "present", "futur"];
const NOREC = ["pc", "present", "futur"];

/* ── the complements: what can follow each verb ──
   attr: an adjective after être (agrees with the subject) · noun: art + [adj] + noun
   tenses: the tenses that make sense · negTenses: the same, for the negative
   rule: which rule of the verb's lesson it illustrates · why: shown when a tense is refused */
export const COMPS = {
  etre: {
    canadien:  { cat: "nationalité", rule: 0, attr: A("canadien", "canadienne", "Canadian"), tenses: ["present", "futur"],
      why: "A nationality doesn't change « à l'instant » or « hier »: je suis canadienne, or je vais être canadienne (after the citizenship ceremony!).",
      cl: { aff: { et: { present: C("parler", "p", false, "anglais et français", "speak", "English and French"), futur: C("faire", "f", false, "une fête", "have", "a party") },
                   mais: { present: C("habiter", "p", false, "au Chili", "live", "in Chile"), futur: C("etre", "p", false, "aussi", "be", "also", A("chilien", "chilienne", "Chilean")) },
                   parceque: { futur: C("habiter", "p", false, "au Canada", "live", "in Canada") },
                   donc: { present: C("avoir", "p", false, "un passeport canadien", "have", "a Canadian passport"), futur: C("avoir", "f", false, "un passeport canadien", "have", "a Canadian passport") } },
            neg: { et: { "*": C("habiter", "=", true, "au Canada", "live", "in Canada") },
                   mais: { "*": C("habiter", "=", false, "au Canada", "live", "in Canada") },
                   parceque: { futur: C("habiter", "p", true, "au Canada", "live", "in Canada") },
                   donc: { present: C("avoir", "p", true, "de passeport canadien", "have", "a Canadian passport"), futur: C("avoir", "f", true, "de passeport canadien", "have", "a Canadian passport") } } } },
    chilien:   { cat: "nationalité", rule: 0, attr: A("chilien", "chilienne", "Chilean"), tenses: ["present"],
      why: "You are Chilean, you don't become Chilean « à l'instant »: this one stays in the present.",
      cl: { aff: { et: { "*": C("parler", "p", false, "espagnol", "speak", "Spanish") }, mais: { "*": C("habiter", "p", false, "au Canada", "live", "in Canada") },
                   donc: { "*": C("avoir", "p", false, "un passeport chilien", "have", "a Chilean passport") } },
            neg: { mais: { "*": C("parler", "p", false, "très bien espagnol", "speak", "Spanish very well") }, donc: { "*": C("avoir", "p", true, "de passeport chilien", "have", "a Chilean passport") } } } },
    francais:  { cat: "nationalité", rule: 0, attr: A("français", "française", "French", "français"), tenses: ["present"],
      why: "A nationality you were born with stays in the present here.",
      cl: { aff: { et: { "*": C("habiter", "p", false, "à Paris", "live", "in Paris") }, mais: { "*": C("habiter", "p", false, "au Canada", "live", "in Canada") } },
            neg: { mais: { "*": C("parler", "p", false, "français", "speak", "French") } } } },
    fatigue:   { cat: "état · sentiment", rule: 1, attr: FATIGUE, tenses: NOREC,
      why: "« Je viens d'être fatiguée » isn't something people say. Tired: now, yesterday (j'ai été fatiguée) or soon (je vais être fatiguée).",
      cl: { aff: { et: { present: C("vouloir", "p", false, "dormir", "want", "to sleep") },
                   mais: { present: C("avoir", "p", false, "du travail", "have", "work to do"), pc: C("travailler", "=", false, "", "work", ""), futur: C("etre", "f", false, "", "be", "", CONTENT) },
                   parceque: { present: C("faire", "p", false, "beaucoup de sport", "do", "a lot of sport"), pc: C("travailler", "=", false, "toute la journée", "work", "all day"), futur: C("travailler", "f", false, "toute la journée", "work", "all day") },
                   donc: { present: C("aller", "f", false, "au lit", "go", "to bed"), pc: C("aller", "=", false, "au lit", "go", "to bed"), futur: C("aller", "f", false, "au lit tôt", "go", "to bed early") } },
            neg: { parceque: { present: C("se lever", "r", false, "", "get", "up") }, donc: { present: C("faire", "f", false, "du sport", "do", "sports") } } } },
    malade:    { cat: "état · sentiment", rule: 1, attr: A("malade", "malade", "sick"), tenses: NOREC,
      why: "« Je viens d'être malade » sounds odd: sick now, yesterday (j'ai été malade) or soon (je vais être malade).",
      cl: { aff: { et: { present: C("avoir", "p", false, "froid", "be", "cold"), pc: C("avoir", "=", false, "froid", "be", "cold") },
                   mais: { present: C("avoir", "p", false, "du travail", "have", "work to do"), pc: C("travailler", "=", false, "", "work", "") },
                   parceque: { present: C("manger", "c", false, "trop de chocolat", "eat", "too much chocolate"), pc: C("manger", "=", false, "trop de chocolat", "eat", "too much chocolate"), futur: C("manger", "p", false, "trop de chocolat", "eat", "too much chocolate") },
                   donc: { present: P("aller", "p", false, "chez le médecin", "go", "to the doctor"), pc: C("aller", "=", false, "chez le médecin", "go", "to the doctor") } },
            neg: { mais: { present: C("etre", "p", false, "", "be", "", FATIGUE) },
                   donc: { present: P("aller", "p", false, "au travail", "go", "to work"), pc: C("aller", "=", false, "au travail", "go", "to work") } } } },
    content:   { cat: "état · sentiment", rule: 1, attr: CONTENT, tenses: NOREC,
      why: "Happy now (je suis content), yesterday (j'ai été content) or soon (je vais être content); « je viens d'être content » isn't said.",
      cl: { aff: { et: { present: C("aimer", "p", false, "la vie", "love", "life") },
                   mais: { "*": C("etre", "=", false, "", "be", "", FATIGUE) },
                   parceque: { present: F("c'est le week-end", "it's the weekend"), pc: C("aller", "=", false, "au cinéma", "go", "to the cinema"), futur: C("aller", "f", false, "au Chili", "go", "to Chile") } },
            neg: { mais: { present: F("ça va", "I'm OK") }, parceque: { present: F("il pleut", "it's raining") } } } },
    desole:    { cat: "état · sentiment", rule: 1, attr: A("désolé", "désolée", "sorry"), tenses: ["present"],
      why: "« Je suis désolée » is what you say right now, to apologise: it stays in the present.",
      cl: { aff: { mais: { "*": C("avoir", "p", true, "le temps", "have", "time") } } } },
    optimiste: { cat: "trait de caractère", rule: 2, attr: A("optimiste", "optimiste", "optimistic"), tenses: ["present"],
      why: "A personality trait describes who you are: here it stays in the present (« j'étais optimiste » is the imparfait, coming later).",
      cl: { aff: { et: { "*": C("aimer", "p", false, "la vie", "love", "life") } },
            neg: { mais: { "*": C("etre", "p", false, "", "be", "", A("réaliste", "réaliste", "realistic")) } } } },
    timide:    { cat: "trait de caractère", rule: 2, attr: A("timide", "timide", "shy"), tenses: ["present"],
      why: "A personality trait describes who you are: here it stays in the present.",
      cl: { aff: { mais: { "*": C("aimer", "p", false, "parler avec les gens", "like", "talking to people") }, donc: { "*": C("parler", "p", false, "peu", "talk", "very little") } },
            neg: { donc: { "*": C("parler", "p", false, "avec tout le monde", "talk", "to everyone") } } } },
    sportif:   { cat: "trait de caractère", rule: 2, attr: A("sportif", "sportive", "sporty", "sportifs", "sportives"), tenses: ["present"],
      why: "A trait describes who you are: here it stays in the present.",
      cl: { aff: { et: { "*": C("aimer", "p", false, "la montagne", "love", "the mountains") }, mais: { "*": C("aimer", "p", true, "courir", "like", "running") },
                   donc: { "*": C("faire", "p", false, "du sport tous les jours", "do", "sports every day") } },
            neg: { mais: { "*": C("aimer", "p", false, "marcher", "like", "walking") } } } },
    petit:     { cat: "trait de caractère", rule: 2, attr: A("petit", "petite", "short"), tenses: ["present"],
      why: "Your height describes you: it stays in the present.",
      cl: { aff: { mais: { "*": C("etre", "p", false, "", "be", "", A("fort", "forte", "strong")) } },
            neg: { mais: { "*": C("etre", "p", true, "très", "be", "very", A("grand", "grande", "tall")) } } } },
    grand:     { cat: "trait de caractère", rule: 2, attr: A("grand", "grande", "tall"), tenses: ["present"],
      why: "Your height describes you: it stays in the present.",
      cl: { aff: { et: { "*": C("etre", "p", false, "", "be", "", A("sportif", "sportive", "sporty", "sportifs", "sportives")) } } } },
    marie:     { cat: "état civil", rule: 3, attr: A("marié", "mariée", "married"), tenses: NOREC,
      why: "« Je viens d'être mariée » isn't said (« je viens de me marier » is a different verb). Married now, before (j'ai été mariée) or soon (je vais être mariée).",
      cl: { aff: { et: { present: C("habiter", "p", false, "à Ottawa", "live", "in Ottawa"), futur: C("faire", "f", false, "une grande fête", "have", "a big party") },
                   mais: { pc: C("etre", "p", false, "maintenant", "be", "now", A("divorcé", "divorcée", "divorced")) } },
            neg: { et: { present: C("avoir", "p", true, "d'enfants", "have", "children") } } } },
  },
  avoir: {
    chat:  { cat: "possession", rule: 0, art: "un", negArt: "de", noun: "chat", g: "m", adj: ["petit", "beau", "vieux", "noir", "blanc", "roux"],
      en: { comp: ["a", "cat"] }, tenses: ALL,
      cl: { aff: { et: { present: F("il est très mignon", "he's really cute"), recent: F("il est très mignon", "he's really cute"), pc: C("avoir", "=", false, "un chien", "have", "a dog") },
                   mais: { present: C("etre", "p", false, "un peu", "be", "a little", A("allergique", "allergique", "allergic")), recent: C("etre", "p", false, "un peu", "be", "a little", A("allergique", "allergique", "allergic")),
                           futur: C("etre", "p", false, "un peu", "be", "a little", A("allergique", "allergique", "allergic")), pc: C("avoir", "p", true, "d'animaux maintenant", "have", "any pets now") },
                   parceque: { "*": C("aimer", "p", false, "les chats", "like", "cats") },
                   donc: { present: C("etre", "p", true, "", "be", "", SEUL), futur: C("etre", "f", true, "", "be", "", SEUL), recent: C("etre", "p", false, "", "be", "", CONTENT) } },
            neg: { et: { "*": C("avoir", "=", true, "de chien", "have", "a dog") }, mais: { "*": C("aimer", "p", false, "les chats", "like", "cats") },
                   parceque: { "*": C("etre", "p", false, "", "be", "", A("allergique", "allergique", "allergic")) } } } },
    ans:   { cat: "âge", rule: 1, noun: "trente ans", en: { attr: "thirty", base: "be" }, tenses: ALL, negTenses: ["present"],
      enT: { pc: "turn", recent: "turn", futur: "turn" },
      why: "",
      negWhy: "« Je n'ai pas trente ans » works now; in the other tenses the negative age sounds odd (« je ne viens pas d'avoir trente ans »).",
      cl: { aff: { et: { pc: C("faire", "=", false, "une fête", "have", "a party"), recent: C("etre", "p", false, "", "be", "", CONTENT) },
                   mais: { present: C("etre", "p", false, "encore", "be", "still", A("étudiant", "étudiante", "a student", null, null, "students")) },
                   donc: { recent: C("faire", "f", false, "une fête", "have", "a party"), futur: C("faire", "f", false, "une fête", "have", "a party") } },
            neg: { mais: { present: C("avoir", "p", false, "vingt-neuf ans", "be", "twenty-nine") } } } },
    faim:  { cat: "faim · soif", rule: 2, noun: "faim", en: { attr: "hungry", base: "be" }, tenses: NOREC,
      why: "Hunger isn't « à l'instant »: j'ai faim, j'ai eu faim, je vais avoir faim.",
      cl: { aff: { et: { "*": C("avoir", "=", false, "soif", "be", "thirsty") },
                   mais: { present: C("avoir", "p", true, "le temps de manger", "have", "time to eat") },
                   parceque: { present: C("manger", "c", true, "", "eat", ""), pc: C("manger", "c", true, "", "eat", ""), futur: C("manger", "f", true, "à midi", "eat", "at noon") },
                   donc: { present: C("manger", "f", false, "", "eat", ""), pc: C("manger", "=", false, "une crêpe", "eat", "a crêpe"), futur: C("prendre", "f", false, "un sandwich", "have", "a sandwich") } },
            neg: { mais: { present: C("manger", "f", false, "", "eat", "") }, parceque: { present: C("manger", "r", false, "", "eat", ""), futur: C("manger", "r", false, "", "eat", "") },
                   donc: { present: C("manger", "f", true, "", "eat", ""), pc: C("manger", "=", true, "", "eat", "") } } } },
    soif:  { cat: "faim · soif", rule: 2, noun: "soif", en: { attr: "thirsty", base: "be" }, tenses: NOREC,
      why: "Thirst isn't « à l'instant »: j'ai soif, j'ai eu soif, je vais avoir soif.",
      cl: { aff: { et: { present: C("avoir", "p", false, "chaud", "be", "hot") }, mais: { present: C("avoir", "p", true, "d'eau", "have", "any water") },
                   parceque: { present: F("il fait chaud", "it's hot") },
                   donc: { present: C("prendre", "f", false, "un verre d'eau", "have", "a glass of water"), pc: C("prendre", "=", false, "un verre d'eau", "have", "a glass of water"), futur: C("prendre", "f", false, "un verre d'eau", "have", "a glass of water") } },
            neg: { mais: { present: C("prendre", "f", false, "un café", "have", "a coffee") } } } },
    froid: { cat: "froid · chaud", rule: 3, noun: "froid", en: { attr: "cold", base: "be" }, tenses: NOREC,
      why: "Feeling cold isn't « à l'instant »: j'ai froid, j'ai eu froid, je vais avoir froid.",
      cl: { aff: { et: { present: C("avoir", "p", false, "faim", "be", "hungry") }, mais: { present: C("aimer", "p", false, "l'hiver", "love", "winter") },
                   parceque: { present: F("c'est l'hiver", "it's winter"), futur: F("il va neiger", "it's going to snow") },
                   donc: { present: C("prendre", "f", false, "un manteau", "take", "a coat"), pc: C("prendre", "=", false, "un manteau", "take", "a coat"), futur: C("prendre", "f", false, "un manteau", "take", "a coat") } },
            neg: { mais: { present: F("il fait moins vingt", "it's minus twenty") }, parceque: { present: C("avoir", "p", false, "un bon manteau", "have", "a good coat") } } } },
    chaud: { cat: "froid · chaud", rule: 3, noun: "chaud", en: { attr: "hot", base: "be" }, tenses: NOREC,
      why: "Feeling hot isn't « à l'instant »: j'ai chaud, j'ai eu chaud, je vais avoir chaud.",
      cl: { aff: { et: { present: C("avoir", "p", false, "soif", "be", "thirsty") }, mais: { present: C("aimer", "p", false, "l'été", "love", "summer") },
                   parceque: { present: F("c'est l'été", "it's summer"), futur: F("il va faire trente degrés", "it's going to be thirty degrees") },
                   donc: { present: C("prendre", "f", false, "une glace", "have", "an ice cream"), pc: C("prendre", "=", false, "une glace", "have", "an ice cream"), futur: C("prendre", "f", false, "une glace", "have", "an ice cream") } },
            neg: { mais: { present: F("il fait trente degrés", "it's thirty degrees") } } } },
  },
  habiter: {
    montreal: { cat: "ville", noun: "à Montréal", whole: true, en: { comp: [null, "in Montreal"] }, tenses: NOREC,
      why: "« Je viens d'habiter à Montréal » isn't something people say: use the présent, the passé composé or the futur proche.",
      cl: { aff: { et: { "*": C("travailler", "=", false, "au centre-ville", "work", "downtown") }, mais: { "*": C("parler", "p", true, "très bien français", "speak", "French very well") },
                   parceque: { "*": C("aimer", "p", false, "le Québec", "like", "Quebec") },
                   donc: { present: C("parler", "p", false, "français tous les jours", "speak", "French every day"), pc: C("parler", "p", false, "français", "speak", "French"), futur: C("parler", "f", false, "français tous les jours", "speak", "French every day") } },
            neg: { et: { "*": C("parler", "p", true, "français", "speak", "French") }, mais: { "*": C("aimer", "p", false, "le Québec", "like", "Quebec") },
                   parceque: { present: F("il fait trop froid", "it's too cold"), pc: F("il faisait trop froid", "it was too cold"), futur: F("il fait trop froid", "it's too cold") } } } },
    appart:   { cat: "logement", prep: "dans", art: "un", noun: "appartement", g: "m", adj: ["petit", "grand", "beau", "nouveau", "vieux"],
      en: { prep: "in", comp: ["a", "apartment"] }, tenses: NOREC,
      why: "« Je viens d'habiter dans un appartement » isn't said: use the présent, the passé composé or the futur proche.",
      cl: { aff: { et: { present: C("avoir", "p", false, "un chat", "have", "a cat"), pc: C("avoir", "=", false, "un chat", "have", "a cat"), futur: C("avoir", "f", false, "un chat", "have", "a cat") },
                   mais: { present: C("avoir", "p", true, "de balcon", "have", "a balcony"), pc: C("habiter", "p", false, "dans une maison maintenant", "live", "in a house now") },
                   parceque: { present: F("c'est pratique", "it's practical"), futur: F("c'est moins cher", "it's cheaper") } },
            neg: { mais: { "*": C("habiter", "=", false, "dans une maison", "live", "in a house") }, parceque: { present: F("c'est trop cher", "it's too expensive"), futur: F("c'est trop cher", "it's too expensive") } } } },
  },
  aller: {
    cinema: { cat: "lieu", art: "au", noun: "cinéma", g: "m", adj: ["nouveau", "vieux", "petit", "grand"],
      en: { prep: "to", comp: ["the", "cinema"] }, tenses: ALL,
      cl: { aff: { et: { "*": C("manger", "=", false, "du pop-corn", "eat", "popcorn"), recent: C("etre", "p", false, "", "be", "", CONTENT) },
                   mais: { present: C("avoir", "p", true, "beaucoup de temps", "have", "much time"), futur: C("avoir", "p", true, "beaucoup de temps", "have", "much time"),
                           pc: F("le film n'était pas très bon", "the film wasn't very good"), recent: F("le film n'était pas très bon", "the film wasn't very good") },
                   parceque: { present: C("aimer", "p", false, "les films", "love", "films"), pc: C("aimer", "p", false, "les films", "love", "films"), futur: F("il y a un nouveau film", "there's a new film") },
                   donc: { present: C("etre", "p", true, "à la maison", "be", "home"), futur: C("etre", "f", true, "à la maison", "be", "home") } },
            neg: { et: { "*": C("aller", "=", true, "au théâtre", "go", "to the theatre") }, mais: { "*": C("aller", "=", false, "au théâtre", "go", "to the theatre") },
                   parceque: { present: F("c'est trop cher", "it's too expensive"), pc: F("c'était trop cher", "it was too expensive"), futur: F("c'est trop cher", "it's too expensive") } } } },
  },
  faire: {
    sport:     { cat: "activité", art: "du", negArt: "de", noun: "sport", en: { comp: [null, "sports"] }, tenses: ALL,
      cl: { aff: { et: { "*": C("manger", "=", false, "des légumes", "eat", "vegetables") },
                   mais: { "*": C("etre", "p", true, "très", "be", "very", A("sportif", "sportive", "sporty", "sportifs", "sportives")) },
                   parceque: { "*": C("aimer", "p", false, "bouger", "like", "to move") },
                   donc: { present: C("etre", "p", false, "en forme", "be", "fit"), futur: C("etre", "f", false, "", "be", "", FATIGUE), pc: C("etre", "p", false, "", "be", "", FATIGUE), recent: C("etre", "p", false, "", "be", "", FATIGUE) } },
            neg: { et: { present: C("manger", "=", false, "trop de chocolat", "eat", "too much chocolate"), pc: C("manger", "=", false, "trop de chocolat", "eat", "too much chocolate") },
                   mais: { "*": C("aimer", "p", false, "le sport", "like", "sports") },
                   parceque: { "*": C("avoir", "=", true, "le temps", "have", "time") },
                   donc: { present: C("etre", "p", true, "en forme", "be", "fit"), pc: C("etre", "p", true, "en forme", "be", "fit") } } } },
    promenade: { cat: "activité", art: "une", negArt: "de", noun: "promenade", g: "f", adj: ["petit", "beau", "long"],
      en: { base: "go", s: "goes", past: "went", pp: "gone", ppRecent: "been", ing: "going", prep: "for", comp: ["a", "walk"], prog: true }, tenses: ALL,
      cl: { aff: { et: { present: C("prendre", "=", false, "des photos", "take", "photos"), pc: C("prendre", "=", false, "des photos", "take", "photos"), futur: C("prendre", "=", false, "des photos", "take", "photos"), recent: C("avoir", "p", false, "faim", "be", "hungry") },
                   parceque: { present: F("il fait beau", "the weather is nice"), pc: F("il faisait beau", "the weather was nice"), futur: F("il va faire beau", "the weather is going to be nice") },
                   donc: { pc: C("etre", "p", false, "", "be", "", FATIGUE), recent: C("etre", "p", false, "", "be", "", FATIGUE) } },
            neg: { mais: { "*": C("aller", "=", false, "au cinéma", "go", "to the cinema") },
                   parceque: { present: F("il pleut", "it's raining"), pc: F("il a plu", "it rained"), futur: F("il va pleuvoir", "it's going to rain") } } } },
  },
  manger: {
    crepe: { cat: "plat", art: "une", negArt: "de", noun: "crêpe", g: "f", adj: ["petit", "grand", "sucre"], en: { comp: ["a", "crêpe"] }, tenses: ALL,
      cl: { aff: { et: { "*": C("prendre", "=", false, "un café", "have", "a coffee") },
                   mais: { present: C("avoir", "p", true, "faim", "be", "hungry"), futur: C("avoir", "p", true, "très faim", "be", "very hungry"),
                           pc: C("avoir", "p", false, "encore faim", "be", "still hungry"), recent: C("avoir", "p", false, "encore faim", "be", "still hungry") },
                   parceque: { present: C("avoir", "p", false, "faim", "be", "hungry"), futur: C("avoir", "p", false, "faim", "be", "hungry"),
                               pc: C("aimer", "p", false, "les crêpes", "love", "crêpes"), recent: C("aimer", "p", false, "les crêpes", "love", "crêpes") },
                   donc: { pc: C("avoir", "p", true, "faim", "be", "hungry"), recent: C("avoir", "p", true, "faim", "be", "hungry"), futur: C("faire", "f", true, "la cuisine", "cook", "") } },
            neg: { et: { "*": C("prendre", "=", true, "de café", "have", "a coffee") }, mais: { "*": C("prendre", "=", false, "un café", "have", "a coffee") },
                   parceque: { present: C("avoir", "p", true, "faim", "be", "hungry"), futur: C("avoir", "p", true, "faim", "be", "hungry"), pc: C("aimer", "p", true, "les crêpes", "like", "crêpes") },
                   donc: { pc: C("avoir", "p", false, "faim", "be", "hungry") } } } },
  },
  aimer: {
    chocolat: { cat: "goût", art: "le", noun: "chocolat", g: "m", adj: ["noir", "blanc"], en: { comp: [null, "chocolate"] }, tenses: ["present"],
      why: "« aimer le chocolat » is a taste, not an event: it stays in the present.",
      cl: { aff: { et: { "*": C("aimer", "p", false, "le café", "like", "coffee") }, mais: { "*": C("aimer", "p", true, "les bonbons", "like", "candy") },
                   parceque: { "*": F("c'est bon", "it's good") }, donc: { "*": C("manger", "p", false, "du chocolat tous les jours", "eat", "chocolate every day") } },
            neg: { et: { "*": C("aimer", "p", true, "les bonbons", "like", "candy") }, mais: { "*": C("aimer", "p", false, "les gâteaux", "like", "cakes") },
                   parceque: { "*": F("ce n'est pas bon", "it's not good") }, donc: { "*": C("manger", "p", true, "de chocolat", "eat", "chocolate") } } } },
  },
  prendre: {
    metro: { cat: "transport", art: "le", noun: "métro", g: "m", adj: ["nouveau", "vieux"], en: { comp: ["the", "metro"] }, tenses: ALL,
      cl: { aff: { et: { "*": C("aller", "=", false, "au travail", "go", "to work") },
                   mais: { present: C("etre", "p", false, "souvent en retard", "be", "often late"), futur: C("etre", "f", false, "en retard", "be", "late"), pc: C("etre", "p", false, "en retard", "be", "late"), recent: C("etre", "p", false, "en retard", "be", "late") },
                   parceque: { "*": F("c'est rapide", "it's fast") },
                   donc: { present: C("etre", "p", true, "en retard", "be", "late"), futur: C("etre", "f", true, "en retard", "be", "late"), pc: C("etre", "p", true, "en retard", "be", "late"), recent: C("etre", "p", true, "en retard", "be", "late") } },
            neg: { et: { "*": C("prendre", "=", true, "le bus", "take", "the bus") }, mais: { "*": C("prendre", "=", false, "le bus", "take", "the bus") },
                   parceque: { present: F("il y a trop de monde", "it's too crowded"), pc: F("il y avait trop de monde", "it was too crowded"), futur: F("il y a trop de monde", "it's too crowded") }, donc: { "*": C("aller", "=", false, "au travail à pied", "walk", "to work") } } } },
  },
};
export const compsOf = verb => Object.entries(COMPS[verb]).map(([id, c]) => ({ id, ...c }));
export const defaultComp = verb => Object.keys(COMPS[verb])[0];
export const compOf = st => COMPS[st.verb][st.comp] || COMPS[st.verb][defaultComp(st.verb)];
export const adjsFor = st => compOf(st).adj || [];
export const nounOf = st => (compOf(st).adj ? compOf(st).noun : null);
const negTensesOf = c => c.negTenses || c.tenses.filter(t => t !== "recent");
/* can the time puck go there? */
export const tenseAllowed = (st, t) => compOf(st).tenses.includes(t) && (!st.neg || negTensesOf(compOf(st)).includes(t));
export const compLabel = (verb, id) => { const c = COMPS[verb][id]; return c.attr ? c.attr.m : [c.prep, c.art, c.noun].filter(Boolean).join(" "); };

export function clauseFor(st, conn = st.conn) {
  const byLink = compOf(st).cl?.[st.neg ? "neg" : "aff"]?.[conn];
  return byLink ? byLink[st.tense] || byLink["*"] || null : null;
}

/* French of the clause, conjugated for the sentence's subject */
const PLURAL = p => ["nous", "vous", "ils", "elles"].includes(p);
const T_OF = { p: "present", f: "futur", c: "pc", r: "recent" };
const clauseTense = (st, c) => T_OF[c.t] || (st.tense === "recent" ? "present" : st.tense);   // « je viens de… et je viens de… » is clumsy: "=" goes to the present
export function agree(a, st) {
  const pl = PLURAL(st.person);
  if (st.fem) return pl ? (a.pf || a.f + "s") : a.f;
  return pl ? (a.pm || (a.m.endsWith("s") ? a.m : a.m + "s")) : a.m;
}
export function clauseFr(st, c) {
  if (c.fixed) return c.fixed[0];
  const k = conjugate(c.v, st.person, clauseTense(st, c), { fem: st.fem });
  let w = k.w;
  if (c.n) {
    const [first, ...rest] = k.parts.map(x => x.t);
    w = `${st.person} ${/^[aeiouyéèêh]/i.test(first) ? "n'" : "ne "}${first} pas${rest.length ? " " + rest.join(" ") : ""}`;
  }
  const tail = [c.fr, c.adj && agree(c.adj, st)].filter(Boolean).join(" ");
  return tail ? `${w} ${tail}` : w;
}

/* English of the clause */
const EN_V = {
  like: ["like", "likes", "liked", "liked", "liking"], love: ["love", "loves", "loved", "loved", "loving"], have: ["have", "has", "had", "had", "having"],
  take: ["take", "takes", "took", "taken", "taking"], go: ["go", "goes", "went", "gone", "going"], eat: ["eat", "eats", "ate", "eaten", "eating"],
  speak: ["speak", "speaks", "spoke", "spoken", "speaking"], live: ["live", "lives", "lived", "lived", "living"], walk: ["walk", "walks", "walked", "walked", "walking"],
  cook: ["cook", "cooks", "cooked", "cooked", "cooking"], work: ["work", "works", "worked", "worked", "working"], want: ["want", "wants", "wanted", "wanted", "wanting"],
  do: ["do", "does", "did", "done", "doing"], talk: ["talk", "talks", "talked", "talked", "talking"], get: ["get", "gets", "got", "got", "getting"],
};
export function clauseEn(st, c) {
  if (c.fixed) return c.fixed[1];
  const p = st.person, S = SUBJ[p], tense = clauseTense(st, c);
  const adjEn = c.adj && (PLURAL(p) && c.adj.enp ? c.adj.enp : c.adj.en);
  const tail = [c.en, adjEn].filter(Boolean).join(" ");
  let v;
  if (c.ev === "be") {
    if (tense === "futur") v = `${be(p)}${c.n ? " not" : ""} going to be`;
    else if (tense === "pc") v = `${be(p, true)}${c.n ? "n't" : ""}`;
    else if (tense === "recent") v = `${have(p)} just been`;
    else v = `${be(p)}${c.n ? " not" : ""}`;
  } else {
    const [base, s3, past, pp, ing] = EN_V[c.ev];
    // an action that goes with the sentence (« et je prends un café ») follows its aspect: I'm eating… and I'm having…
    const prog = tense === "present" && (c.pg || (c.t === "=" && (enOf(st).prog || st.tense === "recent")));
    if (prog) v = `${be(p)}${c.n ? " not" : ""} ${ing}`;
    else if (tense === "futur") v = `${be(p)}${c.n ? " not" : ""} going to ${base}`;
    else if (tense === "pc") v = c.n ? `didn't ${base}` : past;
    else if (tense === "recent") v = `${have(p)} just ${pp}`;
    else v = c.n ? `${third(p) ? "doesn't" : "don't"} ${base}` : third(p) ? s3 : base;
  }
  return `${S} ${v}${tail ? " " + tail : ""}`;
}

/* Keep the state meaningful: returns { st, msg } (msg says what was refused or changed) */
export function normalize(prev, next) {
  let st = { ...next }, msg = null;
  const note = m => { msg = msg ? `${msg} ${m}` : m; };
  if (!COMPS[st.verb][st.comp]) st.comp = defaultComp(st.verb);              // a new verb brings its own complement
  const c = compOf(st);
  if (st.adj && !(c.adj || []).includes(st.adj)) { note(c.adj ? `« ${ADJ[st.adj].m} » doesn't go with « ${c.noun} », so it left.` : "The adjective left: there's no noun to describe now."); st.adj = null; }
  if (!c.tenses.includes(st.tense)) {
    if (prev.verb === st.verb && prev.comp === st.comp) return { st: prev, msg: c.why };   // the puck refuses
    note(`${c.why} Back to the present.`); st.tense = "present";                           // a new verb or complement resets it
  }
  if (st.neg && !negTensesOf(c).includes(st.tense)) {
    const why = st.tense === "recent" ? "The passé récent is almost never negative (« je ne viens pas de manger » only works to contradict someone)." : c.negWhy || "This one doesn't work in the negative in this tense.";
    if (prev.neg && prev.verb === st.verb && prev.comp === st.comp) return { st: prev, msg: `${why} Remove ne … pas first.` };
    if (!prev.neg) return { st: prev, msg: `${why} Slide the time puck to another tense first.` };
    note(`${why} Back to the present.`); st.tense = "present";
  }
  if (st.q !== "none" && (st.person === "je" || st.person === "nous")) {
    if (prev.q === "none") { st.person = st.person === "je" ? "tu" : "vous"; note(`We don't ask ourselves questions: the subject switched to « ${st.person} ».`); }
    else { st.q = "none"; note("Statement again: « est-ce que j'ai un chat ? » isn't something we'd ask."); }
  }
  if (st.q !== "none" && st.conn) st.conn = null;   // a question has no second half here
  if (st.conn && !clauseFor(st)) {
    if (prev.conn !== st.conn) return { st: prev, msg: `« ${CONNECTORS[st.conn].fr} » doesn't make sense with this sentence. Try another link.` };
    note(`« ${CONNECTORS[st.conn].fr} » no longer made sense here, so the second half left.`); st.conn = null;
  }
  return { st, msg };
}

/* ── French: the tiles ── */
function compTiles(st) {
  const c = compOf(st);
  if (c.attr) return [{ key: "comp", t: agree(c.attr, st), role: "attr" }];
  if (c.whole) return [{ key: "comp", t: c.noun, role: "comp" }];
  const out = [];
  if (c.prep) out.push({ key: "prep", t: c.prep, role: "prep" });
  const neg = st.neg && c.negArt;
  if (c.art) out.push({ key: "art", t: neg ? c.negArt : c.art, role: neg ? "artNeg" : "art" });
  const noun = { key: "comp", t: c.noun, role: c.art ? "comp" : "attr" };
  if (st.adj && c.adj) {
    const A = ADJ[st.adj];
    const a = { key: "adj", t: c.g === "f" ? A.f : A.mv && startsVowelW(c.noun) ? A.mv : A.m, role: "adj" };
    if (A.pos === "before") out.push(a, noun); else out.push(noun, a);
  } else out.push(noun);
  if (neg && startsVowelW(out[out.length - (st.adj && ADJ[st.adj].pos === "before" ? 2 : 1)].t)) out.find(x => x.key === "art").t = "d'";
  return out;
}
export function tilesOf(st) {
  const out = buildBlocks(st).filter(b => b.key !== "art" && b.key !== "comp");
  out.push(...compTiles(st));
  const cl = st.conn && st.q === "none" && clauseFor(st);
  if (cl) {
    const rest = clauseFr(st, cl);
    const elide = st.conn === "parceque" && /^(il|elle|on|ils|elles)\b/.test(rest);
    out.push({ key: "conn", t: elide ? "parce qu'" : CONNECTORS[st.conn].fr, role: "conn" }, { key: "clause", t: rest, role: "clause" });
  }
  return out;
}

export function sentence(tiles, q) {
  let s = "";
  tiles.forEach((b, i) => {
    const next = tiles[i + 1];
    const comma = next?.key === "conn" && /^(mais|donc)$/.test(next.t);   // a comma before mais / donc, not before et / parce que
    const sep = b.t.endsWith("'") || i === tiles.length - 1 ? "" : comma ? ", " : " ";
    s += b.t + sep;
  });
  return s + (q === "none" ? "." : " ?");
}

/* ── English: tokens that carry the same keys as the French tiles (for hover-linking) ── */
const EN = {
  habiter: { base: "live",  s: "lives",  past: "lived", pp: "lived", ing: "living" },
  aimer:   { base: "like",  s: "likes",  past: "liked", pp: "liked", ing: "liking" },
  manger:  { base: "eat",   s: "eats",   past: "ate",   pp: "eaten", ing: "eating", prog: true },
  prendre: { base: "take",  s: "takes",  past: "took",  pp: "taken", ing: "taking" },
  aller:   { base: "go",    s: "goes",   past: "went",  pp: "gone",  ing: "going", ppRecent: "been", prog: true },
  faire:   { base: "do",    s: "does",   past: "did",   pp: "done",  ing: "doing" },
  avoir:   { base: "have",  s: "has",    past: "had",   pp: "had",   ing: "having", ppRecent: "got" },
  etre:    { base: "be" },
};
const TURN = { attr: null, base: "turn", s: "turns", past: "turned", pp: "turned", ppRecent: "turned", ing: "turning", prog: false };
/* the English verb + complement for this state (avoir faim → be hungry; avoir trente ans → be thirty / turned thirty) */
export function enOf(st) {
  const c = compOf(st);
  const E = { ...EN[st.verb], ...(c.en || {}) };
  if (c.attr) E.attr = c.attr.en;
  if (c.enT?.[st.tense] === "turn") Object.assign(E, TURN, { comp: [null, E.attr || "thirty"] });
  return E;
}
const SUBJ = { je: "I", tu: "you", il: "he", elle: "she", nous: "we", vous: "you", ils: "they", elles: "they" };
const third = p => p === "il" || p === "elle";
const be = (p, past) => (past ? (p === "je" || third(p) ? "was" : "were") : p === "je" ? "am" : third(p) ? "is" : "are");
const have = p => (third(p) ? "has" : "have");

export function english(st) {
  const c = compOf(st), E = enOf(st), p = st.person, S = SUBJ[p], q = st.q !== "none";
  const T = []; const push = (t, key) => T.push({ t, key });
  const subj = () => push(S, "subj");

  // the complement (with its adjective)
  const comp = () => {
    if (E.attr) return push(E.attr, "comp");
    const [art, noun] = E.comp;
    if (E.prep) push(E.prep, c.prep ? "prep" : "art");
    const A = st.adj && ADJ[st.adj];
    const aEn = A && (A.enBy?.[c.noun] || A.en);
    if (art) push(art === "a" && /^[aeiou]/.test(aEn || noun) ? "an" : art, "art");
    if (aEn) push(aEn, "adj");
    push(noun, "comp");
  };

  if (st.tense === "futur" || st.tense === "recent" || (st.tense === "present" && (E.prog || E.attr))) {
    // a "be"/"have" auxiliary that inverts in questions
    const aux = st.tense === "recent" ? have(p) : be(p);
    const rest = () => {
      if (st.tense === "futur") { push("going to", "v1"); push(E.base, "v2"); }
      else if (st.tense === "recent") { push("just", "v1"); push(E.ppRecent || E.pp, "v2"); }
      else if (!E.attr) push(E.ing, "v1");
    };
    if (q) { push(aux, "v1"); subj(); } else { subj(); push(aux, "v1"); }
    if (st.neg) push("not", "ne");
    rest();
  } else if (st.tense === "pc" && E.attr) {
    if (q) { push(be(p, true), "v1"); subj(); } else { subj(); push(be(p, true), "v1"); }
    if (st.neg) push("not", "ne");
  } else {
    // simple present / simple past: do-support for questions and negation
    const past = st.tense === "pc";
    const doF = past ? "did" : third(p) ? "does" : "do";
    if (q && st.neg) { push(doF + "n't", "ne"); subj(); push(E.base, "v1"); }
    else if (q) { push(doF, "q"); subj(); push(E.base, "v1"); }
    else if (st.neg) { subj(); push(doF + "n't", "ne"); push(E.base, "v1"); }
    else { subj(); push(past ? E.past : third(p) ? E.s : E.base, "v1"); }
  }
  comp();
  const cl = st.conn && !q && clauseFor(st);
  if (cl) { if (st.conn === "mais" || st.conn === "donc") push(",", "conn"); push(CONNECTORS[st.conn].en, "conn"); push(clauseEn(st, cl), "clause"); }
  return T;
}

export function englishText(st) {
  const T = english(st);
  let s = T.map(x => x.t).join(" ").replace(/ ,/g, ",").replace(/ +/g, " ");
  s = s.charAt(0).toUpperCase() + s.slice(1);
  return s + (st.q !== "none" ? "?" : ".");
}

/* ── which lesson explains a tile ── */
export function lessonFor(tile, st) {
  const c = compOf(st);
  switch (tile.key) {
    case "q": return "est-ce-que-c-est";
    case "subj": return tile.elided ? "contractions-elision" : "pronoms-sujets";
    case "ne": case "pas": return "negation";
    case "v1":
      if (st.tense === "futur") return "futur-proche";
      if (st.tense === "recent") return "passe-recent";
      if (st.tense === "pc") return VERBS[st.verb].aux === "être" ? "pc-etre" : "pc-avoir";
      if (st.verb === "etre") return "etre";
      if (st.verb === "avoir") return "avoir";
      if (["aller", "faire", "prendre"].includes(st.verb)) return "aller-faire-prendre";
      return "verbes-er";
    case "de": return "passe-recent";
    case "v2": return st.tense === "futur" ? "futur-proche" : st.tense === "recent" ? "passe-recent" : VERBS[st.verb].aux === "être" ? "pc-etre" : "pc-avoir";
    case "prep": return "prepositions-lieu";
    case "art": return tile.role === "artNeg" ? "negation" : tile.t === "au" ? "contractions-elision" : tile.t === "du" ? "partitifs" : /^(un|une)$/.test(tile.t) ? "articles-indefinis" : "articles-definis";
    case "comp":
      if (c.attr) return c.cat === "nationalité" ? "nationalite" : "etre";
      if (st.verb === "avoir") return "avoir";
      if (c.whole) return "villes-pays";
      return "articles-indefinis";
    case "adj": return "place-adjectif";
    case "conn": case "clause": return CONNECTORS[st.conn].lesson;
    default: return null;
  }
}
/* tiles you can throw away, and why the others refuse */
export const REFUSE = {
  subj: "French always needs its subject (unlike Spanish: hablo → je parle). It stays.",
  v1: "No verb, no sentence. Change it instead: drop another verb on the sentence.",
  v2: "To change the tense, slide the time puck instead.",
  de: "To change the tense, slide the time puck instead.",
  comp: "The verb needs something after it. Change it instead: pick another complement in the toolbelt.",
  prep: "dans goes with appartement: change the complement to change it.",
  art: "A French noun almost never goes without its determiner (un, le, du…).",
};
export const removable = key => ["q", "ne", "pas", "adj", "conn", "clause"].includes(key);

/* ── the lens: what to notice, specific to this verb and this complement ── */
const CAT_NOTE = {
  "nationalité": "After être, a nationality is an adjective: no capital letter (je suis canadienne, not *Canadienne*), and it agrees with the subject.",
  "état · sentiment": "être + how you feel right now. Spanish has estar for this (estoy cansada); French has only être, for ser AND estar: je suis fatiguée. The adjective agrees with the subject.",
  "trait de caractère": "être + what you're like: personality and appearance. Same verb as for feelings. Adjectives already ending in -e (timide, optimiste) don't change in the feminine.",
  "état civil": "être + marié(e), célibataire, divorcé(e). Spanish says estoy casada; French uses être, and the adjective agrees.",
};
export function noteFor(tile, st) {
  const c = compOf(st), inf = VERBS[st.verb].inf[0];
  if (tile.key === "v1" && st.tense === "present") return { title: `${inf} · présent`, text: PRESENT_NOTE[st.verb] || `${inf} in the present.` };
  if (tile.key === "comp" && c.attr) {
    const a = c.attr, forms = [a.m, a.f, a.pm || (a.m.endsWith("s") ? a.m : a.m + "s"), a.pf || a.f + "s"];
    const heard = a.f !== a.m && a.f !== a.m + "e" ? " The feminine is a different word: learn it with the masculine." : /[nt]$/.test(a.m) && a.f === a.m + (a.m.endsWith("n") ? "ne" : "e") ? " Listen: the feminine is HEARD (the final consonant comes back)." : a.f === a.m ? "" : " The added e is silent: four spellings, one sound.";
    return { title: `être + ${c.cat}`, text: `${CAT_NOTE[c.cat]} ${[...new Set(forms)].join(" · ")}.${heard}` };
  }
  if (tile.key === "comp" && st.verb === "avoir" && c.rule === 1) return { title: "avoir + âge", text: "Age takes avoir, like Spanish tener: j'ai trente ans (never *je suis trente*). And ans is always said: j'ai trente ans, not *j'ai trente*. In English it's be: I'm thirty; « j'ai eu trente ans » = I turned thirty." };
  if (tile.key === "comp" && st.verb === "avoir" && c.rule === 2) return { title: "avoir faim / soif", text: "Like Spanish (tener hambre), unlike English (I'm hungry): avoir + a noun, with no article. j'ai faim, not *j'ai la faim*, not *je suis faim*." };
  if (tile.key === "comp" && st.verb === "avoir" && c.rule === 3) return { title: "avoir froid / chaud", text: "A person who feels cold or hot: avoir froid, avoir chaud (tener frío). The weather is different: il fait froid. And « je suis chaud » means something else entirely, so stick to avoir!" };
  if (tile.key === "comp" && st.verb === "avoir") return { title: "avoir + nom", text: "avoir + an article + a noun, like English: j'ai un chat. In the negative, un / une / des become de: je n'ai pas de chat." };
  if (tile.key === "conn") {
    const L = { et: "et = and: it adds a second idea. No comma before et.",
                mais: "mais = but: the second idea contrasts with the first. A comma goes before mais.",
                parceque: "parce que = because: the reason comes after it. Before il, elle, on, ils, elles it becomes parce qu' (parce qu'il fait froid).",
                donc: "donc = so: the consequence comes after it. A comma goes before donc." };
    return { title: `Lien · ${CONNECTORS[st.conn].fr}`, text: L[st.conn] };
  }
  if (tile.key === "clause") return { title: "La suite", text: "The second idea has its own subject and verb. It keeps the sentence's subject (je … je, nous … nous), so the verb is conjugated for the same person." };
  if (tile.key === "prep") return { title: "dans", text: "dans = inside a place: dans un appartement, dans une maison. For a city it's à (à Montréal); for a country, au / en (au Canada, en France)." };
  if (tile.key === "comp" && st.verb === "faire" && c.noun === "sport") return { title: "faire du sport", text: "A fixed expression: faire + du (de + le) + the activity. No adjective here: you'd say faire beaucoup de sport (a quantity) instead. In the negative, du → de: je ne fais pas de sport." };
  return explain(tile, { ...st, blocks: tilesOf(st) });
}

export function lensOf(tile, st) {
  const v = VERBS[st.verb], c = compOf(st);
  if (tile.key === "v1" && st.tense === "present" && v.group === "-er" && st.verb !== "aller") {
    const form = tile.t.toLowerCase();
    const longest = ["ent", "ons", "ez", "es", "e"].find(e => form.endsWith(e)) || "";
    const stem = form.slice(0, form.length - longest.length);
    const silent = ["e", "es", "ent"].includes(longest);
    return { parts: [{ t: stem, k: "stem", label: "radical" }, { t: longest, k: silent ? "silent" : "end", label: silent ? "terminaison muette" : "terminaison entendue" }],
             text: silent ? `The ending -${longest} is written but NOT heard: ${form} sounds like the stem alone.` : `The ending -${longest} is heard: [${longest === "ons" ? "ɔ̃" : "e"}].` };
  }
  if (tile.key === "v1" && st.tense === "present") return { parts: [{ t: tile.t, k: "whole", label: "irrégulier" }], text: "" };
  if (tile.key === "subj" && tile.elided) return { parts: [{ t: "j", k: "stem", label: "je…" }, { t: "e", k: "silent", label: "…le e tombe" }, { t: "'", k: "end", label: "apostrophe" }], text: "je + a vowel: the e drops and an apostrophe takes its place. j'ai, j'habite, j'aime." };
  if (tile.key === "ne" && tile.elided) return { parts: [{ t: "n", k: "stem", label: "ne…" }, { t: "e", k: "silent", label: "…le e tombe" }, { t: "'", k: "end", label: "apostrophe" }], text: "ne + a vowel → n'. Je n'ai pas, il n'y a pas." };
  if (tile.key === "art" && tile.t === "du") return { parts: [{ t: "de", k: "stem", label: "de" }, { t: "+", k: "op" }, { t: "le", k: "end", label: "le" }], text: "du is de + le fused together: try it in the Laboratoire des fusions below." };
  if (tile.key === "art" && tile.t === "au") return { parts: [{ t: "à", k: "stem", label: "à" }, { t: "+", k: "op" }, { t: "le", k: "end", label: "le" }], text: `au is à + le: never *à le cinéma*.${st.adj ? " The adjective doesn't change that: au nouveau cinéma." : ""}` };
  if (tile.key === "q") return { parts: [{ t: "est", k: "stem", label: "is" }, { t: "ce", k: "end", label: "it" }, { t: "que", k: "end", label: "that" }], text: "Literally « is it that… ». It's just a question marker: nothing else in the sentence moves." };
  if (tile.key === "comp" && c.attr && tile.t !== c.attr.m) {
    const base = c.attr.m.endsWith("s") && !c.attr.f.startsWith(c.attr.m) ? c.attr.m : c.attr.m;
    if (tile.t.startsWith(base) && tile.t !== base) return { parts: [{ t: base, k: "stem", label: "masculin" }, { t: tile.t.slice(base.length), k: /^(e|es|s)$/.test(tile.t.slice(base.length)) ? "silent" : "end", label: "accord" }], text: "" };
    return { parts: [{ t: tile.t, k: "whole", label: "accord" }], text: "" };
  }
  if (tile.key === "adj" && st.adj) {
    const A = ADJ[st.adj];
    if (A.mv && tile.t === A.mv) return { parts: [{ t: A.m, k: "stem", label: "masculin" }, { t: "→", k: "op" }, { t: A.mv, k: "end", label: "devant une voyelle" }],
      text: `Before a vowel, ${A.m} → ${A.mv} so the words flow: un ${A.mv} ${c.noun}. Only beau, nouveau and vieux do this.` };
    if (tile.t === A.m) return { parts: [{ t: tile.t, k: "whole", label: "masculin" }], text: `Masculine noun → ${A.m}. ${A.pos === "before" ? "Short and common: it goes BEFORE the noun." : "Like most adjectives, it goes AFTER the noun."}` };
    const regular = tile.t === A.m + "e";
    return { parts: regular ? [{ t: A.m, k: "stem", label: "masculin" }, { t: "e", k: "end", label: "+ e féminin" }] : [{ t: tile.t, k: "whole", label: `féminin de ${A.m}` }],
             text: `Feminine noun → ${tile.t}. ${A.pos === "before" ? "It goes BEFORE the noun (petit, grand, beau, nouveau, vieux, long…)." : "It goes AFTER the noun."}` };
  }
  if (tile.key === "v2" && tile.role === "pp" && v.aux === "être" && tile.t !== v.pp[0]) {
    return { parts: [{ t: v.pp[0], k: "stem", label: "participe" }, { t: tile.t.slice(v.pp[0].length), k: "silent", label: "accord (muet)" }], text: "With être, the participle agrees with the subject like an adjective, and you don't hear it." };
  }
  return { parts: [{ t: tile.t, k: "whole" }], text: "" };
}

/* ── le laboratoire des fusions ── */
export const ATOMS_A = ["de", "à", "le", "la", "je", "ne", "que", "si", "ce"];
export const ATOMS_B = ["le", "les", "la", "ami", "école", "hôtel", "héros", "aime", "est", "il", "elle", "eau"];
const FUSE = {
  "de+le":    { r: "du",      ipa: "dy",        why: "de + le always fuse: du pain, près du métro." },
  "de+les":   { r: "des",     ipa: "de",        why: "de + les → des: à côté des magasins." },
  "à+le":     { r: "au",      ipa: "o",         why: "à + le → au: au cinéma, au Canada." },
  "à+les":    { r: "aux",     ipa: "o",         why: "à + les → aux: aux États-Unis, aux‿amis [o.z‿a.mi]." },
  "le+ami":   { r: "l'ami",   ipa: "la.mi",     why: "Élision: le loses its e before a vowel." },
  "la+école": { r: "l'école", ipa: "le.kɔl",    why: "Élision: la loses its a before a vowel." },
  "le+hôtel": { r: "l'hôtel", ipa: "lo.tɛl",    why: "h muet: the h is silent AND invisible to grammar, so élision happens." },
  "je+aime":  { r: "j'aime",  ipa: "ʒɛm",       why: "je + a vowel → j'." },
  "ne+est":   { r: "n'est",   ipa: "nɛ",        why: "ne + a vowel → n': ce n'est pas." },
  "que+il":   { r: "qu'il",   ipa: "kil",       why: "que + a vowel → qu'." },
  "que+elle": { r: "qu'elle", ipa: "kɛl",       why: "que + a vowel → qu'." },
  "si+il":    { r: "s'il",    ipa: "sil",       why: "si only elides before il / ils: s'il vous plaît!" },
  "ce+est":   { r: "c'est",   ipa: "sɛ",        why: "ce + est → c'est, the most frequent fusion of all." },
  "de+eau":   { r: "d'eau",   ipa: "do",        why: "de + a vowel → d': un verre d'eau." },
  "de+ami":   { r: "d'ami",   ipa: "da.mi",     why: "de + a vowel → d'." },
  "la+ami":   { r: "l'amie",  ipa: "la.mi",     why: "Élision works for la too (l'amie, a female friend)." },
};
const STABLE = {
  "de+la":    "de + la stays apart: de la farine. Only le and les fuse.",
  "à+la":     "à + la stays apart: à la plage. Only le and les fuse.",
  "le+héros": "h aspiré! No élision, no liaison: le héros. (Otherwise it would sound like les zéros.)",
  "la+héros": "h aspiré: no élision (and héros is masculine: le héros).",
  "si+elle":  "si only elides before il / ils: si elle vient.",
  "je+est":   "je + est? The verb doesn't match: je suis.",
};
export function fuse(a, b) {
  const k = `${a}+${b}`;
  if (FUSE[k]) return { ok: true, ...FUSE[k] };
  if (STABLE[k]) return { ok: false, why: STABLE[k] };
  return { ok: false, why: `No reaction: ${a} and ${b} stay as they are.` };
}
export const FUSION_COUNT = Object.keys(FUSE).length;
export const FUSION_RESULTS = Object.values(FUSE).map(f => f.r);

/* ── défis: an English sentence to build with your hands ── */
export const DEFIS = [
  { en: "I don't have a black cat.",              s: { person: "je", verb: "avoir", comp: "chat", tense: "present", neg: true, adj: "noir" } },
  { en: "I'm tired, but I have work to do.",       s: { person: "je", verb: "etre", comp: "fatigue", tense: "present", neg: false, conn: "mais" } },
  { en: "Are you hungry? (tu)",                   s: { person: "tu", verb: "avoir", comp: "faim", tense: "present", neg: false, q: "any" } },
  { en: "She's eating a sweet crêpe.",            s: { person: "elle", verb: "manger", tense: "present", neg: false, adj: "sucre" } },
  { en: "We (women) were happy.",                 s: { person: "nous", fem: true, verb: "etre", comp: "content", tense: "pc", neg: false } },
  { en: "I live in a beautiful apartment.",       s: { person: "je", verb: "habiter", comp: "appart", tense: "present", neg: false, adj: "beau" } },
  { en: "He's going to turn thirty, so he's going to have a party.", s: { person: "il", verb: "avoir", comp: "ans", tense: "futur", neg: false, conn: "donc" } },
  { en: "They (women) went to the new cinema.",   s: { person: "elles", verb: "aller", tense: "pc", neg: false, adj: "nouveau" } },
  { en: "I'm not hungry because I've just eaten.", s: { person: "je", verb: "avoir", comp: "faim", tense: "present", neg: true, conn: "parceque" } },
  { en: "You (vous) didn't do sports.",            s: { person: "vous", verb: "faire", comp: "sport", tense: "pc", neg: true } },
];
export function defiDone(st, d) {
  const comp = d.s.comp || defaultComp(d.s.verb);
  return Object.entries(d.s).every(([k, v]) => (k === "q" ? (v === "any" ? st.q !== "none" : st.q === v) : (st[k] ?? null) === v))
    && st.comp === comp && (d.s.q ? true : st.q === "none") && (d.s.adj ? true : !st.adj) && (d.s.conn ? true : !st.conn);
}

export { PERSONS };
