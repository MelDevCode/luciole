/* Luciole · Les nombres: any number (0 → 999 999 999 999) in French words + IPA.
   Safe on server and browser (no data file).

   frenchNumber(n, { context, spelling }) returns
     { n, words, words1990, ipa, say, parts, notes, regional }
   context  : "seul" (counting) | "consonne" (deux livres) | "voyelle" (deux ans)
   spelling : words = traditional spelling, words1990 = 1990 reform (hyphens everywhere)

   IPA conventions (same as the rest of Luciole): "." syllable, " " word,
   ‿ liaison (a silent letter is pronounced: deux‿ans), ⁀ enchaînement
   (a pronounced consonant joins the next vowel: trente⁀et un).          */

const UNITS = {
  0: ["zéro", "ze.ʁo"], 1: ["un", "œ̃"], 2: ["deux", "dø"], 3: ["trois", "tʁwa"], 4: ["quatre", "katʁ"],
  5: ["cinq", "sɛ̃k"], 6: ["six", "sis"], 7: ["sept", "sɛt"], 8: ["huit", "ɥit"], 9: ["neuf", "nœf"],
  10: ["dix", "dis"], 11: ["onze", "ɔ̃z"], 12: ["douze", "duz"], 13: ["treize", "tʁɛz"], 14: ["quatorze", "ka.tɔʁz"],
  15: ["quinze", "kɛ̃z"], 16: ["seize", "sɛz"], 17: ["dix-sept", "di.sɛt"], 18: ["dix-huit", "di.zɥit"], 19: ["dix-neuf", "diz.nœf"],
};
const TENS = { 2: ["vingt", "vɛ̃"], 3: ["trente", "tʁɑ̃t"], 4: ["quarante", "ka.ʁɑ̃t"], 5: ["cinquante", "sɛ̃.kɑ̃t"], 6: ["soixante", "swa.sɑ̃t"] };

/* Before "cent", "mille", "million(s)", a number said alone loses its final consonant:
   six cents = /si sɑ̃/, dix mille = /di mil/, huit cents = /ɥi sɑ̃/ (cinq keeps it more and more) */
const BEFORE_CONSONANT = { "sis": "si", "dis": "di", "ɥit": "ɥi", "di.zɥit": "di.zɥi", "sɛ̃k": "sɛ̃k" };

/* The last word changes with what follows: [alone, + consonant, + vowel] */
const CONTEXT = {
  "œ̃": ["œ̃", "œ̃", "œ̃.n‿"], "dø": ["dø", "dø", "dø.z‿"], "tʁwa": ["tʁwa", "tʁwa", "tʁwa.z‿"],
  "katʁ": ["katʁ", "katʁ", "ka.tʁ⁀"], "sɛ̃k": ["sɛ̃k", "sɛ̃k", "sɛ̃.k⁀"], "sis": ["sis", "si", "si.z‿"],
  "sɛt": ["sɛt", "sɛt", "sɛ.t⁀"], "ɥit": ["ɥit", "ɥi", "ɥi.t⁀"], "nœf": ["nœf", "nœf", "nœ.v‿"],
  "dis": ["dis", "di", "di.z‿"], "vɛ̃": ["vɛ̃", "vɛ̃", "vɛ̃.t‿"], "sɑ̃": ["sɑ̃", "sɑ̃", "sɑ̃.t‿"],
  "di.zɥit": ["di.zɥit", "di.zɥi", "di.zɥi.t⁀"], "diz.nœf": ["diz.nœf", "diz.nœf", "diz.nœ.v‿"],
};
export const NOUN = { consonne: ["livres", "livʁ", "books"], voyelle: ["ans", "ɑ̃", "years"] };

/* A "part" = one written word with its IPA. join = how it attaches to the NEXT part:
   "-" hyphen (same sound group), " " space, " et " (written "et", IPA ⁀e.)          */
