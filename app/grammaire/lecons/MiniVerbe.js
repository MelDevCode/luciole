"use client";
/* « À toi » for the verb lessons (Le verbe être keeps its own MiniEtre, the model for this one).
   Pick a subject, one of the lesson's verbs and a complement (and the negative or the
   gender when the lesson teaches it); the sentence, its IPA and its English follow.
   « ✦ Décomposer » takes it apart: subject, ne, verb, pas, infinitive / participle…
   The sentences come from atoi.js, built only on the verbs each lesson teaches.        */
import { useEffect, useMemo, useState } from "react";
import Ipa from "@/components/Ipa";
import { speak } from "@/lib/voice";
import { A_TOI, ALL, FIXED, build, compLabels, verbLabel } from "./atoi";
import Decomposer from "./Decomposer";
import s from "./mini.module.css";

const squash = t => t.toLowerCase().replace(/[^\p{L}']/gu, "");

/* the engine's words → one IPA per block (a word that straddles two blocks: no IPA there) */
function ipaPerBlock(blocks, words) {
  if (!words?.length) return blocks.map(() => null);
  let w = 0;
  return blocks.map(b => {
    const want = squash(b.t);
    let got = "";
    const mine = [];
    while (w < words.length && got.length < want.length) { got += squash(words[w].t); mine.push(words[w]); w++; }
    return got === want ? mine : null;
  });
}

export default function MiniVerbe({ id }) {
  const cfg = A_TOI[id];
  const persons = cfg.kind === "faut" ? [] : cfg.persons || ALL;
  const [person, setPerson] = useState(persons[0] || "il");
  const [fem, setFem] = useState(true);
  const [vi, setVi] = useState(0);
  const [ci, setCi] = useState(0);
  const [neg, setNeg] = useState(false);
  const [deco, setDeco] = useState(false);          // off by default: the learner opens it
  const [ipaWords, setIpaWords] = useState(null);
  const [ipaFull, setIpaFull] = useState("");

  const r = build(id, { person, vi, ci, neg, fem });
  const comps = compLabels(id, vi);

  // IPA from the engine, with the liaisons and the silent letters
  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      fetch("/api/ipa", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: r.say }), signal: ctrl.signal })
        .then(x => x.json()).then(d => { setIpaWords(d.words || null); setIpaFull(d.ipa || ""); }).catch(() => {});
    }, 120);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [r.say]);

  const item = useMemo(() => {
    const per = ipaPerBlock(r.blocks, ipaWords);
    const links = [];
    const parts = r.blocks.map((b, i) => {
      const ws = per[i];
      if (ws?.length && ws[ws.length - 1].link?.on && i < r.blocks.length - 1) { const l = ws[ws.length - 1].link; links.push({ after: i, label: `${l.type === "enchain" ? "enchaînement" : "liaison"} [${l.c}]` }); }
      const one = ws?.length === 1 && ws[0].parts ? ws[0].parts.map((x, j) => ({ g: i === 0 && j === 0 ? x.g.toUpperCase() : x.g, silent: x.p === "" })) : null;
      return { ...b, ipa: ws ? ws.map(x => x.ipa).join(" ") : "", letters: one };
    });
    return { fr: r.text, parts, agree: r.agree, links, heard: r.heard };
  }, [r.text, r.blocks, r.agree, r.heard, ipaWords]);

  const showGenre = cfg.agree && FIXED[person] === undefined;
  const cats = [...new Set(comps.map(x => x.cat))];
  const chooseVerb = n => { setVi(n); setCi(0); };

  return (
    <section className={s.mini} aria-labelledby="a-toi">
      <div className={s.head}>
        <h2 id="a-toi" className={s.title}>À toi</h2>
        <p className={s.hint}>{cfg.hint}</p>
      </div>

      <div className={s.controls}>
        {persons.length > 0 && (
          <div className={s.row} role="group" aria-label="Sujet">
            <span className={s.label}>{cfg.tense === "imp" ? "À qui" : "Sujet"}</span>
            {persons.map(p => <button key={p} type="button" className={`${s.chip} ${s.cSubj}`} aria-pressed={person === p} onClick={() => setPerson(p)}>{p}</button>)}
            {showGenre && (
              <span className={s.genre} role="group" aria-label="Genre">
                <button type="button" className={s.chip} aria-pressed={fem} onClick={() => setFem(true)}>♀ féminin</button>
                <button type="button" className={s.chip} aria-pressed={!fem} onClick={() => setFem(false)}>♂ masculin</button>
              </span>
            )}
          </div>
        )}
        {cfg.verbs.length > 1 && (
          <div className={s.row} role="group" aria-label="Verbe">
            <span className={s.label}>Verbe</span>
            {cfg.verbs.map((v, n) => (
              <button key={v.v} type="button" lang="fr" className={`${s.chip} ${s.cVerb}`} aria-pressed={vi === n} onClick={() => chooseVerb(n)}>{verbLabel(id, v)}</button>
            ))}
          </div>
        )}
        <div className={s.row} role="group" aria-label={cfg.kind === "venir" ? "Lieu" : "Complément"}>
          <span className={s.label}>{cfg.kind === "venir" ? "Lieu" : cfg.kind === "faut" ? "Règle" : "Suite"}</span>
          {cats.map(cat => (
            <span key={cat || "-"} className={s.group}>
              {cat && <span className={s.cat} aria-hidden="true">{cat}</span>}
              {comps.map((x, n) => x.cat === cat && (
                <button key={n} type="button" lang="fr" className={`${s.chip} ${s.cAttr}`} aria-pressed={ci === n} onClick={() => setCi(n)}>{x.label}</button>
              ))}
            </span>
          ))}
        </div>
        {cfg.neg && (
          <div className={s.row} role="group" aria-label="Phrase">
            <span className={s.label}>Phrase</span>
            <button type="button" className={`${s.chip} ${s.cNeg}`} aria-pressed={!neg} onClick={() => setNeg(false)}>affirmative</button>
            <button type="button" className={`${s.chip} ${s.cNeg}`} aria-pressed={neg} onClick={() => setNeg(true)}>ne … pas</button>
          </div>
        )}
      </div>

      <div className={s.bench}>
        <div className={s.sentence}>
          <p className={s.fr} lang="fr" aria-live="polite">{r.text}</p>
          <button type="button" className={s.icon} onClick={() => speak(r.say)} aria-label="Écouter la phrase" title="Écouter">🔊</button>
          <button type="button" className={s.decoBtn} aria-pressed={deco} onClick={() => setDeco(v => !v)}>{deco ? "◎ Recomposer" : "✦ Décomposer"}</button>
        </div>
        <p className={s.ipa}>{ipaFull ? <Ipa text={ipaFull} /> : " "}</p>
        <p className={s.en} lang="en">{r.en}</p>
        {deco && <Decomposer item={item} />}
      </div>
    </section>
  );
}
