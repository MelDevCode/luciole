"use client";
/* The result card: French word + article, IPA, type and gender, English
   meanings, feminine form, learner note, audio, a link to the verb's
   conjugation page, "＋ Liste" (save it to a vocabulary list), and the other
   possible translations.
   If the search was a conjugated form ("irai"), a line says which verb it is. */
import { useState } from "react";
import Link from "next/link";
import { GENDER, ipaWithArticle, typeClass } from "@/lib/dictionnaire/format";
import { GROUP, AUX, PERSONS, TENSES } from "@/lib/dictionnaire/tenses";
import { playWord } from "@/lib/audio";
import AddToList from "@/components/AddToList";
import { itemFromDictionary } from "@/lib/vocab/items";
import { FAUX_AMIS_WORDS } from "@/lib/phonetics/fauxAmis";
import styles from "./dictionnaire.module.css";
import top from "./top.module.css";

export function Flag({ lang }) {
  return <span className={styles.flag} aria-label={lang === "fr" ? "français" : "anglais"}>{lang === "fr" ? "FR" : "EN"}</span>;
}

const TENSE_LABEL = { ...Object.fromEntries(TENSES.map(t => [t.key, t.label.toLowerCase()])), participe: "participe passé" };
const conjHref = (verb, tense) =>
  `/dictionnaire/conjugaison/${encodeURIComponent(verb)}` + (tense && tense !== "participe" ? `?temps=${tense}` : "");

export default function ResultCard({ res, onSwitch }) {
  const [selected, setSelected] = useState(0);
  const { term, lang, results, other, formOf = [] } = res;
  const e = results[selected] ?? results[0];
  const ipa = ipaWithArticle(e);
  const article = e.g === "mf" && !e.art ? "le / la " : e.art;
  const others = results.map((r, n) => ({ r, n })).filter(x => x.n !== selected);

  return (
    <article className="result">
      <div className="band">{lang === "fr" ? "✨ Mot français" : "✨ Trouvé !"}</div>
      <div className={top.head}>
        <div className={`src ${top.src}`}>{term} · {lang === "fr" ? "français" : "anglais →"}</div>
        <div className={top.actions}>
          <button className={`listen ${top.btn}`} type="button" onClick={() => playWord((e.audio ? "" : e.art || "") + e.fr, e.audio)}
                  title={e.audio ? "Enregistrement d'une voix native" : "Voix du navigateur"}>
            🔊 Écouter{e.audio && <span className={top.native}> · native</span>}
          </button>
          <AddToList item={itemFromDictionary(e)} />
        </div>
      </div>
      {other && (
        <button className="switch" type="button" onClick={() => onSwitch?.(other.lang)}>
          <Flag lang={other.lang} /> « {term} » est aussi un mot {other.lang === "en" ? "anglais" : "français"} → {other.word}
        </button>
      )}

      {formOf.length > 0 && (
        <ul className={styles.formOf} aria-label="Forme conjuguée">
          {formOf.map(f => (
            <li key={f.verb + f.tense}>
              <span aria-hidden="true">🔎</span> <strong>{term}</strong> = <Link href={conjHref(f.verb, f.tense)}>{f.verb}</Link>
              {" · "}{TENSE_LABEL[f.tense]}{f.persons.length > 0 && <> · {f.persons.map(n => PERSONS[n]).join(", ")}</>}
            </li>
          ))}
        </ul>
      )}

      <h2 className="word"><span className="art">{article}</span><span className="fr">{e.fr}</span></h2>
      {ipa && <p className="ipa">/{ipa}/</p>}

      <div className="tags">
        <span className={typeClass(e.pos)}>{e.pos}</span>
        {e.g && <span className={`tag ${e.g[0]}`}>{GENDER[e.g]}</span>}
        {e.verb && <span className="tag info">{GROUP[e.verb.group]}</span>}
        {e.verb && <span className="tag info">{AUX[e.verb.aux]}</span>}
        {e.senses[0]?.reg && <span className="tag reg">{e.senses[0].reg}</span>}
        {FAUX_AMIS_WORDS.has(e.fr) && (
          <Link className={`tag ${top.faux}`} href={`/vocabulaire/faux-amis?mot=${encodeURIComponent(e.fr)}`}
                title="Ce mot ressemble à un mot espagnol ou anglais, mais il veut dire autre chose">⚠ faux ami</Link>
        )}
      </div>

      <ol className="senses" aria-label="Sens en anglais">
        {e.senses.map((s, i) => <li key={i}>{s.text}{s.reg && <> <span className="reg-inline">{s.reg}</span></>}</li>)}
      </ol>

      {((e.fem && e.fem !== e.fr) || e.note) && (
        <p className="extra">
          {e.fem && e.fem !== e.fr && <>fém. : <strong>{e.fem}</strong></>}
          {e.fem && e.fem !== e.fr && e.note && <br />}
          {e.note && <>💡 {e.note}</>}
        </p>
      )}

      <div className={styles.actions}>
        {e.verb && (
          <Link className={`listen ${styles.conjLink}`} href={conjHref(e.fr)}>📖 Conjugaison →</Link>
        )}
      </div>

      {others.length > 0 && (
        <div className="others">
          <p className="others-label">Autres traductions</p>
          <div className="alt-chips">
            {others.map(({ r, n }) => (
              <button key={n} type="button" className="alt" title={`${r.pos} · ${r.senses[0]?.text || ""}`} onClick={() => setSelected(n)}>
                {(r.art || "") + r.fr}
              </button>
            ))}
          </div>
        </div>
      )}
    </article>
  );
}
