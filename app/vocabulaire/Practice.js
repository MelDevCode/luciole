"use client";
/* Two quiet ways to practise the words on screen (no points, no streaks):
   - Écoute: hear a word, pick it (picture or text). "À revoir" words come up more.
   - Cartes: flashcards. Front = French (or English), back = IPA, meaning, sentence.
     "Je sais / À revoir" marks the word and moves on.                       */
import { useState } from "react";
import Ipa from "@/components/Ipa";
import Meli from "@/components/Meli";
import { playWord } from "@/lib/audio";
import { sayText, audioUrl, iconSrc, dayIconSrc, itemKey } from "@/lib/vocab/items";
import ThemeIcon from "@/components/ThemeIcon";
import { useStatus } from "@/lib/vocab/useVocab";
import s from "./vocabulaire.module.css";

// random helpers outside the components (React's purity rule)
const shuffle = list => {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
};

function makeRound(words, status, lastKey) {
  // "à revoir" words count three times, words I know only once in three
  const weighted = words.flatMap(w => {
    const st = status[itemKey(w)];
    return Array(st === "revoir" ? 3 : 1).fill(w).filter(() => st !== "sais" || Math.random() < 0.34);
  });
  const pool = weighted.length ? weighted : words;
  let target;
  do { target = pool[Math.floor(Math.random() * pool.length)]; } while (pool.length > 1 && itemKey(target) === lastKey);
  const sameKind = words.filter(w => itemKey(w) !== itemKey(target) && !!iconSrc(w) === !!iconSrc(target));
  const others = sameKind.length >= 3 ? sameKind : words.filter(w => itemKey(w) !== itemKey(target));
  return { target, choices: shuffle([target, ...shuffle(others).slice(0, 3)]) };
}

const say = item => playWord(sayText(item), audioUrl(item));

export function Ecoute({ words }) {
  const [status] = useStatus();
  const [round, setRound] = useState(null);
  const [picked, setPicked] = useState(null);
  const [score, setScore] = useState({ ok: 0, total: 0 });

  if (words.length < 2) return <p className={s.hint}>Il faut au moins deux mots pour jouer.</p>;

  function next() {
    const r = makeRound(words, status, round && itemKey(round.target));
    setRound(r);
    setPicked(null);
    say(r.target);
  }

  function choose(w) {
    if (picked) return;
    setPicked(w);
    setScore(sc => ({ ok: sc.ok + (itemKey(w) === itemKey(round.target)), total: sc.total + 1 }));
  }

  if (!round) {
    return (
      <div className={s.practiceStart}>
        <p>J&apos;entends un mot… lequel est-ce ?</p>
        <button type="button" className={s.bigBtn} onClick={next}>▶ Commencer</button>
      </div>
    );
  }

  const pictures = round.choices.every(w => iconSrc(w));
  const right = picked && itemKey(picked) === itemKey(round.target);
  return (
    <div className={s.practice}>
      <div className={s.practiceBar}>
        <button type="button" className={s.bigBtn} onClick={() => say(round.target)}>🔊 Réécouter</button>
        <span className={s.score}>{score.ok} / {score.total}</span>
      </div>
      <div className={pictures ? s.choicePics : s.choiceWords}>
        {round.choices.map(w => {
          const isTarget = itemKey(w) === itemKey(round.target);
          const state = !picked ? "" : isTarget ? s.good : itemKey(w) === itemKey(picked) ? s.bad : s.dim;
          return (
            <button key={itemKey(w)} type="button" className={`${s.choice} ${state}`} onClick={() => choose(w)}>
              {pictures ? <ThemeIcon src={iconSrc(w)} day={dayIconSrc(w)} width={110} height={110} alt={picked ? w.fr : "image"} /> : w.fr}
              {pictures && picked && <span className={s.choiceLabel}>{w.fr}</span>}
            </button>
          );
        })}
      </div>
      {picked && (
        <div className={s.feedback}>
          <Meli key={right ? "bravo" : "oups"} pose={right ? "bravo" : "oups"} className={s.feedbackMeli} />
          <p><strong>{right ? "Oui !" : "Non :"}</strong> {round.target.fr} <Ipa text={round.target.ipa} /> · {round.target.en}</p>
          <button type="button" className={s.bigBtn} onClick={next}>Suivant →</button>
        </div>
      )}
    </div>
  );
}

export function Cartes({ words }) {
  const [status, setStatus] = useStatus();
  const [order, setOrder] = useState(words);
  const [i, setI] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [front, setFront] = useState("fr");

  if (!order.length) return <p className={s.hint}>Pas de mots ici.</p>;
  const w = order[Math.min(i, order.length - 1)];
  const go = n => { setI((n + order.length) % order.length); setFlipped(false); };
  const mark = value => { setStatus(itemKey(w), value); go(i + 1); };
  const src = iconSrc(w);

  return (
    <div className={s.practice}>
      <div className={s.practiceBar}>
        <span className={s.score}>{i + 1} / {order.length}</span>
        <span className={s.grow} />
        <button type="button" className="tog" aria-pressed={front === "fr"} onClick={() => setFront("fr")}>Recto français</button>
        <button type="button" className="tog" aria-pressed={front === "en"} onClick={() => setFront("en")}>Recto anglais</button>
        <button type="button" className={s.smallBtn} onClick={() => { setOrder(shuffle(words)); setI(0); setFlipped(false); }}>Mélanger</button>
      </div>

      <button type="button" className={`${s.flash} ${flipped ? s.flipped : ""}`} onClick={() => setFlipped(f => !f)}
              aria-label={flipped ? "Voir le recto" : "Retourner la carte"}>
        {src && <ThemeIcon src={src} day={dayIconSrc(w)} width={130} height={130} alt="" />}
        {!flipped ? (
          <span className={s.flashFront}>{front === "fr" ? w.fr : w.en}</span>
        ) : (
          <span className={s.flashBack}>
            <span className={s.flashFr}>{w.fr}</span>
            <Ipa text={w.ipa} className={s.flashIpa} />
            <span className={s.flashEn}>{w.en}</span>
            {w.ex && <span className={s.flashEx}><Ipa text={w.ex} slashes={false} className={s.exFr} /><br /><Ipa text={w.exIpa} /></span>}
          </span>
        )}
        <span className={s.flipHint}>{flipped ? "" : "toucher pour retourner"}</span>
      </button>

      <div className={s.flashActions}>
        <button type="button" className={s.smallBtn} onClick={() => go(i - 1)} aria-label="Carte précédente">←</button>
        <button type="button" className={s.smallBtn} onClick={() => say(w)}>🔊</button>
        <button type="button" className={s.stBtn} aria-pressed={status[itemKey(w)] === "revoir"} onClick={() => mark("revoir")}>↻ À revoir</button>
        <button type="button" className={s.stBtn} aria-pressed={status[itemKey(w)] === "sais"} onClick={() => mark("sais")}>✓ Je sais</button>
        <button type="button" className={s.smallBtn} onClick={() => go(i + 1)} aria-label="Carte suivante">→</button>
      </div>
    </div>
  );
}
