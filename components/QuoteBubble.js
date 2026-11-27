"use client";
/* Méli's speech bubble with a random quote.
   - The first quote is the "quote of the day": it changes each day.
   - "Une autre" picks a random one.
   - Hover (mouse) or tap / Enter (touch, keyboard) swaps French + IPA for English.
   React "state" replaces the DOM edits of the old accueil.js:
   we change the state, and React redraws the bubble.                        */
import { useState } from "react";
import { QUOTES } from "@/lib/quotes";
import { useIsClient } from "@/lib/useIsClient";
import Ipa from "./Ipa";

// Same index all day long, a different one tomorrow
function quoteOfTheDay(d = new Date()) {
  const dayNumber = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 86400000);
  return dayNumber % QUOTES.length;
}

function randomIndex(not) {
  let i;
  do { i = Math.floor(Math.random() * QUOTES.length); } while (i === not && QUOTES.length > 1);
  return i;
}

export default function QuoteBubble() {
  const isClient = useIsClient();
  const [picked, setPicked] = useState(null);     // set by "Une autre"
  const [showEn, setShowEn] = useState(false);

  const index = picked ?? (isClient ? quoteOfTheDay() : null);
  const q = index === null ? null : QUOTES[index];

  function next() {                               // random is fine here: it runs on a click, in the browser
    setPicked(randomIndex(index));
    setShowEn(false);
  }

  function onClick() {
    if (!matchMedia("(hover: hover)").matches) setShowEn(v => !v);   // mouse users already have hover
  }
  function onKeyDown(e) {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setShowEn(v => !v); }
  }

  return (
    <section className="bubble" aria-label="Citation du jour">
      <div className={`quote ${showEn ? "show-en" : ""}`} tabIndex={0} onClick={onClick} onKeyDown={onKeyDown}>
        <div className="quote-face q-fr-face">
          <p className="quote-fr" lang="fr">{q?.fr ?? " "}</p>
          <p className="quote-ipa">{q && <Ipa text={q.ipa} />}</p>
        </div>
        <div className="quote-face q-en-face" lang="en">
          <p className="quote-fr">{q?.en}</p>
          {q?.idiom && <p className="quote-idiom">≈ {q.idiom}</p>}
        </div>
      </div>
      <div className="quote-foot">
        <p className="quote-by">{q && "— " + q.by}</p>
        <span className="quote-hint">🇬🇧 survole la citation</span>
        <button className="refresh" type="button" onClick={next}>🔄 Une autre</button>
      </div>
    </section>
  );
}
