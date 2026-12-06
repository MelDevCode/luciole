/* =========================================================
   Luciole · Dictionnaire engine (SERVER ONLY)
   Loads data/dict.json (16 MB) ONCE into the Node server's memory, then
   answers searches and suggestions in milliseconds. The browser never
   downloads the dictionary: it only receives the few results it asks for.

   Used by: app/api/dictionnaire/route.js and app/dictionnaire/page.js.
   Never import this from a "use client" file (it uses the file system).

   Entry format in dict.json (compact arrays to save space):
     [word, pos (French label), gender m|f|mf|mp|fp, article, ipa,
      feminine, audio path, glosses ("text|register")]
   Conjugation format (conj[verb]):
     [aux "a"|"e", participle [written, ipa], present, imparfait, futur]
     each tense = 6 × [written, ipa] or null; [brackets] = silent letters
   ========================================================= */
import fs from "node:fs";
import path from "node:path";
import { WORDS } from "./words";
import { fold } from "./fold";
import { verbGroup, COMMON_VERBS } from "./tenses";

let D = null;   // the loaded dictionary { audio, e, k, conj }

function data() {
  if (!D) {
    const file = path.join(process.cwd(), "data", "dict.json");
    D = JSON.parse(fs.readFileSync(file, "utf8"));
  }
  return D;
}

export const entryCount = () => data().e.length;

/** The raw loaded dictionary, for other server engines (lib/ipa reads the IPA from it) */
export const rawDictionary = () => data();

/* ---------- helpers ---------- */

// "  To Eat " → "eat"
function normalize(text) {
  return text.trim().toLowerCase().replace(/\s+/g, " ").replace(/^(to|the|a|an) /, "");
}

// US ↔ UK spellings: cozy/cosy, color/colour, organize/organise
function spellingVariants(word) {
  const v = new Set([word]);
  v.add(word.replace(/z/g, "s"));
  v.add(word.replace(/([^aeiou])s([yei])/g, "$1z$2"));
  v.add(word.replace(/or$/, "our"));
  v.add(word.replace(/our$/, "or"));
  v.add(word.replace(/ize$/, "ise"));
  v.add(word.replace(/ise$/, "ize"));
  return [...v];
}

const FRENCH_CHARS = /[àâäçéèêëîïôöùûüœæ]/i;

// Turn a compact entry into a readable object (what the browser receives)
function entry(i) {
  const d = data();
  const [fr, pos, g, art, ipa, fem, audio, glosses] = d.e[i];
  return {
    fr, pos, g, art, ipa, fem,
    audio: audio ? (/^https?:/.test(audio) ? audio : d.audio + audio) : "",
    senses: glosses.map(s => { const [text, reg] = s.split("|"); return { text, reg: reg || "" }; }),
    verb: pos === "verbe" ? verbInfo(fr) : null,
  };
}

// Small summary for the result card: { aux, group } (null if no table)
function verbInfo(verb) {
  const c = data().conj[verb];
  if (!c) return null;
  return { aux: c[0], group: verbGroup(verb, c[2][3]?.[0]) };
}

/* ---------- indexes, built on first use ---------- */
let frIndex = null, frFold = null, commonFrench = null, curated = null;

function indexes() {
  if (frIndex) return;
  const d = data();
  frIndex = new Map();
  frFold = new Map();
  d.e.forEach((e, i) => {
    const key = e[0].toLowerCase(), f = fold(e[0]);
    if (!frIndex.has(key)) frIndex.set(key, []);
    frIndex.get(key).push(i);
    if (!frFold.has(f)) frFold.set(f, []);
    frFold.get(f).push(i);
  });
  // French words that are the #1 translation of some English word = "common" French words
  commonFrench = new Set();
  for (const ids of Object.values(d.k)) commonFrench.add(fold(d.e[ids[0]][0]));
  // Hand-picked words: English key → curated entry
  curated = new Map();
  for (const w of WORDS) for (const key of [w.en, ...(w.alt || [])]) curated.set(key.toLowerCase(), w);
}

/* Accent-insensitive: "fenetre" finds fenêtre, "peche" finds pêche, péché, pêcher.
   The exact spelling (if typed) comes first, then the other accented forms. */
function frenchLookup(word) {
  indexes();
  const exact = frIndex.get(word) || [];
  const loose = (frFold.get(fold(word)) || []).filter(i => !exact.includes(i));
  return [...exact, ...loose];
}

