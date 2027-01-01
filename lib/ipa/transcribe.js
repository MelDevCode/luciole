/* =========================================================
   Luciole · IPA: text → transcription (SERVER ONLY)
   transcribe("Les enfants ont faim.") → {
     v: 1, text,
     words: [{ t: "Les", ipa: "le", src: "dict", pos, lemma, parts, link: {...}, pause, before }, …],
     ipa:   "le.z‿ɑ̃.fɑ̃ ɔ̃ fɛ̃"
   }
   A word can also have:
     br    the text goes to a new line after it (1) or to a new paragraph (2)
     lead  an opening mark written before it: ( [ « “
   Steps
     1. cut the text into words (keeping l', qu', hyphens, punctuation)
     2. each word: fixed expression → dictionary → conjugated / plural /
        feminine form → spelling rules (and we keep which letters are silent)
     3. between each pair of words: liaison, enchaînement or nothing
        (lib/ipa/liaison.js holds those rules)
   Used by app/api/ipa/route.js and by the translator.
   ========================================================= */
import "server-only";
import { lookup, EXPRESSIONS, normalizeWord } from "./lexicon";
import { g2p, plain, syllabify } from "./rules";
import { decideLink, ipaLine } from "./liaison";
import { frenchNumber, parseNumber } from "@/lib/nombres";

export const IPA_VERSION = 5;   // raise it when the rules change: saved translations get their IPA again (5: line breaks kept, no link across them; 2: est-ce, quel + vowel, compound numbers; 3: no liaison before w-words; 4: no ː or ̥ from Wiktionary, soir/théâtre fixed)
export const MAX_IPA_CHARS = 5000;

// l', d', qu'… : the elided little word and its sound
const ELISION = { l: "l", d: "d", j: "ʒ", m: "m", t: "t", s: "s", c: "s", n: "n", qu: "k", jusqu: "ʒys.k", lorsqu: "lɔʁs.k", puisqu: "pɥis.k", quoiqu: "kwa.k", presqu: "pʁɛs.k" };
const ELISION_POS = { l: "article", d: "préposition", j: "pronom", m: "pronom", t: "pronom", s: "pronom", c: "pronom", n: "adverbe", qu: "conjonction" };

