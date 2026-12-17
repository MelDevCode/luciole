/* =========================================================
   build-dict.cjs: turn the kaikki.org French dump into data/dict.json

   Run:   node scripts/build-dict.cjs
   Input: data-raw/kaikki.org-dictionary-French.jsonl  (566 MB, not in git: see README)
   Output: data/dict.json  { audio, e: [...entries], k: {...english keys}, conj: {...verb tables} }
   (.cjs = "CommonJS": this script uses require(), unlike the rest of the project)

   Data: Wiktionary (CC BY-SA), extracted by wiktextract / kaikki.org.
   ========================================================= */
const fs = require("fs");
const path = require("path");
const readline = require("readline");

const ROOT = path.join(__dirname, "..");
const INPUT = path.join(ROOT, "data-raw", "kaikki.org-dictionary-French.jsonl");
const OUTPUT = path.join(ROOT, "data", "dict.json");

// Wiktionary part of speech → French label shown in the app
const POS = {
  noun: "nom", verb: "verbe", adj: "adjectif", adv: "adverbe", intj: "interjection",
  phrase: "expression", prep: "préposition", prep_phrase: "locution", pron: "pronom",
  num: "nombre", conj: "conjonction", det: "déterminant", article: "article",
  proverb: "proverbe", contraction: "contraction", particle: "particule",
};

// h aspiré: no elision ("le hérisson", not "l'hérisson")
const H_ASPIRE = new Set(("hache haie haine hall halte hamac hamburger hameau hamster hanche handicap hangar " +
  "hareng haricot harpe hasard hâte hausse haut hauteur hérisson héron héros hêtre hibou hiérarchie hockey " +
  "homard honte hoquet hors hotte housse hublot huit hutte hurlement hareng hargne harnais hérisse halle " +
  "hache hamburger hippie hit hobby hold-up hot-dog huée huppe hyène").split(" "));

const AUDIO_PREFIX = "https://upload.wikimedia.org/wikipedia/commons/";

// ---------- helpers ----------
const clean = s => s.replace(/\s+/g, " ").trim();

// Split "tree (plant, diagram), shaft" on , and ; but not inside parentheses
function splitGloss(gloss) {
  const parts = []; let depth = 0, cur = "";
  for (const ch of gloss) {
    if (ch === "(" || ch === "[") depth++;
    if (ch === ")" || ch === "]") depth = Math.max(0, depth - 1);
    if ((ch === "," || ch === ";") && depth === 0) { parts.push(cur); cur = ""; }
    else cur += ch;
  }
  parts.push(cur);
  return parts;
}

// Senses with these tags are pushed down the ranking and labelled in the app
const REGISTER = {
  slang: "argot", colloquial: "familier", informal: "familier", vulgar: "vulgaire",
  derogatory: "péjoratif", childish: "enfantin", archaic: "archaïque", obsolete: "vieilli",
  dated: "vieilli", rare: "rare", literary: "littéraire", dialectal: "régional", regional: "régional",
  Quebec: "Québec", Canada: "Canada", Belgium: "Belgique", Switzerland: "Suisse",
  Louisiana: "Louisiane", Africa: "Afrique", France: "", humorous: "humoristique",
};
function registerOf(tags = []) {
  for (const t of tags) if (REGISTER[t]) return REGISTER[t];
  return "";
}

