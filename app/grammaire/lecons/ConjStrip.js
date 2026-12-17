"use client";
/* The six forms of one tense on one band (replaces the big table in a lesson).
   Pronoun small, form big, IPA under it. Silent letters faded, j' élision and
   the ‿ liaison kept. Forms that SOUND the same share a colour (es = est).
   Tap a form to hear it; ▶ plays the six, each one lighting up like a firefly.
   Several verbs (aller · faire · prendre): one band, a selector to switch.   */
import Link from "next/link";
import { useRef, useState } from "react";
import { speak, stopSpeech } from "@/lib/voice";
import { WithSilent } from "@/app/dictionnaire/Conjugation";
import s from "./strip.module.css";

const PRONOUNS = ["je", "tu", "il", "nous", "vous", "ils"];
const IPA_P = ["ʒə", "ty", "il", "nu", "vu", "il"];
const VOWEL = /^(\[h\])?[aeiouyâêîôûéèœ]/i;
const plain = w => w.replace(/\([^)]*\)/g, "").replace(/[[\]]/g, "");
const TWINS = ["twinA", "twinB", "twinC"];

function cell(form, ipa, n) {
  const p = PRONOUNS[n], vowel = VOWEL.test(form);
  if (p === "je" && vowel) return { pro: <span className="el">j&apos;</span>, ipa: `ʒ${ipa}`, say: `j'${plain(form)}` };
  if (["nous", "vous", "ils"].includes(p) && vowel)
    return { pro: <>{p}<span className="lz">‿</span></>, ipa: <>{IPA_P[n]}<span className="lz">.z‿</span>{ipa}</>, say: `${p} ${plain(form)}` };
  return { pro: p, ipa: `${IPA_P[n]} ${ipa}`, say: `${p} ${plain(form)}` };
}

export default function ConjStrip({ tables }) {
  const [pick, setPick] = useState(0);
  const [playing, setPlaying] = useState(null);
  const [all, setAll] = useState(false);
  const run = useRef(0);
  const { verb, dict, tense, forms } = tables[pick] || tables[0];

  function choose(n) {
    if (n === pick) return;
    run.current++; stopSpeech(); setAll(false); setPlaying(null);
    setPick(n);
  }

  // same sound → same colour (only for sounds shared by 2+ forms)
  const groups = {};
  forms.forEach(f => { if (f) groups[f[1]] = (groups[f[1]] || 0) + 1; });
  const shared = Object.keys(groups).filter(k => groups[k] > 1);
  const count = forms.filter(Boolean).length;
  const long = forms.some(f => f && plain(f[0]).length > 8);     // passé composé: « sommes allé(e)s »
  const cells = forms.map((f, n) => f && { ...cell(f[0], f[1], n), form: f[0], twin: shared.indexOf(f[1]) });

  async function say(n) {
    const id = ++run.current;
    setAll(false); setPlaying(n);
    await speak(cells[n].say);
    if (run.current === id) setPlaying(null);
  }
  async function playAll() {
    const id = ++run.current;
    if (all) { stopSpeech(); setAll(false); setPlaying(null); return; }
    setAll(true);
    for (let n = 0; n < cells.length; n++) {
      if (!cells[n]) continue;
      setPlaying(n);
      await speak(cells[n].say);
      if (run.current !== id) return;
      await new Promise(r => setTimeout(r, 220));
    }
    setPlaying(null); setAll(false);
  }

  return (
    <section className={s.strip} aria-label={`${verb} · ${tense}`}>
      <div className={s.top}>
        {tables.length > 1 ? (
          <div className={s.name}>
            <div className={s.pick} role="group" aria-label="Choisir le verbe">
              {tables.map((t, n) => (
                <button key={t.verb} type="button" lang="fr" aria-pressed={n === pick}
                        className={`${s.pickBtn} ${n === pick ? s.picked : ""}`} onClick={() => choose(n)}>{t.verb}</button>
              ))}
            </div>
            <span className={s.tense}>{tense}</span>
          </div>
        ) : (
          <p className={s.name}><span className={s.verb} lang="fr">{verb}</span><span className={s.tense}>{tense}</span></p>
        )}
        <button type="button" className={s.playAll} aria-pressed={all} onClick={playAll}
                aria-label={all ? "Arrêter" : "Écouter les six formes"} title={all ? "Arrêter" : "Tout écouter"}>
          {all ? "■" : "▶"}
        </button>
      </div>
      <ul key={verb} className={`${s.forms} ${long ? s.long : ""} ${count < 6 ? s.few : ""}`}>
        {cells.map((c, n) => c && (
          <li key={n}>
            <button type="button" onClick={() => say(n)}
                    className={`${s.form} ${c.twin >= 0 ? s[TWINS[c.twin % 3]] : ""} ${playing === n ? s.lit : ""}`}>
              <span className={s.pro} aria-hidden="true">{c.pro}</span>
              <span className={s.word} lang="fr" aria-hidden="true"><WithSilent form={c.form} /></span>
              <span className={s.ipa} aria-hidden="true">/{c.ipa}/</span>
              <span className="sr">{`${c.say}, écouter`}</span>
            </button>
          </li>
        ))}
      </ul>
      <div className={s.foot}>
        {shared.length > 0 && <span className={s.legend}><i className={s.dot} /> même couleur = même son</span>}
        <Link className={s.more} href={`/dictionnaire/conjugaison/${encodeURIComponent(dict || verb)}`}>Tous les temps de {dict || verb} →</Link>
      </div>
    </section>
  );
}
