"use client";
/* Le Circuit des accords: the noun is the power source.
   Its gender and number flow through wires into the determiner, the
   adjectives, the verb être and the adjective after it: each part takes
   the right form. Under each part: does the change show only in writing (✎),
   or can you HEAR it (🔊)? « Panne » mode: one part is wrong, find it.      */
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import Ipa from "@/components/Ipa";
import { speak } from "@/lib/voice";
import { NOUNS, DETS, BEFORE, AFTER, VERB } from "./data";
import Link from "next/link";
import { lessonById } from "../lecons/data";
import s from "./circuit.module.css";

/* English, word by word (English adjectives all go before the noun) */
const EN_DET = { un: ["a", ""], le: ["the", "the"], mon: ["my", "my"], ce: ["this", "these"], quel: ["which", "which"] };
const EN_NOUN = { ami: ["friend", "friends"], voisin: ["neighbour", "neighbours"], étudiant: ["student", "students"], enfant: ["child", "children"],
  robe: ["dress", "dresses"], livre: ["book", "books"], hôtel: ["hotel", "hotels"], maison: ["house", "houses"] };
const EN_ADJ = { petit: "little", grand: "big", beau: "beautiful", nouveau: "new", vieux: "old", français: "French", canadien: "Canadian", sportif: "sporty",
  sérieux: "serious", content: "happy", fatigué: "tired", sympathique: "nice", bleu: "blue", blanc: "white", noir: "black" };
function englishOf(st) {
  const pl = st.n === "p" ? 1 : 0;
  const words = [EN_DET[st.det][pl], st.before && EN_ADJ[st.before], st.after && EN_ADJ[st.after], EN_NOUN[st.noun][pl], pl ? "are" : "is", EN_ADJ[st.attr]].filter(Boolean);
  if (words[0] === "a" && /^[aeiou]/.test(words[1])) words[0] = "an";
  if (words[0] === "which") return "Which " + words.slice(1, -2).join(" ") + " " + words.slice(-2).join(" ") + "?";
  const t = words.join(" ");
  return t.charAt(0).toUpperCase() + t.slice(1) + ".";
}
/* the lesson behind each part of the circuit */
function lessonsOf(st, parts) {
  const ids = [];
  const det = parts.find(p => p.key === "det")?.w;
  ids.push(det === "de" ? "des-de" : det?.endsWith("'") ? "contractions-elision" : { un: "articles-indefinis", le: "articles-definis", mon: "possessifs", ce: "demonstratifs", quel: "quel" }[st.det]);
  if (st.before) ids.push("place-adjectif");
  if (st.n === "p") ids.push("pluriel-noms");
  ids.push("feminin-adjectifs", "etre");
  return [...new Set(ids)].map(lessonById).filter(Boolean);
}

const plain = ipa => ipa.replace(/[.‿⁀]/g, "");
const cap = w => w.charAt(0).toUpperCase() + w.slice(1);
const ROLE = { det: "déterminant", before: "adjectif", noun: "nom", after: "adjectif", verb: "verbe être", attr: "attribut" };
const GENDER_NAME = { m: "masculin", f: "féminin" };
const NUMBER_NAME = { s: "singulier", p: "pluriel" };

function build(st) {
  const N = NOUNS[st.noun];
  const g = N.g === "both" ? st.g : N.g;
  const k = g + st.n;
  const parts = [];
  const vowelNoun = N.vowel;
  const rules = [];

  // determiner (it touches the adjective before, or the noun)
  let det, detJoin = false;
  if (st.det === "un" && st.n === "p" && st.before) { det = ["de", "də"]; rules.push("des → de devant un adjectif au pluriel : de petits amis."); }
  else if (!st.before && vowelNoun) { det = DETS[st.det].v[k]; detJoin = true; }
  else det = DETS[st.det][k];
  parts.push({ key: "det", w: det[0], ipa: det[1], join: detJoin, base: DETS[st.det][k], ref: DETS[st.det].ms });
  if (st.det === "le" && detJoin && st.n === "s") rules.push(`Élision : le / la → l' devant une voyelle${N.hMuet ? " ou un h muet" : ""}.`);
  if (st.det === "mon" && k === "fs" && detJoin) rules.push("ma → mon devant une voyelle : mon amie (pour que ça sonne bien).");
  if (st.det === "ce" && k === "ms" && detJoin) rules.push("ce → cet devant une voyelle ou un h muet : cet ami, cet hôtel.");
  if (st.det === "quel") rules.push("quel, quelle, quels, quelles : 4 écritures, 1 seul son [kɛl].");

  if (st.before) {
    const B = BEFORE[st.before];
    const f = vowelNoun ? B.v[k] : B[k];
    parts.push({ key: "before", w: f[0], ipa: f[1], join: vowelNoun, base: B[k], ref: B.ms });
    if (vowelNoun && k === "ms" && ["beau", "nouveau", "vieux"].includes(st.before)) rules.push("beau → bel, nouveau → nouvel, vieux → vieil devant une voyelle : un bel ami.");
  }
  parts.push({ key: "noun", w: N[k][0], ipa: N[k][1], join: false, base: N[k], ref: N[N.g === "f" ? "fs" : "ms"] });
  if (st.after) parts.push({ key: "after", w: AFTER[st.after][k][0], ipa: AFTER[st.after][k][1], join: false, base: AFTER[st.after][k], ref: AFTER[st.after].ms });
  parts.push({ key: "verb", w: VERB[k][0], ipa: VERB[k][1], join: false, base: VERB[k], ref: VERB.ms });
  parts.push({ key: "attr", w: AFTER[st.attr][k][0], ipa: AFTER[st.attr][k][1], join: false, base: AFTER[st.attr][k], ref: AFTER[st.attr].ms });

  if (st.n === "p" && vowelNoun && (detJoin || st.before)) rules.push("Liaison : devant une voyelle, le s (ou x) du pluriel s'entend [z] : les‿amis.");
  if (N.epicene) rules.push("Un enfant, une enfant : le même mot. Seul le déterminant montre le genre.");
  if (N.g !== "both") rules.push(`${cap(N[N.g + "s"][0])} est toujours ${GENDER_NAME[N.g]} : le genre vient du nom, pas de toi.`);
  return { parts, k, g, rules };
}

