"use client";
/* « À toi » for Le verbe être: a small workbench limited to the lesson.
   Pick a subject (and masculine / feminine when the pronoun doesn't say) and an
   adjective from the lesson's four uses; the sentence, its IPA and its English follow.
   « ✦ Décomposer » shows the blocks and the agreement arcs, redrawn on every change. */
import { useEffect, useMemo, useState } from "react";
import Ipa from "@/components/Ipa";
import { speak } from "@/lib/voice";
import { COMPS, compsOf, agree, englishText } from "../atelier/model";
import Decomposer from "./Decomposer";
import s from "./mini.module.css";

const ETRE = { je: "suis", tu: "es", il: "est", elle: "est", nous: "sommes", vous: "êtes", ils: "sont", elles: "sont" };
const PERSONS = ["je", "tu", "il", "elle", "nous", "vous", "ils", "elles"];
const FIXED = { il: false, elle: true, ils: false, elles: true };          // the pronoun already says the gender
const PLURAL = p => ["nous", "vous", "ils", "elles"].includes(p);
const WHO = { je: "1re personne", tu: "2e personne", il: "3e personne", elle: "3e personne", nous: "1re personne du pluriel", vous: "2e personne du pluriel (ou politesse)", ils: "3e personne du pluriel", elles: "3e personne du pluriel" };
const CAT_LABEL = { "nationalité": "nationalité", "état · sentiment": "état", "trait de caractère": "trait", "état civil": "état civil" };
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);

/* is the feminine ending heard? (canadien → canadienne yes; fatigué → fatiguée no) */
function feminineHeard(a) {
  if (a.f === a.m) return null;                              // timide, optimiste: no change at all
  if (!a.f.startsWith(a.m)) return true;                     // sportif → sportive: a different sound
  return /[ntdsx]$/.test(a.m) && !/é$/.test(a.m);            // a silent final consonant comes back
}