const part = (w, ipa, role = "") => ({ w, ipa, role });

// 0 – 99 → parts
function below100(n) {
  if (n < 20) return [part(...UNITS[n])];
  const t = Math.floor(n / 10), u = n % 10;
  if (t <= 6) {
    const [tw, tipa] = TENS[t];
    if (u === 0) return [part(tw, tipa)];
    const vingtT = t === 2 ? "vɛ̃t" : tipa;                       // vingt-deux: the t is heard
    if (u === 1) return [part(tw, vingtT, "and-left"), part("et", "e", "et"), part("un", "œ̃")];
    return [part(tw, vingtT), part(...UNITS[u])];
  }
  if (t === 7) {                                                  // 70–79 = 60 + 10…19
    const rest = n - 60;
    if (rest === 11) return [part("soixante", "swa.sɑ̃t", "and-left"), part("et", "e", "et"), part("onze", "ɔ̃z")];
    return [part("soixante", "swa.sɑ̃t"), ...below100(rest)];
  }
  // 80–99 = 4 × 20 + 0…19 ; vingts takes an s only when nothing follows
  const rest = n - 80;
  if (rest === 0) return [part("quatre", "ka.tʁə"), part("vingts", "vɛ̃", "plural")];
  return [part("quatre", "ka.tʁə"), part("vingt", "vɛ̃"), ...below100(rest)];
}

// 0 – 999 → parts ; final = nothing follows this group in the whole number
function below1000(n, final) {
  const h = Math.floor(n / 100), r = n % 100;
  const out = [];
  if (h) {
    if (h > 1) {
      const m = below100(h);
      m[m.length - 1] = { ...m[m.length - 1], ipa: BEFORE_CONSONANT[m[m.length - 1].ipa] ?? m[m.length - 1].ipa };
      out.push(...m);
    }
    // cents with an s: multiplied, nothing after it, and not followed by "mille"
    const plural = h > 1 && r === 0 && final;
    out.push(part(plural ? "cents" : "cent", "sɑ̃", plural ? "plural" : ""));
  }
  if (r || !h) {
    const rest = below100(r);
    // quatre-vingts loses its s before "mille": quatre-vingt mille
    if (!final && r === 80) rest[rest.length - 1] = part("vingt", "vɛ̃");
    out.push(...rest);
  }
  return out;
}

const SCALES = [
  [1e9, "milliard", "milliards", "mi.ljaʁ"],
  [1e6, "million", "millions", "mi.ljɔ̃"],
  [1e3, "mille", "mille", "mil"],
];

function toParts(n) {
  if (n === 0) return [part("zéro", "ze.ʁo")];
  const out = [];
  let rest = n;
  for (const [size, one, many, ipa] of SCALES) {
    const k = Math.floor(rest / size);
    rest %= size;
    if (!k) continue;
    if (!(size === 1e3 && k === 1)) {                          // "mille", never "un mille"
      // a group before "millions/milliards" keeps cents/vingts with s (they're nouns);
      // before "mille" they lose it (mille is not a noun)
      const g = below1000(k, size !== 1e3);
      const last = g[g.length - 1];
      g[g.length - 1] = { ...last, ipa: BEFORE_CONSONANT[last.ipa] ?? last.ipa };
      out.push(...g);
    }
    out.push(part(k > 1 && size !== 1e3 ? many : one, ipa, "scale"));
  }
  if (rest) out.push(...below1000(rest, true));
  return out;
}

/* Written form. Traditional: hyphens only between parts below 100, except around "et";
   1990 reform: hyphens everywhere.                                                    */
function write(parts, reform) {
  let s = "";
  parts.forEach((p, i) => {
    if (i === 0) { s = p.w; return; }
    const prev = parts[i - 1];
    const bigWord = w => /^(cents?|mille|millions?|milliards?)$/.test(w);
    const noun = w => /^(millions?|milliards?)$/.test(w);       // nouns, never hyphenated
    const hyphen = reform
      ? !(noun(p.w) || noun(prev.w))
      : !(p.role === "et" || prev.role === "et" || bigWord(p.w) || bigWord(prev.w));
    s += (hyphen ? "-" : " ") + p.w;
  });
  return s;
}

