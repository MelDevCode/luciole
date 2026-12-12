"use client";
/* Transcrire: one card with the text box and, right under it, <IpaText>.
   The transcription is made on the server (/api/ipa), because it needs the
   88 000-word dictionary. It's free and local, so we transcribe while you
   type (400 ms after the last key).                                        */
import { useEffect, useState } from "react";
import IpaText from "@/components/IpaText";
import AddToList from "@/components/AddToList";
import styles from "./transcription.module.css";

const EXAMPLES = [
  "Nous avons deux enfants.",
  "Il était une fois une méduse qui ne dormait jamais.",
];

export default function Transcription({ initial = "" }) {
  const [text, setText] = useState(initial || EXAMPLES[0]);
  const [data, setData] = useState(null);
  const [error, setError] = useState("");
  const [silent, setSilent] = useState(true);
  const [traps, setTraps] = useState(false);

  useEffect(() => {
    const value = text.trim();
    if (!value) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      fetch("/api/ipa", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: value }), signal: ctrl.signal })
        .then(r => r.json().then(d => (r.ok ? d : Promise.reject(new Error(d.error)))))
        .then(d => { setData(d); setError(""); })
        .catch(e => { if (e.name !== "AbortError") setError(e.message || "Erreur"); });
    }, 400);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [text]);

  return (
    <div className={styles.wrap}>
      <section className={styles.panel} aria-label="Transcrire">
        <textarea className={styles.input} value={text} rows={3} lang="fr" maxLength={5000}
                  onChange={e => setText(e.target.value)} placeholder="Écris une phrase en français…" aria-label="Texte en français" />
        <div className={styles.toolbar}>
          <span className={styles.small}>Exemples :</span>
          {EXAMPLES.map(ex => (
            <button key={ex} type="button" className={styles.chip} onClick={() => setText(ex)}>{ex}</button>
          ))}
        </div>

        <div className={styles.result} aria-live="polite">
          <div className={styles.opts}>
            {/* save the phrase with its IPA to a vocabulary list (short texts only) */}
            {!error && data && text.trim() && text.trim().length <= 500 && (
              <span className={styles.save}>
                <AddToList item={{ fr: text.trim(), en: "", ipa: data.ipa, t: "phrase", from: "transcrire" }} />
              </span>
            )}
            <label className={styles.check}><input type="checkbox" checked={silent} onChange={e => setSilent(e.target.checked)} /> Lettres muettes</label>
            <label className={styles.check} title="The sounds that don't exist in Spanish (y, ø, ʁ, z, nasal vowels…)">
              <input type="checkbox" checked={traps} onChange={e => setTraps(e.target.checked)} /> Sons difficiles
            </label>
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
          {!error && data && text.trim() && <IpaText data={data} silent={silent} traps={traps} />}
        </div>

        <p className={styles.legend}>
          <span className={styles.lgOblig} /> obligatoire · <span className={styles.lgFacult} /> facultative ·
          <span className={styles.lgBad} /> interdite · <span className={styles.lgEnc} /> enchaînement ·
          <b className={styles.lgMute}>e</b> lettre muette · <b className={styles.lgSchwa}>ə</b> souvent avalé
        </p>
        <p className={styles.small}>Click a word, a link or a sound to see why. Words that aren&apos;t in the dictionary are transcribed with the spelling rules: double-check them.</p>
      </section>
    </div>
  );
}