/* a random sentence with ONE wrong part (Panne) — called from a click, never while rendering */
function randomBroken() {
  const pick = list => list[Math.floor(Math.random() * list.length)];
  const noun = pick(Object.keys(NOUNS));
  const N = NOUNS[noun];
  const fits = Object.keys(AFTER).filter(a => AFTER[a].kinds.includes(N.kind));
  const st = {
    noun, det: pick(Object.keys(DETS)), before: Math.random() < 0.5 ? pick(Object.keys(BEFORE)) : null,
    after: Math.random() < 0.4 ? pick(fits) : null, attr: pick(fits),
    g: N.g === "both" ? pick(["m", "f"]) : N.g, n: pick(["s", "p"]),
  };
  if (st.after === st.attr) st.after = null;
  const { parts, k } = build(st);
  const candidates = parts.filter(p => p.key !== "noun");
  for (const p of [...candidates].sort(() => Math.random() - 0.5)) {
    const table = { det: DETS[st.det], before: st.before && BEFORE[st.before], after: st.after && AFTER[st.after], verb: VERB, attr: AFTER[st.attr] }[p.key];
    const src = p.join && table.v ? table.v : table;          // before a vowel, use the joined forms (ces‿amie)
    const wrong = ["ms", "fs", "mp", "fp"].filter(x => x !== k && src[x] && src[x][0] !== p.w).map(x => src[x]);
    if (wrong.length) return { ...st, broken: { key: p.key, form: pick(wrong), right: p.w } };
  }
  return st;
}

