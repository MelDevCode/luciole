/* Luciole · « Ce qu'on écrit, ce qu'on dit »: written French next to
   careful speech and everyday speech.
   Each phrase:
     w     the written sentence; {…} marks what everyday speech drops
           (« J{e} {ne} sais pas. » → the e of je and ne disappear)
     oral  how it's said every day, in the usual informal spelling
     ipaOral  its IPA, by hand: Luciole's engine transcribes careful
           French; these reductions are what this page teaches
     en    the meaning      tags  which CHANGES happen (keys below)
     ipa   (optional) the careful IPA by hand, where the engine gets it wrong
   Otherwise the careful IPA is made on the server by the engine (page.js).
   Safe on server and browser.                                            */

export const CHANGES = {
  ne:       { label: "ne disparaît",  en: "The ne of the negation is dropped: je ne sais pas → je sais pas." },
  e:        { label: "e muet",         en: "The e of je, le, de, que, ce, me, te disappears: je m'appelle → j'm'appelle." },
  ch:       { label: "j → ch",         en: "Without its e, je touches the next consonant. Before s, p, t, k or f it sounds [ʃ]: je suis → chuis." },
  tu:       { label: "tu → t'",        en: "Before a vowel, tu loses its u: tu as → t'as." },
  il:       { label: "il → i",         en: "il and ils lose their l before a consonant (il fait → i fait), and the il of il faut often disappears (faut)." },
  ya:       { label: "il y a → y a",   en: "il y a becomes y a [ja]." },
  liaison:  { label: "pas de liaison", en: "Optional liaisons are usually skipped in everyday speech: pas‿encore → pas encore." },
  question: { label: "question",       en: "Est-ce que disappears: the sentence stays the same and the voice goes up at the end." },
};

export const LEVELS = ["A1", "A2"];

