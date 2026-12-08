"use client";
/* Le laboratoire: switch each link between two words on or off, see the IPA
   change and hear the difference. Forbidden links turn red, missing compulsory
   ones turn amber, with the reason.                                          */
import { useState } from "react";
import { SENTENCES, defaultState, ipaSegments, speechText } from "@/lib/phonetics/liaison";
import { speak } from "@/lib/voice";
import styles from "./liaison.module.css";

const KIND = {
  oblig: "obligatoire", facult: "facultative", interdite: "interdite", enchain: "enchaînement",
};

export default function Labo() {
  const [n, setN] = useState(0);
  const [states, setStates] = useState(() => SENTENCES.map(defaultState));
  const [msg, setMsg] = useState(null);       // { kind, text }
  const [playing, setPlaying] = useState(false);

  const s = SENTENCES[n];
  const state = states[n];

  function go(d) { setN(i => (i + d + SENTENCES.length) % SENTENCES.length); setMsg(null); }

  function toggle(i) {
    const j = s.j[i];
    const on = !state[i];
    setStates(all => all.map((st, k) => (k === n ? st.map((v, x) => (x === i ? on : v)) : st)));
    if (j.t === "interdite") setMsg(on ? { kind: "bad", text: `Interdite : ${j.why}.` } : { kind: "ok", text: "Bien : pas de liaison ici." });
    else if (j.t === "oblig") setMsg(on ? { kind: "ok", text: `Obligatoire : ${j.why}.` } : { kind: "warn", text: `Attention, elle est obligatoire : ${j.why}.` });
    else if (j.t === "facult") setMsg({ kind: "info", text: `Facultative : ${j.why}.` });
    else setMsg(on ? { kind: "ok", text: `Enchaînement : le [${j.c}] glisse vers le mot suivant.` }
                   : { kind: "warn", text: `Sans enchaînement, la phrase sonne hachée : le [${j.c}] sonne déjà, laisse-le glisser.` });
  }

  function reset() {
    setStates(all => all.map((st, k) => (k === n ? defaultState(s) : st)));
    setMsg({ kind: "ok", text: "Voilà la prononciation correcte." });
  }

  async function listen() {
    setPlaying(true);
    await speak(speechText(s, state), { rate: 0.85 });
    setPlaying(false);
  }

  return (
    <section className={styles.lab} aria-labelledby="h-lab">
      <div className={styles.labHead}>
        <h2 id="h-lab" className={styles.h2}>Le laboratoire</h2>
        <p className={styles.labHint}>Clique entre les mots pour activer ou couper le lien, puis écoute.</p>
        <div className={styles.nav}>
          <button type="button" onClick={() => go(-1)} aria-label="Phrase précédente">←</button>
          <span>{n + 1} / {SENTENCES.length}</span>
          <button type="button" onClick={() => go(1)} aria-label="Phrase suivante">→</button>
        </div>
      </div>

      <p className={styles.sentence} lang="fr">
        {s.words.map(([w], i) => (
          <span key={i} className={styles.wordWrap}>
            <span className={styles.word}>{w}</span>
            {i < s.j.length && (s.j[i]
              ? (
                <button type="button" onClick={() => toggle(i)}
                        className={`${styles.link} ${styles[s.j[i].t]} ${state[i] ? styles.linkOn : ""}`}
                        aria-pressed={state[i]} aria-label={`Lien ${KIND[s.j[i].t]} entre « ${w} » et « ${s.words[i + 1][0]} »`}>
                  {state[i] ? (s.j[i].t === "enchain" ? "⁀" : "‿") : "·"}
                </button>
              )
              : <span className={styles.gap} />)}
          </span>
        ))}
      </p>

      <p className={styles.ipa} aria-live="polite">
        /{ipaSegments(s, state).map((seg, i) => (
          <span key={i} className={seg.k ? styles[seg.k] : undefined}>{seg.t}</span>
        ))}/
      </p>
      <p className={styles.en}>{s.en}{s.src && <span className={styles.src}> · {s.src}</span>}</p>

      <div className={styles.labFoot}>
        <p className={`${styles.msg} ${msg ? styles[msg.kind] : ""}`} aria-live="polite">{msg?.text}</p>
        <button type="button" className={styles.ghost} onClick={reset} title="Remettre les liaisons comme un Français les dirait">⟲ Prononciation correcte</button>
        <button type="button" className={styles.play} onClick={listen} disabled={playing}>🔊 Écouter</button>
      </div>

      <p className={styles.legend}>
        <span className={styles.lgOblig} /> obligatoire · <span className={styles.lgFacult} /> facultative ·
        <span className={styles.lgBad} /> interdite · <span className={styles.lgEnc} /> enchaînement
      </p>
    </section>
  );
}