const WORD = /[\p{L}\d]+(?:['’][\p{L}]+)*(?:[-'’][\p{L}\d]+)*['’]?/gu;
const PAUSE = /[.!?…;:]/;
const OPENING = /[([{«“][\s([{«“]*$/;   // opening marks at the end of a separator belong to the next word

/** What stands between two words → { sep, br, lead }: the marks that stay with
    the word before, the line break (0, 1, or 2 for a new paragraph), and the
    marks that go in front of the next word: " ?\n\n[" → " ?", 2, "[" */
function splitSep(raw) {
  const lines = raw.split(/\r?\n/);
  if (lines.length > 1) return { sep: lines[0], br: lines.length > 2 ? 2 : 1, lead: lines[lines.length - 1] };
  const at = raw.search(OPENING);
  return at < 0 ? { sep: raw, br: 0, lead: "" } : { sep: raw.slice(0, at), br: 0, lead: raw.slice(at) };
}

/** One written word (no spaces, maybe hyphens / apostrophes) → word objects (several if hyphenated) */
function readWord(raw, sentenceStart) {
  const key = normalizeWord(raw);

  // a number written in digits: 22 → vingt-deux
  const num = parseNumber(raw);
  if (num !== null && /^\d+$/.test(raw)) {
    const spelled = frenchNumber(num).words;
    const parts = spelled.split(" ").flatMap(p => readWord(p, false));
    const lastPart = parts[parts.length - 1];
    return [{ t: raw, spelled, ipa: parts.map(p => p.ipa).join(" ").replace(/ /g, "."), src: "nombre", pos: ["nombre"], lemma: lastPart.lemma }];
  }

  // 1. the dictionary knows the whole thing (aujourd'hui, c'est, peut-être, quelqu'un)
  if (EXPRESSIONS[key]) return [{ t: raw, ipa: EXPRESSIONS[key], src: "expr", pos: ["expression"], lemma: key }];
  const whole = lookup(key);
  if (whole) return [word(raw, whole)];

  // 2. elision: l'ami, qu'il, jusqu'à
  const el = key.match(/^(l|d|j|m|t|s|c|n|qu|jusqu|lorsqu|puisqu|quoiqu|presqu)'(.+)$/);
  if (el) {
    const rest = readWord(raw.slice(el[1].length + 1), false);
    const first = rest[0];
    const inner = first.elided ?? { t: "", ipa: "" };      // two in a row, in speech or songs: d'l'amour, c'n'est
    return [{ ...first, t: raw.slice(0, el[1].length + 1) + first.t,
      ipa: syllabify(ELISION[el[1]] + plain(first.ipa)), elided: { t: raw.slice(0, el[1].length + 1) + inner.t, ipa: ELISION[el[1]] + inner.ipa, pos: ELISION_POS[el[1]] } },
      ...rest.slice(1)];
  }

  // 3. hyphens: est-ce, ont-ils, a-t-il, vingt-deux
  if (key.includes("-")) {
    const parts = raw.split("-").filter(Boolean);
    const out = [];
    parts.forEach((part, i) => {
      if (normalizeWord(part) === "t" && i > 0 && i < parts.length - 1) { out.push({ t: "t", ipa: "t", src: "regles", pos: ["euphonique"], lemma: "t", euphonic: true }); return; }
      const w = readWord(part, sentenceStart && i === 0)[0];
      // vingt-deux: the t of vingt is pronounced inside 21-29
      if (normalizeWord(part) === "vingt" && i < parts.length - 1) w.ipa = "vɛ̃t";
      out.push(w);
    });
    out.forEach((w, i) => { if (i > 0) w.hyphen = true; });
    return out;
  }

  // 4. the spelling rules
  const r = g2p(key);
  return [{ t: raw, ipa: r.ipa, src: "regles", pos: [], lemma: key, parts: r.parts }];
}

function word(raw, hit) {
  const w = { t: raw, ipa: hit.ipa, src: hit.src, pos: hit.pos, lemma: hit.lemma };
  if (hit.plural) w.plural = true;
  if (hit.feminine) w.feminine = true;
  // which letters are silent: only if the spelling rules agree with the dictionary
  const r = g2p(normalizeWord(raw));
  if (plain(r.ipa) === plain(hit.ipa)) w.parts = r.parts;
  return w;
}

/** Multi-word expressions first: "s'il vous plaît", "il y a", "tout à fait" (up to 4 words) */
function matchExpression(tokens, i) {
  for (let n = 4; n >= 2; n--) {
    const slice = tokens.slice(i, i + n);
    if (slice.length < n || slice.some((t, k) => k < n - 1 && (t.sep.trim() !== "" || t.sep.includes("\n")))) continue;
    const key = normalizeWord(slice.map((t, k) => t.raw + (k < n - 1 ? t.sep : "")).join("")).replace(/\s+/g, " ");
    if (EXPRESSIONS[key]) return { n, ipa: EXPRESSIONS[key], key };
    const hit = n <= 3 ? lookup(key) : null;                 // the dictionary has some too: "pomme de terre"
    if (hit && key.includes(" ")) return { n, ipa: hit.ipa, key };
  }
  return null;
}

/** Text → transcription */
export function transcribe(text) {
  const src = String(text || "").slice(0, MAX_IPA_CHARS);
  // 1. tokens: { raw, sep } where sep = what follows the word (spaces, punctuation)
  const tokens = [];
  let lead = "", last = 0, m;
  WORD.lastIndex = 0;
  while ((m = WORD.exec(src))) {
    if (!tokens.length) lead = src.slice(0, m.index);
    else tokens[tokens.length - 1].sep = src.slice(last, m.index);
    tokens.push({ raw: m[0], sep: "" });
    last = m.index + m[0].length;
  }
  if (tokens.length) tokens[tokens.length - 1].sep = src.slice(last);

  // 2. words
  const words = [];
  let sentenceStart = true;
  let before = splitSep(`\n${lead}`).lead;      // marks to write in front of the next word
  for (let i = 0; i < tokens.length; i++) {
    const expr = matchExpression(tokens, i);
    let ws;
    if (expr) {
      const raw = tokens.slice(i, i + expr.n).map((t, k) => t.raw + (k < expr.n - 1 ? t.sep : "")).join("");
      ws = [{ t: raw, ipa: expr.ipa, src: "expr", pos: ["expression"], lemma: expr.key }];
      i += expr.n - 1;
    } else {
      ws = readWord(tokens[i].raw, sentenceStart);
    }
    const sep = tokens[i].sep;
    const cut = splitSep(sep);
    if (before.trim()) ws[0].lead = before;
    before = cut.lead;
    ws.forEach((w, k) => {
      w.sep = k === ws.length - 1 ? cut.sep : "-";
      if (k === ws.length - 1 && cut.br && i < tokens.length - 1) w.br = cut.br;
      if (k === ws.length - 1 && PAUSE.test(sep)) w.pause = /[.!?…]/.test(sep) ? "‖" : "|";
      else if (k === ws.length - 1 && /[,()«»"—–]/.test(sep)) w.pause = "|";
      words.push(w);
    });
    sentenceStart = /[.!?…]/.test(sep) || cut.br > 0;
  }

  // 3. links between neighbours (never across punctuation or a line break)
  words.forEach((w, i) => {
    const next = words[i + 1];
    if (!next || w.pause || w.br) return;
    const link = decideLink(w, next, { before: words[i - 1], hyphen: !!next.hyphen, sentenceStart: i === 0 || !!words[i - 1].pause || !!words[i - 1].br });
    if (link.type || link.prevAlone !== w.ipa) w.link = link;
  });

  return { v: IPA_VERSION, text: src, lead, words, ipa: ipaLine(words) };
}