// Hand-picked word that isn't in Wiktionary: show it from words.js
function curatedToEntry(w) {
  return {
    fr: w.fr, pos: w.pos, g: w.g || "", art: w.art || "",
    ipa: w.art ? w.ipa.replace(/^(lə |la |l)/, "") : w.ipa,
    fem: w.fem?.fr || "", audio: "", note: w.note,
    senses: [{ text: w.en, reg: "" }], verb: w.pos === "verbe" ? verbInfo(w.fr) : null,
  };
}

function searchEnglish(rawQuery, term) {
  indexes();
  const d = data();
  const wantsVerb = /^\s*to\s/i.test(rawQuery);
  let ids = [];
  let pick = null;
  for (const v of spellingVariants(term)) {
    if (!pick && curated.has(v)) pick = curated.get(v);
    if (!ids.length && d.k[v]) ids = d.k[v].slice();
  }
  let results = ids.map(entry);
  if (wantsVerb) results.sort((a, b) => (b.pos === "verbe") - (a.pos === "verbe"));   // "to run" → verbs first

  // The hand-picked translation goes first, using the Wiktionary version if we have it
  if (pick) {
    const fromDict = frenchLookup(pick.fr.toLowerCase()).map(entry).find(e => e.pos === pick.pos) || null;
    const top = fromDict ? { ...fromDict, art: pick.art ?? fromDict.art, note: pick.note } : curatedToEntry(pick);
    results = [top, ...results.filter(r => r.fr !== top.fr || r.pos !== top.pos)];
  }
  return results;
}

/* ---------- search: English AND French, the result is always French ----------
   lang: "auto" | "en" | "fr". Returns { term, lang, results, other }
   other = the same word in the other language, if it gives a different French word */
export function search(rawQuery, lang = "auto", max = 8) {
  const term = normalize(rawQuery);
  if (!term) return { term, lang, results: [], other: null };
  indexes();
  const en = searchEnglish(rawQuery, term);
  let fr = frenchLookup(term).map(entry);

  // A conjugated form? "irai" → aller. Add the verb after the real headwords.
  // When the word is ALSO a real headword ("pomme"), keep only common verbs
  // (être for "est": yes · pommer for "pomme": no, too rare to be useful)
  const isHeadword = (frIndex.get(term) || []).length > 0;
  const formOf = lang === "en" ? [] : formsOf(term).filter(f => !isHeadword || COMMON_VERBS.has(f.verb));
  const commonForm = formOf.some(f => COMMON_VERBS.has(f.verb));     // "mange" → manger: French, not English
  for (const f of formOf) {
    if (fr.some(r => r.fr === f.verb && r.pos === "verbe")) continue;
    const verbEntry = (frIndex.get(f.verb) || []).map(entry).find(r => r.pos === "verbe");
    if (verbEntry) fr.push(verbEntry);
  }

  let use;
  if (lang === "en" || lang === "fr") use = lang;
  else if (!en.length) use = "fr";
  else if (!fr.length) use = "en";
  else use = FRENCH_CHARS.test(term) || commonFrench.has(fold(term)) || commonForm ? "fr" : "en";

  const results = (use === "fr" ? fr : en).slice(0, max);
  const otherList = use === "fr" ? en : fr;
  const other = otherList.length && results.length && otherList[0].fr !== results[0].fr
    ? { lang: use === "fr" ? "en" : "fr", word: (otherList[0].art || "") + otherList[0].fr } : null;
  return { term, lang: use, results, other, formOf: use === "fr" ? formOf : [] };
}

/* ---------- conjugated forms → verb ----------
   Built from the tables on first use (no extra data in the file).
   Accent-insensitive key: "etais" finds étais.                          */
const TENSE_KEYS = ["present", "imparfait", "futur"];
let formIndex = null;

function buildFormIndex() {
  formIndex = new Map();
  const add = (written, verb, tense, n) => {
    const plain = written.replace(/[[\]]/g, "");
    const key = fold(plain);
    if (!formIndex.has(key)) formIndex.set(key, []);
    formIndex.get(key).push({ verb, tense, n, plain });
  };
  for (const [verb, c] of Object.entries(data().conj)) {
    add(c[1][0], verb, "participe", null);
    TENSE_KEYS.forEach((tense, t) => c[2 + t].forEach((row, n) => row && add(row[0], verb, tense, n)));
  }
}

/** [{ verb, tense, persons: [0..5] }], e.g. "aime" → [{ verb: "aimer", tense: "present", persons: [0, 2] }] */
export function formsOf(word) {
  if (!formIndex) buildFormIndex();
  const all = formIndex.get(fold(word)) || [];
  const exact = all.filter(h => h.plain === word.toLowerCase());
  const hits = exact.length ? exact : all;      // "use" → user (use), not usé
  const grouped = new Map();
  for (const h of hits) {
    const id = h.verb + "|" + h.tense;
    if (!grouped.has(id)) grouped.set(id, { verb: h.verb, tense: h.tense, persons: [] });
    if (h.n !== null) grouped.get(id).persons.push(h.n);
  }
  return [...grouped.values()].slice(0, 4);
}