export default function MiniEtre() {
  const [person, setPerson] = useState("je");
  const [fem, setFem] = useState(true);
  const [comp, setComp] = useState("canadien");
  const [deco, setDeco] = useState(false);          // off by default: the learner opens it
  const [ipaWords, setIpaWords] = useState(null);
  const [ipaFull, setIpaFull] = useState("");          // the whole sentence, with its liaisons

  const g = FIXED[person] ?? fem;
  const pl = PLURAL(person);
  const attr = COMPS.etre[comp].attr;
  const st = { person, fem: g, verb: "etre", comp, tense: "present", neg: false, q: "none", adj: null, conn: null };
  const adj = agree(attr, st);
  const verb = ETRE[person];
  const text = `${cap(person)} ${verb} ${adj}`;
  const en = englishText(st);

  // IPA from the engine: per word, with silent letters and the liaison
  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      fetch("/api/ipa", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }), signal: ctrl.signal })
        .then(r => r.json()).then(d => { setIpaWords(d.words || null); setIpaFull(d.ipa || ""); }).catch(() => {});
    }, 120);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [text]);

  const item = useMemo(() => {
    const w = i => (ipaWords && ipaWords.length === 3 ? ipaWords[i] : null);
    // the word letter by letter, silent ones marked (the first letter of the sentence stays a capital)
    const letters = i => w(i)?.parts?.map((x, j) => ({ g: i === 0 && j === 0 ? x.g.toUpperCase() : x.g, silent: x.p === "" })) || null;
    const genre = `${g ? "féminin" : "masculin"}${pl ? " pluriel" : ""}`;
    // the adjective: masculine + what agreement adds
    let split = null;
    if (adj !== attr.m) {
      const added = g && attr.f !== attr.m ? (pl ? "féminin pluriel" : "féminin") : "pluriel";   // what the ending adds (timide only takes the plural)
      split = adj.startsWith(attr.m)
        ? [[attr.m, "forme de base"], [adj.slice(attr.m.length), `+ ${added}`]]
        : [[adj, `${added} de ${attr.m}`]];
    }
    const heardF = feminineHeard(attr);
    const heard = [
      g && heardF === true && `You HEAR the feminine: ${attr.m} → ${attr.f}, the final sound changes.`,
      g && heardF === false && `The feminine e is written, not heard: ${attr.m} and ${attr.f} sound the same.`,
      g && heardF === null && `${attr.m} already ends in -e: no change in the feminine.`,
      pl && "The plural s is written, not heard.",
      !g && !pl && "Masculine singular: the adjective as in the dictionary.",
      COMPS.etre[comp].cat === "nationalité" && "A nationality after être takes no capital letter.",
    ].filter(Boolean).join(" ");
    const link = w(0)?.link?.on ? [{ after: 0, label: `liaison [${w(0).link.c}]` }] : [];
    return {
      fr: text,
      parts: [
        { t: cap(person), role: "subj", label: "sujet", note: `${WHO[person]} · ${genre}`, ipa: w(0)?.ipa || "", letters: letters(0) },
        { t: verb, role: "verb", label: "être", note: `être · présent · ${person}`, ipa: w(1)?.ipa || "", letters: letters(1) },
        { t: adj, role: "attr", label: CAT_LABEL[COMPS.etre[comp].cat], split, ipa: w(2)?.ipa || "" },
      ],
      agree: [
        { from: 0, to: 1, label: `${person} → ${verb}` },
        { from: 0, to: 2, label: `${genre} → ${adj}` },
      ],
      links: link,
      heard,
    };
  }, [ipaWords, text, person, verb, adj, attr, g, pl, comp]);

  const cats = [...new Set(compsOf("etre").map(c => c.cat))];
  return (
    <section className={s.mini} aria-labelledby="a-toi">
      <div className={s.head}>
        <h2 id="a-toi" className={s.title}>À toi</h2>
        <p className={s.hint}>Change the subject or the adjective and watch what follows it.</p>
      </div>

      <div className={s.controls}>
        <div className={s.row} role="group" aria-label="Sujet">
          <span className={s.label}>Sujet</span>
          {PERSONS.map(p => <button key={p} type="button" className={`${s.chip} ${s.cSubj}`} aria-pressed={person === p} onClick={() => setPerson(p)}>{p}</button>)}
          {FIXED[person] === undefined && (
            <span className={s.genre} role="group" aria-label="Genre">
              <button type="button" className={s.chip} aria-pressed={fem} onClick={() => setFem(true)}>♀ féminin</button>
              <button type="button" className={s.chip} aria-pressed={!fem} onClick={() => setFem(false)}>♂ masculin</button>
            </span>
          )}
        </div>
        <div className={s.row} role="group" aria-label="Adjectif">
          <span className={s.label}>Adjectif</span>
          {cats.map(cat => (
            <span key={cat} className={s.group}>
              <span className={s.cat} aria-hidden="true">{CAT_LABEL[cat]}</span>
              {compsOf("etre").filter(c => c.cat === cat).map(c => (
                <button key={c.id} type="button" className={`${s.chip} ${s.cAttr}`} aria-pressed={comp === c.id} onClick={() => setComp(c.id)}>{c.attr.m}</button>
              ))}
            </span>
          ))}
        </div>
      </div>

      <div className={s.bench}>
        <div className={s.sentence}>
          <p className={s.fr} lang="fr" aria-live="polite">{text}.</p>
          <button type="button" className={s.icon} onClick={() => speak(text)} aria-label="Écouter la phrase" title="Écouter">🔊</button>
          <button type="button" className={s.decoBtn} aria-pressed={deco} onClick={() => setDeco(v => !v)}>{deco ? "◎ Recomposer" : "✦ Décomposer"}</button>
        </div>
        <p className={s.ipa}>{ipaFull ? <Ipa text={ipaFull} /> : " "}</p>
        <p className={s.en} lang="en">{en}</p>
        {deco && <Decomposer item={item} />}
      </div>
    </section>
  );
}
