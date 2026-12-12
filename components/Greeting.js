"use client";
/* The top of the home page: Méli and her bubble.
     « Bon week-end, Melissa ! »      ← the wish of the moment (lib/greetings.js)
     aujourd'hui c'est vendredi…      ← hover, focus or tap shows its IPA
   Client Component: it needs YOUR clock. On the server (and for a split second
   in the browser) it shows « Bonne journée » and a placeholder date.        */
import { useState } from "react";
import { GREETINGS, greetingFor } from "@/lib/greetings";
import { todayLine } from "@/lib/frenchDate";
import { useIsClient } from "@/lib/useIsClient";
import Ipa from "./Ipa";
import Meli from "./Meli";

export default function Greeting({ name }) {
  const isClient = useIsClient();
  const now = isClient ? new Date() : null;
  const g = GREETINGS[now ? greetingFor(now) : "journee"];
  const today = now ? todayLine(now) : null;
  const [showIpa, setShowIpa] = useState(false);     // taps (touch screens have no hover)

  return (
    <div className="scene">
      <Meli pose={g.pose} priority />
      <section className="bubble wish" aria-label="Le mot de Méli">
        <h1 className="wish-fr">{g.fr}, {name} !</h1>
        <button type="button" className={`wish-date ${showIpa ? "show" : ""}`} onClick={() => setShowIpa(v => !v)}
                title="Survoler pour voir l'API">
          <span className="wish-date-text">{today ? today.text : "aujourd'hui c'est…"}</span>
          <span className="wish-date-ipa" aria-hidden="true">{today ? <Ipa text={today.ipa} /> : " "}</span>
        </button>
      </section>
    </div>
  );
}