export const PHRASES = {
  A1: [
    { w: "J{e} {ne} sais pas.",            oral: "Chais pas.",               ipaOral: "ʃɛ pa",                 en: "I don't know.",            tags: ["ne", "e", "ch"] },
    { w: "J{e} suis canadienne.",          oral: "Chuis canadienne.",        ipaOral: "ʃɥi ka.na.djɛn",        en: "I'm Canadian.",            tags: ["e", "ch"] },
    { w: "J{e} m'appelle Melissa.",        oral: "J'm'appelle Melissa.",     ipaOral: "ʒma.pɛl me.li.sa",      en: "My name is Melissa.",      tags: ["e"], ipa: "ʒə ma.pɛl me.li.sa" },
    { w: "Tu es d'où ?",                   oral: "T'es d'où ?",              ipaOral: "tɛ du",                 en: "Where are you from?",      tags: ["tu"] },
    { w: "Tu as quel âge ?",               oral: "T'as quel âge ?",          ipaOral: "ta kɛ.l⁀aʒ",            en: "How old are you?",         tags: ["tu"] },
    { w: "Il y a un café ici.",            oral: "Y a un café ici.",         ipaOral: "ja œ̃ ka.fe i.si",       en: "There's a café here.",     tags: ["ya"] },
    { w: "J{e} {ne} parle pas anglais.",   oral: "J'parle pas anglais.",     ipaOral: "ʃpaʁl pa ɑ̃.ɡle",        en: "I don't speak English.",   tags: ["ne", "e", "ch"] },
    { w: "J{e} {ne} comprends pas.",       oral: "J'comprends pas.",         ipaOral: "ʃkɔ̃.pʁɑ̃ pa",            en: "I don't understand.",      tags: ["ne", "e", "ch"] },
    { w: "I{l} {ne} travaille pas.",       oral: "I travaille pas.",         ipaOral: "i tʁa.vaj pa",          en: "He doesn't work.",         tags: ["ne", "il"] },
    { w: "I{l} fait beau aujourd'hui.",    oral: "I fait beau aujourd'hui.", ipaOral: "i fɛ bo o.ʒuʁ.dɥi",     en: "It's nice out today.",     tags: ["il"] },
    { w: "C{e} {n'}est pas grave.",        oral: "C'est pas grave.",         ipaOral: "sɛ pa ɡʁav",            en: "It's no big deal.",        tags: ["ne"] },
    { w: "Qu'est-ce qu{e} tu fais ?",      oral: "Qu'est-ce qu'tu fais ?",   ipaOral: "kɛsk ty fɛ",            en: "What are you doing?",      tags: ["e"] },
  ],
  A2: [
    { w: "J{e} {ne} sais pas c{e} que j{e} veux.", oral: "Chais pas c'que j'veux.", ipaOral: "ʃɛ pa skə ʒvø",     en: "I don't know what I want.",   tags: ["ne", "e", "ch"] },
    { w: "Tu sais, j{e} {ne} suis pas sûr.", oral: "Tu sais, chuis pas sûr.",  ipaOral: "ty sɛ ʃɥi pa syʁ",      en: "You know, I'm not sure.",     tags: ["ne", "e", "ch"] },
    { w: "J{e} {ne} crois pas.",             oral: "J'crois pas.",             ipaOral: "ʃkʁwa pa",              en: "I don't think so.",           tags: ["ne", "e", "ch"] },
    { w: "J{e} suis en train d{e} manger.",  oral: "Chuis en train d'manger.", ipaOral: "ʃɥi ɑ̃ tʁɛ̃ dmɑ̃.ʒe",    en: "I'm eating (right now).",     tags: ["e", "ch"] },
    { w: "J{e} vais t{e} le dire.",          oral: "J'vais t'le dire.",        ipaOral: "ʒvɛ tlə diʁ",           en: "I'll tell you.",              tags: ["e"] },
    { w: "Tu {ne} veux pas v{e}nir ?",       oral: "Tu veux pas v'nir ?",      ipaOral: "ty vø pa vniʁ",         en: "Don't you want to come?",     tags: ["ne", "e"] },
    { w: "Tu as vu c{e} film ?",             oral: "T'as vu c'film ?",         ipaOral: "ta vy sfilm",           en: "Did you see this film?",      tags: ["tu", "e"] },
    { w: "I{ls} {ne} sont pas là.",          oral: "I sont pas là.",           ipaOral: "i sɔ̃ pa la",            en: "They aren't here.",           tags: ["ne", "il"] },
    { w: "{Il} faut qu{e} je parte.",        oral: "Faut qu'je parte.",        ipaOral: "fo kʒə paʁt",           en: "I have to go.",               tags: ["il", "e"] },
    { w: "{Il ne} faut pas oublier.",        oral: "Faut pas oublier.",        ipaOral: "fo pa u.bli.je",        en: "You mustn't forget.",         tags: ["il", "ne"] },
    { w: "{Il n'}y a plus d{e} pain.",       oral: "Y a plus d'pain.",         ipaOral: "ja ply dpɛ̃",            en: "There's no more bread.",      tags: ["ya", "ne", "e"], ipa: "il nja ply də pɛ̃" },
    { w: "Qu'est-ce qu'{il }y a ?",          oral: "Qu'est-ce qu'y a ?",       ipaOral: "kɛs kja",               en: "What's the matter?",          tags: ["ya"], ipa: "kɛs ki.l⁀i.ja" },
    { w: "Elle {n'}est pas encore arrivée.", oral: "Elle est pas encore arrivée.", ipaOral: "ɛ.l⁀ɛ pa ɑ̃.kɔ.ʁ⁀a.ʁi.ve", en: "She hasn't arrived yet.", tags: ["ne", "liaison"] },
    { w: "{Est-ce que} tu peux m'aider ?",   oral: "Tu peux m'aider ?",        ipaOral: "ty pø mɛ.de ↗",         en: "Can you help me?",            tags: ["question"] },
  ],
};

/** "J{e} {ne} sais pas." → "Je ne sais pas." (the written sentence, whole) */
export const plainWritten = w => w.replace(/[{}]/g, "");

/** "J{e} {ne} sais pas." → [{ t: "J" }, { t: "e", drop: true }, { t: " " }, …] */
export const writtenParts = w => w.split(/(\{[^}]*\})/).filter(Boolean)
  .map(t => (t.startsWith("{") ? { t: t.slice(1, -1), drop: true } : { t }));
