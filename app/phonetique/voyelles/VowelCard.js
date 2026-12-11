"use client";
/* One vowel card: symbol, mouth picture, badges, description, spelling,
   three example words you can click, and 🔊 to hear all three in a row.
   Client Component: it reacts to clicks and remembers which word is playing. */
import { useRef, useState } from "react";
import Image from "next/image";
import { playWord, stopAll } from "@/lib/audio";
import { markHeard } from "@/lib/heard";
import HeardMark from "@/components/HeardMark";
import { VOWEL_AUDIO } from "@/lib/vowels";
import styles from "./voyelles.module.css";

const plain = w => w.replace(/\*/g, "");

// "f*eu*" → f<b>eu</b>: the letters between * are highlighted
function Highlighted({ word }) {
  return word.split(/(\*[^*]+\*)/).filter(Boolean).map((part, i) =>
    part.startsWith("*") ? <b key={i} className={styles.hl}>{part.slice(1, -1)}</b> : part
  );
}

function Badge({ icon, children }) {
  return <span className={styles.vbadge}><b className={styles.badgeIco} aria-hidden="true">{icon}</b>{children}</span>;
}

export function OpeningDots({ n }) {
  return (
    <span className={styles.dots} aria-hidden="true">
      {[1, 2, 3, 4].map(i => <i key={i} className={i <= n ? styles.on : undefined} />)}
    </span>
  );
}

export default function VowelCard({ d }) {
  const [playing, setPlaying] = useState(null);   // null, a word index (0-2), or { all: true, i }
  const run = useRef(0);                           // increases on every new action: lets "play all" stop
  const allOn = playing !== null && typeof playing === "object";

  async function playOne(i) {
    const id = ++run.current;
    setPlaying(i);
    markHeard(plain(d.ex[i]));
    await playWord(plain(d.ex[i]), VOWEL_AUDIO[plain(d.ex[i])]);
    if (run.current === id) setPlaying(null);
  }

  async function playAll() {
    const id = ++run.current;
    if (allOn) { stopAll(); setPlaying(null); return; }        // second click on 🔊 = stop
    for (let i = 0; i < d.ex.length; i++) {
      setPlaying({ all: true, i });
      markHeard(plain(d.ex[i]));
      await playWord(plain(d.ex[i]), VOWEL_AUDIO[plain(d.ex[i])]);
      if (run.current !== id) return;                          // something else started: stop here
    }
    setPlaying(null);
  }

  const cls = [styles.vcard, d.nasal && styles.nasal, d.glide && styles.glide].filter(Boolean).join(" ");

  return (
    <article className={cls}>
      <div className={styles.vtop}>
        <h3 className={styles.vsym}>{d.sym}</h3>
        <button type="button" className={`${styles.vplay} ${allOn ? styles.playing : ""}`}
                onClick={playAll} aria-label={`Écouter les exemples de ${d.sym}`}>🔊</button>
      </div>

      <Image className={styles.vmouth} src={d.img} width={240} height={165} alt={`Bouche pour ${d.sym} : lèvres ${d.lips}`} />

      <div className={styles.vbadges}>
        <Badge icon="👄">{d.lips}</Badge>
        <Badge icon="👅">{d.tongue}</Badge>
        {d.open && <span className={styles.vbadge} role="img" aria-label={`ouverture ${d.open} sur 4`}><OpeningDots n={d.open} /></span>}
        {d.nasal && <Badge icon="👃">nasale</Badge>}
        {d.glide && <Badge icon="➰">glissée</Badge>}
      </div>

      <p className={styles.vdesc}>{d.desc}</p>
      <p className={styles.vspell}>{d.spell}</p>

      <div className={styles.vex}>
        {d.ex.map((w, i) => {
          const on = playing === i || (allOn && playing.i === i);
          return (
            <button key={w} type="button" className={`${styles.vword} ${on ? styles.playing : ""}`}
                    onClick={() => playOne(i)} aria-label={`Écouter ${plain(w)}`}>
              <Highlighted word={w} /><HeardMark word={plain(w)} />
            </button>
          );
        })}
      </div>

      {d.note && <p className={styles.vnote}>{d.note}</p>}
    </article>
  );
}