/* ---------- full conjugation page ---------- */
export function conjugation(verb) {
  const d = data();
  const c = d.conj[verb];
  if (!c) return null;
  indexes();
  const head = (frIndex.get(verb) || []).map(entry).find(r => r.pos === "verbe");
  const [aux, participle, present, imparfait, futur] = c;
  return {
    verb, aux, participle,
    group: verbGroup(verb, present[3]?.[0]),
    ipa: head?.ipa || "", audio: head?.audio || "",
    meaning: head?.senses.slice(0, 2).map(s => s.text).join(" · ") || "",
    tenses: { present, imparfait, futur },
  };
}

/* ---------- suggestions (autocomplete) ----------
   From the START of the word, accent-insensitive, common words first. */
let items = null, pop = null, curatedFr = null;

function buildSuggestions() {
  const d = data();
  indexes();
  // Popularity: a French word that is the 1st/2nd/3rd translation of many English words is common
  pop = new Map();
  for (const ids of Object.values(d.k)) {
    ids.slice(0, 3).forEach((i, pos) => {
      const w = d.e[i][0];
      pop.set(w, (pop.get(w) || 0) + [3, 1.5, 1][pos]);
    });
  }
  curatedFr = new Set(WORDS.map(w => w.fr));
  items = [];
  const seenFr = new Set();
  d.e.forEach((e, i) => {
    const w = e[0];
    if (seenFr.has(w) || /[A-Z]/.test(w[0])) return;   // skip duplicates and proper names
    seenFr.add(w);
    items.push({ word: w, key: fold(w), lang: "fr", ref: i });
  });
  for (const k of Object.keys(d.k)) items.push({ word: k, key: fold(k), lang: "en", ref: k });
  items.sort((a, b) => (a.key < b.key ? -1 : a.key > b.key ? 1 : 0));
}

// First item whose key is >= prefix (binary search in the sorted list)
function lowerBound(prefix) {
  let lo = 0, hi = items.length;
  while (lo < hi) {
    const mid = (lo + hi) >> 1;
    if (items[mid].key < prefix) lo = mid + 1; else hi = mid;
  }
  return lo;
}

// Common words first: exact match, hand-picked words, frequent French words, recordings, short words
function score(it, q) {
  const d = data();
  let s = it.key === q ? 8 : 0;
  if (it.lang === "fr") {
    const e = d.e[it.ref];
    if (e[7][0] && e[7][0].includes("|")) s -= 45;    // slang / dated / regional first meaning → lower
    s += Math.min(pop.get(it.word) || 0, 30) * 2;
    if (curatedFr.has(it.word)) s += 60;
    if (e[6]) s += 6;                                  // has a native recording
    s += e[7].length * 2;                              // more meanings = more common
  } else {
    if (curated.has(it.word)) s += 60;
    const top = d.e[d.k[it.word][0]];
    s += Math.min(pop.get(top[0]) || 0, 30);
    s += d.k[it.word].length * 1.5;
  }
  if (it.word.includes(" ") || it.word.includes("-")) s -= it.lang === "en" ? 30 : 12;
  return s - it.word.length * 0.8;
}

/** [{ word, lang: "fr"|"en", detail }]  detail = IPA (French) or "→ translation" (English) */
export function suggest(text, lang = "auto", max = 8) {
  const q = fold(text.trim().replace(/^(to|the|a|an) /i, ""));
  if (q.length < 2) return [];
  if (!items) buildSuggestions();
  const d = data();
  const pool = [];
  for (let i = lowerBound(q); i < items.length && items[i].key.startsWith(q); i++) {
    const it = items[i];
    if (lang === "fr" && it.lang !== "fr") continue;
    if (lang === "en" && it.lang !== "en") continue;
    pool.push(it);
  }
  return pool.map(it => ({ it, s: score(it, q) })).sort((a, b) => b.s - a.s).slice(0, max).map(({ it }) => {
    if (it.lang === "fr") {
      const e = d.e[it.ref];
      return { word: it.word, lang: "fr", detail: e[4] ? `/${e[4]}/` : e[1] };
    }
    const top = d.e[d.k[it.word][0]];
    return { word: it.word, lang: "en", detail: `→ ${(top[3] || "") + top[0]}` };
  });
}
