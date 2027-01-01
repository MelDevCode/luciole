/* « Trouve l'erreur » · the sentence as blocks, and the one gesture that fixes it.
   Pure functions, no React: TrouveErreur.js draws them, erreurs.js holds the sentences.

   Writing a sentence (erreurs.js): blocks are separated by spaces;
     _  glues words into one block        il_y_a, est-ce_que
     '  at the end of a block joins it to the next one, with no space   l' école → l'école
     . , ! ? : ;  become their own small block (they never move)
   The first word loses its capital: the row puts the capital back on whichever block
   ends up first (Tu parle → Parle once « tu » is taken out).                         */

const PUNCT = /^[.,;:!?…]+$/;
// names keep their capital even when they start the sentence
const PROPER = new Set(["Mel", "Mati", "Marie", "Paul", "Pierre", "Ana", "Paris", "Lyon", "Ottawa", "Montréal", "Santiago"]);

export const isPunct = t => PUNCT.test(t);
export const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

/** "Tu suis fatiguée." → ["tu", "suis", "fatiguée", "."] */
export function tokens(str) {
  const out = [];
  for (const raw of str.trim().split(/\s+/)) {
    const [, word, punct] = raw.match(/^(.*?)([.,;:!?…]*)$/);
    if (word) out.push(word.replace(/_/g, " "));
    if (punct) out.push(punct);
  }
  if (out.length && !PROPER.has(out[0].split(/[ ']/)[0])) out[0] = out[0].charAt(0).toLowerCase() + out[0].slice(1);
  return out;
}

/** what goes BEFORE block i: nothing after an apostrophe or before , and . ; a no-break space before ! ? : ; */
export function sep(ts, i) {
  if (i === 0 || ts[i - 1].endsWith("'") || /^[.,…]/.test(ts[i])) return "";
  return /^[!?:;]/.test(ts[i]) ? "\u00A0" : " ";
}
export const join = ts => cap(ts.map((t, i) => sep(ts, i) + t).join(""));
export const same = (a, b) => join(a) === join(b);          // case counts: Française ≠ française

/** the one gesture from bad to good: swap (block i ↔ a piece), insert (a piece at gap i),
    remove (block i out), move (block i to place j). null = not one gesture.        */
export function diagnose(bad, good) {
  const eq = (a, b) => a.length === b.length && a.every((t, i) => t === b[i]);
  if (bad.length === good.length) {
    const diff = bad.flatMap((t, i) => (t === good[i] ? [] : [i]));
    if (diff.length === 1) return { kind: "swap", i: diff[0], want: good[diff[0]] };
    for (let i = 0; i < bad.length; i++) {
      const rest = bad.filter((_, k) => k !== i);
      for (let j = 0; j <= rest.length; j++) {
        if (eq([...rest.slice(0, j), bad[i], ...rest.slice(j)], good)) return { kind: "move", i, j };
      }
    }
    return null;
  }
  if (good.length === bad.length + 1) {
    for (let i = 0; i < good.length; i++) if (eq([...bad.slice(0, i), good[i], ...bad.slice(i)], good)) return { kind: "insert", i, want: good[i] };
  }
  if (bad.length === good.length + 1) {
    for (let i = 0; i < bad.length; i++) if (eq(bad.filter((_, k) => k !== i), good)) return { kind: "remove", i };
  }
  return null;
}

/** a drop: block `id` (from the line or the tray) onto
      { kind: "tile", id }  a block of the line   → swap them
      { kind: "gap", k }    before line[k]         → insert / move there
      { kind: "tray" }                             → take it out of the sentence
    → { line, tray, out } (out = the block that left the line), or null if nothing changes */
export function apply({ line, tray }, id, target) {
  const li = line.findIndex(x => x.id === id), ti = tray.findIndex(x => x.id === id);
  if (li < 0 && ti < 0) return null;
  const tile = li >= 0 ? line[li] : tray[ti];
  const L = [...line], T = [...tray];
  if (target.kind === "tile") {
    const j = L.findIndex(x => x.id === target.id);
    if (j < 0 || j === li || L[j].p) return null;
    if (ti >= 0) { const out = L[j]; L[j] = tile; T[ti] = out; return { line: L, tray: T, out: out.id }; }
    [L[li], L[j]] = [L[j], L[li]];
    return { line: L, tray: T, out: null };
  }
  if (target.kind === "gap") {
    let k = target.k;
    if (li >= 0) {
      if (k === li || k === li + 1) return null;          // dropped right where it was
      L.splice(li, 1);
      if (li < k) k--;
    } else T.splice(ti, 1);
    L.splice(k, 0, tile);
    return { line: L, tray: T, out: null };
  }
  if (target.kind === "tray") {
    if (li < 0) return null;
    L.splice(li, 1);
    T.push(tile);
    return { line: L, tray: T, out: tile.id };
  }
  return null;
}

/** the tray in a stable order that isn't always « right answer first » (no Math.random: same on server and browser) */
export function arrange(pieces, seed) {
  if (pieces.length < 2) return pieces;
  const r = (seed * 2 + 1) % pieces.length;
  return [...pieces.slice(r), ...pieces.slice(0, r)];
}