// "cat (feline)" → "cat"; "to eat" → "eat"
function toKey(part) {
  let k = part
    .replace(/\([^)]*\)/g, " ")       // drop parentheticals
    .replace(/\[[^\]]*\]/g, " ")
    .replace(/["“”‘’.!?:]/g, "")
    .toLowerCase();
  k = clean(k).replace(/^(to|a|an|the|one's|someone's) /, "");
  if (!k || k.length > 30) return null;
  if (k.split(" ").length > 3) return null;   // keys are short phrases only
  if (/[0-9=]/.test(k)) return null;
  return k;
}

function pickIpa(sounds = []) {
  const ipas = sounds.filter(s => s.ipa);
  const plain = ipas.find(s => !s.tags) || ipas.find(s => (s.tags || []).some(t => /France|Paris/.test(t))) || ipas[0];
  if (!plain) return "";
  return plain.ipa.replace(/^[/[]|[/\]]$/g, "");
}

function pickAudio(sounds = []) {
  const a = sounds.filter(s => s.mp3_url);
  const best = a.find(s => !s.tags) || a.find(s => (s.tags || []).some(t => /France|Paris/.test(t))) || a[0];
  if (!best) return "";
  return best.mp3_url.startsWith(AUDIO_PREFIX) ? best.mp3_url.slice(AUDIO_PREFIX.length) : best.mp3_url;
}

function pickGender(e) {
  const g = e.head_templates?.[0]?.args?.["1"] || "";
  if (/^m-p$|^mp$/.test(g)) return "mp";
  if (/^f-p$|^fp$/.test(g)) return "fp";
  if (/^mf|^m-f|^mfbysense/.test(g)) return "mf";
  if (/^m/.test(g)) return "m";
  if (/^f/.test(g)) return "f";
  const tags = (e.senses || []).flatMap(s => s.tags || []);
  if (tags.includes("masculine") && tags.includes("feminine")) return "mf";
  if (tags.includes("masculine")) return "m";
  if (tags.includes("feminine")) return "f";
  return "";
}

function pickFeminine(e) {
  const f = (e.forms || []).find(x => (x.tags || []).includes("feminine") && !(x.tags || []).includes("plural"));
  return f ? f.form : "";
}

function article(word, g, ipa) {
  if (!g || /^(le|la|les|l'|un|une|des) /i.test(word) || /^l'/i.test(word)) return "";
  if (g === "mp" || g === "fp") return "les ";
  const first = word[0].toLowerCase();
  const vowel = /[aeiouyàâäéèêëîïôöùûüœæ]/.test(first);
  const hMuet = first === "h" && !H_ASPIRE.has(word.toLowerCase()) && /^[aeiouyɛɔœøəɑ]/.test(ipa);
  if (vowel || hMuet) return "l'";
  if (g === "m") return "le ";
  if (g === "f") return "la ";
  return "";          // mf: shown as "le / la" by the app
}

// ---------- Conjugation (every verb with a Wiktionary table) ----------
// Stored per verb: [aux, participle, present, imparfait, futur]
//   aux: "a" (avoir), "e" (être) or "ae" (both, e.g. passer, monter)
//   participle: [written, ipa]; each tense: 6 × [written, ipa] (null if the verb lacks that person)
// The passé composé is not stored: the app builds it from aux + participle.
const PERSONS = [
  ["first-person", "singular"], ["second-person", "singular"], ["third-person", "singular"],
  ["first-person", "plural"], ["second-person", "plural"], ["third-person", "plural"],
];
const TENSES = [["present", "indicative"], ["imperfect", "indicative"], ["future", "indicative"]];
const WORD_RE = /^[a-zàâäéèêëîïôöùûüçœæ-]+$/i;

/* Mark silent letters with [brackets], e.g. aiment → aim[ent], habite → [h]abit[e].
   Rules (written for the present, also fine for imparfait, futur and participles):
   - 3rd plural -ent is silent unless the IPA ends in /ɑ̃/
   - final s, t, x, z, d are silent
   - a final -e (after stripping those) is silent if another vowel comes before it
     and the IPA ends in a consonant sound (aimes /ɛm/, but not avez /a.ve/)
   - initial h is silent (h muet) when the IPA starts with a vowel */
function markSilent(form, ipa, person) {
  let head = "", body = form, tail = "";
  if (/^h/i.test(body) && /^[aeiouyɛɔœøəɑ]/.test(ipa)) { head = "[h]"; body = body.slice(1); }
  if (person === 5 && /ent$/.test(body) && !/ɑ̃$/.test(ipa)) {
    tail = "[ent]"; body = body.slice(0, -3);
  } else {
    const m = body.match(/[stxzd]+$/);
    let cut = m ? m[0] : "";
    let rest = cut ? body.slice(0, -cut.length) : body;
    const endsInConsonantSound = !/[aeiouyɛɔœøəɑ\u0303]$/.test(ipa);   // aimes /ɛm/ yes, avez /a.ve/ no
    if (endsInConsonantSound && /e$/.test(rest) && /[aeiouyâêîôûéèëïœ]/i.test(rest.slice(0, -1))) { cut = "e" + cut; rest = rest.slice(0, -1); }
    if (cut) { tail = `[${cut}]`; body = rest; }
  }
  return head + body + tail;
}

const stripSlashes = ipa => (ipa || "").replace(/^[/[]|[/\]]$/g, "");

function findForm(forms, need) {
  return forms.find(x => {
    const t = x.tags || [];
    return need.every(w => t.includes(w)) && !t.includes("subjunctive") && !t.includes("multiword-construction")
      && WORD_RE.test(x.form);
  });
}

const AUX_FIX = { partir: "e" };

function conjugate(word, forms, ipaOf) {
  const ipaFor = f => stripSlashes(f.ipa || (ipaOf.get(f.form) || [])[0]);
  const tenses = [];
  for (const tense of TENSES) {
    const rows = PERSONS.map((person, n) => {
      const f = findForm(forms, [...tense, ...person]);
      const ipa = f && ipaFor(f);
      return f && ipa ? [markSilent(f.form, ipa, n), ipa] : null;
    });
    if (rows.every(r => r === null)) return null;        // no usable table for this tense
    tenses.push(rows);
  }
  const pp = findForm(forms, ["participle", "past"]);
  const ppIpa = pp && ipaFor(pp);
  if (!ppIpa) return null;

  // the source gets a few auxiliaries wrong (partir has no être rule there: « j'ai parti »)
  // "present indicative of être + past participle" (sometimes "avoir or être")
  const rule = (forms.find(x => ["indicative", "perfect", "present", "multiword-construction"].every(w => (x.tags || []).includes(w))) || {}).form || "";
  const aux = AUX_FIX[word] || (/avoir/.test(rule) ? "a" : "") + (/être/.test(rule) ? "e" : "");
  return [aux || "a", [markSilent(pp.form, ppIpa, 0), ppIpa], ...tenses];
}

// ---------- main ----------
async function main() {
  if (!fs.existsSync(INPUT)) {
    console.error("Missing input file:", INPUT);
    process.exit(1);
  }
  const t0 = Date.now();
  const entries = [];       // compact arrays
  const keyMap = new Map(); // english key → [{i, score}]

  const rl = readline.createInterface({ input: fs.createReadStream(INPUT, "utf8"), crlfDelay: Infinity });
  let lines = 0;
  const verbTables = new Map(); // verb → the forms of its conjugation table
  const ipaOf = new Map();      // any word → its plain IPA (used for conjugated forms)

  for await (const line of rl) {
    lines++;
    if (lines % 50000 === 0) process.stdout.write(`  ${lines} lines…\r`);
    const e = JSON.parse(line);
    if (e.pos === "verb") {
      if (!verbTables.has(e.word) && (e.forms || []).some(x => (x.tags || []).includes("indicative"))) verbTables.set(e.word, e.forms);
      const plainIpa = (e.sounds || []).filter(x => x.ipa && !x.tags).map(x => x.ipa.replace(/^[/[]|[/\]]$/g, ""));
      if (plainIpa.length && !ipaOf.has(e.word)) ipaOf.set(e.word, plainIpa);
    }
    const pos = POS[e.pos];
    if (!pos || !e.word || /[/]|\.$/.test(e.word)) continue;   // skip "bonjour/hi", "voy."

    // Keep only real headwords: skip "form of" senses (conjugations, plurals, feminines)
    const senses = (e.senses || []).filter(s =>
      s.glosses?.length && !s.form_of && !(s.tags || []).includes("form-of") && !(s.tags || []).includes("alt-of"));
    if (!senses.length) continue;

    const glosses = [], registers = [];
    for (const s of senses) {
      const g = clean(s.glosses[s.glosses.length - 1]);
      if (g && !glosses.includes(g)) { glosses.push(g); registers.push(registerOf(s.tags)); }
    }
    if (!glosses.length) continue;

    const ipa = pickIpa(e.sounds);
    const g = e.pos === "noun" ? pickGender(e) : "";
    const fem = e.pos === "adj" ? pickFeminine(e) : "";
    const audio = pickAudio(e.sounds);
    const art = e.pos === "noun" ? article(e.word, g, ipa) : "";

    const i = entries.length;
    // [word, pos, gender, article, ipa, feminine, audio, glosses(max 4)]
    entries.push([e.word, pos, g, art, ipa, fem, audio, glosses.slice(0, 4).map((x, n) => registers[n] ? x + "|" + registers[n] : x)]);

    // How "common" is this word? Recordings and many senses → usually frequent words.
    const family = (e.derived || []).length + (e.related || []).length + (e.descendants || []).length
      + (e.synonyms || []).length;
    const commonBonus = Math.log2(1 + family) * 2 + (audio ? 6 : 0) + (ipa ? 2 : 0) + Math.min(glosses.length, 8) * 0.7
      + (e.word.includes(" ") ? -3 : 0) + (/^[A-Z]/.test(e.word) ? -4 : 0);

    glosses.slice(0, 6).forEach((gloss, si) => {
      splitGloss(gloss).slice(0, 5).forEach((part, pi) => {
        const k = toKey(part);
        if (!k) return;
        const exact = clean(part.replace(/\([^)]*\)/g, "")).toLowerCase().replace(/^to /, "") === k;
        const penalty = registers[si] ? 10 : 0;
        const score = commonBonus / (1 + si * 0.6) - penalty - si * 4 - pi * 2 + (exact ? 2 : 0) + (pi === 0 && si === 0 ? 3 : 0);
        let list = keyMap.get(k);
        if (!list) keyMap.set(k, (list = []));
        const prev = list.find(x => x.i === i);
        if (prev) prev.score = Math.max(prev.score, score);
        else list.push({ i, score });
      });
    });
  }

  // Keep the 8 best French words per English key
  const k = {};
  for (const [key, list] of keyMap) {
    list.sort((a, b) => b.score - a.score);
    k[key] = list.slice(0, 8).map(x => x.i);
  }

  // Conjugate only verbs that are headwords in the dictionary
  const headVerbs = new Set(entries.filter(x => x[1] === "verbe").map(x => x[0]));
  const conj = {};
  let skipped = 0;
  for (const [v, forms] of verbTables) {
    if (!headVerbs.has(v)) continue;
    const c = conjugate(v, forms, ipaOf);
    if (c) conj[v] = c; else skipped++;
  }

  // Wiktionary (CC BY-SA 4.0) via wiktextract / kaikki.org
  const out = JSON.stringify({ audio: AUDIO_PREFIX, e: entries, k, conj });
  fs.writeFileSync(OUTPUT, out);

  const mb = (fs.statSync(OUTPUT).size / 1e6).toFixed(1);
  console.log(`\nRead ${lines} lines → ${entries.length} French headwords, ${Object.keys(k).length} English keys`);
  console.log(`Conjugations: ${Object.keys(conj).length} verbs (${skipped} skipped: incomplete table or no IPA)`);
  console.log(`Wrote ${path.relative(ROOT, OUTPUT)} (${mb} MB) in ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}

main();