/* IPA: parts of the same sound group joined with ".", words with " ".
   "et" makes an enchaînement with the consonant before it: trente⁀et un. */
function speak(parts) {
  let ipa = "";
  parts.forEach((p, i) => {
    if (i === 0) { ipa = p.ipa; return; }
    const prev = parts[i - 1];
    if (p.role === "et") {
      // vingt et un /vɛ̃.t⁀e/, trente et un /tʁɑ̃.t⁀e/ : the final consonant joins "et"
      const m = ipa.match(/^(.*?)([tʃʁsz])$/);
      ipa = m ? `${m[1]}.${m[2]}⁀e` : ipa + ".e";
      return;
    }
    if (prev.role === "et") { ipa += "." + p.ipa; return; }
    const sameWord = !/^(cents?|mille|millions?|milliards?)$/.test(p.w) && !/^(cents?|mille|millions?|milliards?)$/.test(prev.w);
    ipa += (sameWord ? "." : " ") + p.ipa;
  });
  return ipa;
}

function applyContext(parts, context) {
  if (context === "seul") return parts;
  const k = context === "consonne" ? 1 : 2;
  const last = parts[parts.length - 1];
  let ipa = last.ipa;
  if (/^(millions?|milliards?)$/.test(last.w)) return parts;          // un million DE livres
  if (last.w === "vingts" || last.w === "cents") ipa = k === 2 ? ipa + ".z‿" : ipa;   // quatre-vingts‿ans
  else if (CONTEXT[ipa]) ipa = CONTEXT[ipa][k];
  else if (k === 2 && /[tdʁlzsfkvnm]$/.test(ipa)) ipa = ipa.replace(/(.)$/, ".$1⁀"); // onze⁀ans, trente⁀ans
  return [...parts.slice(0, -1), { ...last, ipa }];
}

/* Does the end of the number change before a noun? Only its LAST WORD decides, not its size:
   six livres /si/, six ans /si.z/ (and mille six too), or « de » after million.
   Douze, trente, mille… always keep their consonant, and zéro has none to link.  */
const CHANGING = /^(un|deux|trois|six|huit|neuf|dix|dix-huit|dix-neuf|vingts?|cents?|millions?|milliards?)$/;
export const endingChanges = n => CHANGING.test(toParts(n).at(-1).w);

/* Notes for learners: which rules does this number use? */
function notesFor(n, parts) {
  const notes = [];
  const r = n % 100;
  const ws = parts.map(p => p.w);
  if (ws.includes("et")) notes.push("« et » seulement pour 21, 31, 41, 51, 61 et 71 (pas pour 81 ni 91).");
  if (r >= 70 && r < 80) notes.push("70 à 79 : soixante + 10 à 19 (soixante-dix = 60 + 10).");
  if (r >= 80) notes.push("80 à 99 : quatre-vingts = 4 × 20 (+ 1 à 19).");
  if (ws.includes("vingts")) notes.push("Quatre-vingts prend un s quand rien ne le suit… (quatre-vingt-un : pas de s).");
  if (ws.includes("cents")) notes.push("Cents prend un s s'il est multiplié et que rien ne le suit (deux cents, mais deux cent un).");
  if (ws.includes("cent") && Math.floor(n / 100) % 10 > 1 && n % 100 === 0) notes.push("Devant « mille », cent ne prend pas de s (deux cent mille).");
  if (ws.includes("mille")) notes.push("Mille est invariable, et on ne dit pas « un mille ».");
  if (/^(millions?|milliards?)$/.test(ws[ws.length - 1])) notes.push("Million et milliard sont des noms : un million DE livres, deux millions D'habitants.");
  if (ws[ws.length - 1] === "un") notes.push("Devant un nom féminin, un devient une : vingt et une filles, une fille.");
  const last = parts[parts.length - 1].ipa;
  if (["sis", "dis"].includes(last)) notes.push("Seul : [s] final. Devant consonne : muet (six livres /si/). Devant voyelle : [z] (six ans /siz/).");
  if (/ɥit$/.test(last)) notes.push("Huit : le t se dit seul ou devant voyelle, mais pas devant consonne (huit livres /ɥi/).");
  if (/nœf$/.test(last)) notes.push("Neuf : le f devient [v] devant ans et heures (neuf ans /nœ.v‿ɑ̃/).");
  if (r === 21 || (r > 21 && r < 30)) notes.push("21 à 29 : le t de vingt se prononce (vingt-deux /vɛ̃t.dø/). Il est muet dans 80 à 99.");
  return notes;
}

