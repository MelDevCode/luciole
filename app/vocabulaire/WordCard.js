"use client";
/* Two ways to show an item:
   - WordCard: picture card (words that can be drawn). Placeholder until the icon exists.
   - WordRow:  a line in a list (expressions, verbs, abstract words…).
   Hover (mouse) shows the IPA and plays the word after a short pause;
   a click opens the word's panel. On touch screens: tap = open the panel. */
import { useRef } from "react";
import Ipa from "@/components/Ipa";
import { playWord } from "@/lib/audio";
import { markHeard } from "@/lib/heard";
import HeardMark from "@/components/HeardMark";
import { sayText, audioUrl, iconSrc, dayIconSrc } from "@/lib/vocab/items";
import ThemeIcon from "@/components/ThemeIcon";
import s from "./vocabulaire.module.css";
import panel from "./panel.module.css";

const HOVER_DELAY = 350;   // ms: long enough not to fire while the mouse just passes by

function useHoverSound(item, enabled) {
  const timer = useRef(null);
  return {
    onMouseEnter: () => {
      if (!enabled || !window.matchMedia("(hover: hover)").matches) return;
      timer.current = setTimeout(() => playWord(sayText(item), audioUrl(item)), HOVER_DELAY);
    },
    onMouseLeave: () => clearTimeout(timer.current),
  };
}

function Status({ value }) {
  if (!value) return null;
  return <span className={`${s.status} ${s[value]}`} title={value === "sais" ? "Je sais" : "À revoir"} aria-label={value === "sais" ? "je sais" : "à revoir"} />;
}

export function WordCard({ item, status, onOpen, onRemove, hoverSound, ipaAlways, eager = false }) {
  const hover = useHoverSound(item, hoverSound);
  const src = iconSrc(item);
  return (
    <div className={s.cardWrap}>
      <button type="button" className={`${s.card} ${ipaAlways ? s.ipaOn : ""}`} onClick={() => onOpen(item)} {...hover}
              aria-label={item.en ? `${item.fr}, ${item.en}` : item.fr}>
        <span className={s.pic}>
          {src ? <ThemeIcon src={src} day={dayIconSrc(item)} width={112} height={112} alt="" loading={eager ? "eager" : "lazy"} />
               : <span className={s.placeholder} title="Image à venir" aria-hidden="true">✦</span>}
        </span>
        <span className={s.cardFr}>{item.fr}</span>
        <span className={`${s.cardIpa} ${panel.ipa}`}><Ipa text={item.ipa} /></span>
        <Status value={status} />
        <HeardMark word={item.fr} className={s.heardCard} />
      </button>
      {onRemove && <button type="button" className={s.remove} onClick={() => onRemove(item)} aria-label={`Retirer ${item.fr} de la liste`}>×</button>}
    </div>
  );
}

/* "Je {suis} canadienne." → the part a grammar lesson is about glows (item.mark) */
function Marked({ text }) {
  return text.split(/(\{[^}]*\})/).filter(Boolean).map((p, k) =>
    p.startsWith("{") ? <mark key={k} className={s.mark}>{p.slice(1, -1)}</mark> : <span key={k}>{p}</span>);
}

/* action: an extra button at the end of the row (the grammar lessons put « ＋ Liste » there) */
export function WordRow({ item, status, onOpen, onRemove, hoverSound, ipaAlways, action }) {
  const hover = useHoverSound(item, hoverSound);
  return (
    <li className={`${s.row} ${ipaAlways ? s.ipaOn : ""}`}>
      <button type="button" className={s.rowMain} onClick={() => onOpen(item)} {...hover}>
        <span className={s.rowFr}>{item.mark ? <Marked text={item.mark} /> : item.fr}<Status value={status} /><HeardMark word={item.fr} /></span>
        <span className={`${s.rowIpa} ${panel.ipa}`}><Ipa text={item.ipa} /></span>
        <span className={s.rowEn}>{item.en}</span>
      </button>
      <button type="button" className={s.rowPlay} onClick={() => { markHeard(item.fr); playWord(sayText(item), audioUrl(item)); }} aria-label={`Écouter ${item.fr}`}>🔊</button>
      {action && <span className={s.rowAction}>{action}</span>}
      {onRemove && <button type="button" className={s.rowRemove} onClick={() => onRemove(item)} aria-label={`Retirer ${item.fr} de la liste`}>×</button>}
    </li>
  );
}
