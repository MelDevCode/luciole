"use client";
/* Faux amis: a Spanish or an English track. Each card: the French word, what
   it really means, the look-alike word and how to say ITS meaning in French,
   and a sentence. Everything can be heard; a card can go to a list.     */
import { useEffect, useState } from "react";
import Ipa from "@/components/Ipa";
import AddToList from "@/components/AddToList";
import { playWord } from "@/lib/audio";
import { FAUX_AMIS } from "@/lib/phonetics/fauxAmis";
import s from "./fauxAmis.module.css";

const plain = w => w.replace(/^(le |la |l'|les |un |une )/, "");
const slug = w => plain(w).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^a-z]+/gi, "-").toLowerCase();
const trackOf = mot => (FAUX_AMIS.en.some(f => plain(f.fr) === mot) && !FAUX_AMIS.es.some(f => plain(f.fr) === mot) ? "en" : "es");

function FauxAmi({ f, track, lit }) {
  const lang = track === "es" ? "ES" : "EN";
  return (
    <article id={slug(f.fr)} className={`${s.card} ${lit ? s.lit : ""}`}>
      <div className={s.top}>
        <button type="button" className={s.word} onClick={() => playWord(f.fr)} title="Écouter">
          <span className={s.fr}>{f.fr}</span> <Ipa text={f.ipa} className={s.ipa} />
        </button>
        <AddToList item={{ fr: f.fr, en: f.means, ipa: f.ipa, t: "faux ami", ex: f.ex, exIpa: f.exIpa, exEn: f.exEn, from: "faux-amis" }} compact />
      </div>
      <p className={s.means}>= {f.means}</p>
      <button type="button" className={s.ex} onClick={() => playWord(f.ex)} title="Écouter la phrase">
        <span className={s.exFr}>{f.ex} <span className={s.spk} aria-hidden="true">🔊</span></span>
        <Ipa text={f.exIpa} className={s.exIpa} />
        <span className={s.exEn}>{f.exEn}</span>
      </button>
      <div className={s.trap}>
        <p><span className={s.badge}>{lang}</span> <b className={s.trapWord}>{f.trap}</b> = {f.trapMeans}</p>
        <p className={s.say}>
          en français : <button type="button" className={s.sayBtn} onClick={() => playWord(f.say)}>{f.say}</button>{" "}
          <Ipa text={f.sayIpa} className={s.ipaSmall} />
        </p>
      </div>
    </article>
  );
}


export default function FauxAmis({ faux, mot = "" }) {
  const [track, setTrack] = useState(() => (mot ? trackOf(mot) : "es"));

  // ?mot=… (from the Dictionnaire badge): scroll to that card
  useEffect(() => {
    if (!mot) return;
    document.getElementById(slug(mot))?.scrollIntoView({ behavior: "smooth", block: "center" });
  }, [mot]);

  return (
    <div className={s.wrap}>
      <div className={s.trackRow}>
        <p className={s.hint}>Choisis ta langue : les pièges ne sont pas les mêmes.</p>
        <div className={s.tracks} role="group" aria-label="Je parle">
          <button type="button" className="tog" aria-pressed={track === "es"} onClick={() => setTrack("es")}>Espagnol</button>
          <button type="button" className="tog" aria-pressed={track === "en"} onClick={() => setTrack("en")}>Anglais</button>
        </div>
      </div>
      <div className={s.grid}>
        {faux[track].map(f => <FauxAmi key={f.fr + f.trap} f={f} track={track} lit={mot && plain(f.fr) === mot} />)}
      </div>
    </div>
  );
}