// Belgium and Switzerland (70–99)
const REGIONAL = { 7: ["septante", "sɛp.tɑ̃t"], 8: ["huitante", "ɥi.tɑ̃t"], 9: ["nonante", "nɔ.nɑ̃t"] };
function regionalFor(n) {
  const r = n % 100, t = Math.floor(r / 10);
  if (n >= 100 || t < 7) return null;
  const u = r % 10;
  const make = ([w, ipa]) => {
    if (u === 0) return { words: w, ipa };
    if (u === 1) return { words: `${w} et un`, ipa: `${ipa.replace(/t$/, "")}.t⁀e.œ̃` };
    return { words: `${w}-${UNITS[u][0]}`, ipa: `${ipa}.${UNITS[u][1]}` };
  };
  return {
    belgique: t === 8 ? null : make(REGIONAL[t]),
    suisse: make(REGIONAL[t]),
  };
}

/* "75" → "60 + 15", "97" → "4 × 20 + 17" (below 100) */
export function breakdown(n) {
  if (n < 17 || n > 99) return "";
  if (n < 20) return `10 + ${n - 10}`;
  const t = Math.floor(n / 10), u = n % 10;
  if (t <= 6) return u ? `${t * 10} + ${u}` : "";
  if (t === 7) return `60 + ${n - 60}`;
  return n === 80 ? "4 × 20" : `4 × 20 + ${n - 80}`;
}

export const MAX = 999_999_999_999;

/** "1 234", "1,234", "1.234" or "1234" → 1234 ; anything else → null */
export function parseNumber(text) {
  const clean = String(text).trim().replace(/[\s  .,']/g, "");
  if (!/^\d{1,12}$/.test(clean)) return null;
  const n = Number(clean);
  return n <= MAX ? n : null;
}

export function frenchNumber(n, { context = "seul" } = {}) {
  const base = toParts(n);
  const parts = applyContext(base, context);
  const words = write(parts, false);
  const plural = NOUN[context];
  const noun = plural && (n < 2 ? [plural[0].replace(/s$/, ""), plural[1]] : plural);   // un livre, un an
  const sound = speak(parts);
  let ipa = sound, say = words;
  if (noun && /^(millions?|milliards?)$/.test(parts[parts.length - 1].w)) {
    // un million DE livres, un million D'ans
    ipa += context === "voyelle" ? " d" + noun[1] : " də " + noun[1];
    say += context === "voyelle" ? " d'" + noun[0] : " de " + noun[0];
  } else if (noun) {
    ipa += (/[‿⁀]$/.test(sound) ? "" : " ") + noun[1];
    say += " " + noun[0];
  }
  return {
    n,
    words,
    words1990: write(parts, true),
    ipa,
    say,
    parts,
    notes: notesFor(n, base),
    regional: regionalFor(n),
  };
}

// "1234567" → "1 234 567" (French thousands separator: narrow space)
export const formatNumber = n => n.toLocaleString("fr-FR");