export default function Circuit() {
  const [st, setSt] = useState({ noun: "ami", det: "un", before: "petit", after: null, attr: "sportif", g: "f", n: "s", broken: null });
  const [found, setFound] = useState(null);         // Panne: "ok" | "miss:<key>"
  const [sel, setSel] = useState(null);
  const panne = !!st.broken;

  const { parts, rules } = useMemo(() => build(st), [st]);
  const N = NOUNS[st.noun];
  const shown = parts.map(p => (panne && st.broken.key === p.key && found !== "ok" ? { ...p, w: st.broken.form[0], ipa: st.broken.form[1], wrong: true } : p));
  const sentence = cap(shown.map(p => p.w + (p.w.endsWith("'") ? "" : " ")).join("").trim()) + (st.det === "quel" ? " ?" : ".");
  const ipa = shown.map(p => p.ipa + (p.join ? "" : " ")).join("").trim();
  const set = patch => { setSt(x => ({ ...x, ...patch, broken: null })); setFound(null); };
  const fits = Object.keys(AFTER).filter(a => AFTER[a].kinds.includes(N.kind));

  // keep the adjectives valid for the noun (person / thing)
  function pickNoun(noun) {
    const kind = NOUNS[noun].kind;
    const ok = a => a && AFTER[a].kinds.includes(kind);
    set({ noun, attr: ok(st.attr) ? st.attr : (kind === "thing" ? "blanc" : "sportif"), after: ok(st.after) ? st.after : null });
  }

  /* wires from the noun to every part, drawn straight into the SVG */
  const els = useRef(new Map());
  const svg = useRef(null);
  useLayoutEffect(() => {
    const g = svg.current, noun = els.current.get("noun");
    if (!g || !noun) return;
    g.innerHTML = "";
    const color = (NOUNS[st.noun].g === "both" ? st.g : NOUNS[st.noun].g) === "f" ? "#FF8AC9" : "#7FE8F7";
    const yb = el => el.offsetTop + el.offsetHeight;
    const cx = el => el.offsetLeft + el.offsetWidth / 2;
    const x1 = cx(noun), y1 = yb(noun);
    // the wires run in a bus under ALL the parts (so they never cut through a part when the row wraps)
    const floor = Math.max(...[...els.current.values()].map(yb));
    let depth = 0;
    els.current.forEach((el, key) => {
      if (key === "noun") return;
      depth += 1;
      const x2 = cx(el), y2 = yb(el), dip = floor + 18 + depth * 8;
      const lanes = st.n === "p" ? [-3, 3] : [0];
      lanes.forEach(o => {
        const p = document.createElementNS("http://www.w3.org/2000/svg", "path");
        p.setAttribute("d", `M ${x1 + o} ${y1} L ${x1 + o} ${dip + o} L ${x2 + o} ${dip + o} L ${x2 + o} ${y2}`);
        p.setAttribute("class", s.wire);
        p.setAttribute("stroke", color);
        g.appendChild(p);
      });
      const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
      dot.setAttribute("cx", x2); dot.setAttribute("cy", y2 + 1); dot.setAttribute("r", 4); dot.setAttribute("fill", color);
      g.appendChild(dot);
    });
  }, [st, found, parts.length]);

  const ref = key => el => { if (el) els.current.set(key, el); else els.current.delete(key); };

  function clickPart(p) {
    if (!panne || found === "ok") { setSel(p.key === sel ? null : p.key); return; }
    if (p.key === st.broken.key) { setFound("ok"); speak(sentence.replace(st.broken.form[0], st.broken.right)); }
    else setFound(`miss:${p.key}`);
  }

  const badge = p => {
    const w = p.base[0] !== p.ref[0], sound = plain(p.base[1]) !== plain(p.ref[1]);
    if (p.key === "noun" && N.g !== "both") return null;
    return sound ? { icon: "🔊", text: "s'entend" } : w ? { icon: "✎", text: "écrit seulement" } : null;
  };
  const heard = parts.filter(p => badge(p)?.icon === "🔊").map(p => p.w);
  const written = parts.filter(p => badge(p)?.icon === "✎").map(p => p.w);

  return (
    <div className={s.wrap}>
      <header>
        <p className={s.kicker}>Grammaire · prototype 3</p>
        <h1 className={s.title}>Le Circuit des accords</h1>
        <p className={s.lede}>Le nom est la source d&apos;énergie. Son genre et son nombre circulent dans les fils : chaque pièce s&apos;accorde. Qu&apos;est-ce qui change à l&apos;écrit… et qu&apos;est-ce qu&apos;on entend ?</p>
      </header>

      <section className={`${s.board} ${panne ? s.alarm : ""}`} aria-label="Le circuit">
        <div className={s.blueprint} aria-hidden="true" />
        {panne && <p className={s.alert}>{found === "ok" ? "✓ Circuit réparé" : "⚠ Court-circuit : une pièce n'est pas accordée. Trouve-la."}</p>}

        <div className={s.parts}>
          <svg ref={svg} className={s.wires} aria-hidden="true" />
          {shown.map(p => {
            const b = badge(p);
            const isNoun = p.key === "noun";
            const miss = found === `miss:${p.key}`;
            return (
              <div key={p.key} ref={ref(p.key)} className={`${s.part} ${isNoun ? s.cell : ""} ${miss ? s.shake : ""} ${found === "ok" && st.broken?.key === p.key ? s.fixed : ""}`}>
                <button type="button" className={s.partBtn} onClick={() => clickPart(p)} aria-pressed={sel === p.key}>
                  <span className={s.role}>{ROLE[p.key]}</span>
                  <span className={s.w}>{p.w}</span>
                  <span className={s.ipa}>/{p.ipa.replace(/[‿⁀]$/, "")}/</span>
                </button>
                {!panne && b && <span className={`${s.badge} ${b.icon === "🔊" ? s.heard : ""}`}>{b.icon} {b.text}</span>}
                {isNoun && (
                  <div className={s.switches}>
                    <div className={s.sw} role="group" aria-label="Genre">
                      {["m", "f"].map(x => (
                        <button key={x} type="button" aria-pressed={(N.g === "both" ? st.g : N.g) === x} disabled={N.g !== "both" || panne}
                                className={x === "f" ? s.swF : s.swM} onClick={() => set({ g: x })} title={GENDER_NAME[x]}>{x === "m" ? "♂" : "♀"}</button>
                      ))}
                    </div>
                    <div className={s.sw} role="group" aria-label="Nombre">
                      {["s", "p"].map(x => (
                        <button key={x} type="button" aria-pressed={st.n === x} disabled={panne} onClick={() => set({ n: x })} title={NUMBER_NAME[x]}>{x === "s" ? "1" : "+"}</button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <span className={s.punct} aria-hidden="true">{st.det === "quel" ? "?" : "."}</span>
        </div>

        <div className={s.readout}>
          <p className={s.sentence} lang="fr">{sentence}</p>
          <p className={s.sipa}><Ipa text={ipa} /></p>
          <p className={s.en} lang="en"><span className={s.enTag}>EN</span> {englishOf(st)}</p>
          <div className={s.btns}>
            <button type="button" className={s.btn} onClick={() => speak(sentence)}>🔊 Écouter</button>
            {!panne && <button type="button" className={`${s.btn} ${s.warn}`} onClick={() => { setSt(randomBroken()); setFound(null); setSel(null); }}>⚠ Panne</button>}
            {panne && found === "ok" && <button type="button" className={`${s.btn} ${s.warn}`} onClick={() => { setSt(randomBroken()); setFound(null); }}>Panne suivante →</button>}
            {panne && <button type="button" className={s.ghost} onClick={() => set({})}>Quitter le mode panne</button>}
          </div>
          {panne && found && found !== "ok" && <p className={s.note}>Cette pièce fonctionne. Regarde le genre et le nombre du nom : {GENDER_NAME[NOUNS[st.noun].g === "both" ? st.g : NOUNS[st.noun].g]} {NUMBER_NAME[st.n]}.</p>}
          {panne && found === "ok" && <p className={s.noteOk}>« {st.broken.form[0]} » → « {st.broken.right} » : le nom est {GENDER_NAME[NOUNS[st.noun].g === "both" ? st.g : NOUNS[st.noun].g]} {NUMBER_NAME[st.n]}, toute la phrase suit.</p>}
        </div>
      </section>

      {!panne && (
        <section className={s.analysis} aria-label="Analyse">
          <div>
            <p className={s.aKicker}>Ce qu&apos;on entend</p>
            <p className={s.aText}>
              {heard.length ? <>🔊 Changement audible : <b>{heard.join(", ")}</b>. </> : "🔊 Rien ne change à l'oral par rapport au masculin singulier. "}
              {written.length ? <>✎ Seulement à l&apos;écrit : <b>{written.join(", ")}</b>.</> : ""}
            </p>
          </div>
          <div>
            <p className={s.aKicker}>Leçons</p>
            <ul className={s.rules}>{lessonsOf(st, parts).map(l => <li key={l.id}><Link className={s.lessonLink} href={`/grammaire/lecons/${l.id}`}>{l.title}</Link></li>)}</ul>
          </div>
          {rules.length > 0 && (
            <div>
              <p className={s.aKicker}>Règles actives</p>
              <ul className={s.rules}>{rules.map(r => <li key={r}>{r}</li>)}</ul>
            </div>
          )}
        </section>
      )}

      <section className={s.controls} aria-label="Pièces">
        <div className={s.ctl}><p className={s.ctlLabel}>Nom</p><div className={s.row}>
          {Object.keys(NOUNS).map(x => <button key={x} type="button" className={s.key} aria-pressed={st.noun === x} disabled={panne} onClick={() => pickNoun(x)}>{x}</button>)}
        </div></div>
        <div className={s.ctl}><p className={s.ctlLabel}>Déterminant</p><div className={s.row}>
          {Object.entries(DETS).map(([x, d]) => <button key={x} type="button" className={s.key} aria-pressed={st.det === x} disabled={panne} onClick={() => set({ det: x })}>{d.label}</button>)}
        </div></div>
        <div className={s.ctl}><p className={s.ctlLabel}>Adjectif avant</p><div className={s.row}>
          <button type="button" className={s.key} aria-pressed={!st.before} disabled={panne} onClick={() => set({ before: null })}>aucun</button>
          {Object.keys(BEFORE).map(x => <button key={x} type="button" className={s.key} aria-pressed={st.before === x} disabled={panne} onClick={() => set({ before: x })}>{x}</button>)}
        </div></div>
        <div className={s.ctl}><p className={s.ctlLabel}>Adjectif après</p><div className={s.row}>
          <button type="button" className={s.key} aria-pressed={!st.after} disabled={panne} onClick={() => set({ after: null })}>aucun</button>
          {fits.filter(x => x !== st.attr).map(x => <button key={x} type="button" className={s.key} aria-pressed={st.after === x} disabled={panne} onClick={() => set({ after: x })}>{x}</button>)}
        </div></div>
        <div className={s.ctl}><p className={s.ctlLabel}>Après « être »</p><div className={s.row}>
          {fits.filter(x => x !== st.after).map(x => <button key={x} type="button" className={s.key} aria-pressed={st.attr === x} disabled={panne} onClick={() => set({ attr: x })}>{x}</button>)}
        </div></div>
      </section>
    </div>
  );
}
