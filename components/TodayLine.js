"use client";
/* "aujourd'hui c'est …" + its IPA.
   Client Component because the date must be YOUR computer's date when you open
   the page, not the moment the page was built on the server.
   On the server (and for a split second in the browser) a placeholder keeps the space. */
import { todayLine } from "@/lib/frenchDate";
import { useIsClient } from "@/lib/useIsClient";
import Ipa from "./Ipa";

export default function TodayLine() {
  const isClient = useIsClient();
  const today = isClient ? todayLine(new Date()) : null;

  return (
    <>
      <span className="date">{today ? today.text : "aujourd'hui c'est…"}</span>
      <span className="date-ipa">{today ? <Ipa text={today.ipa} /> : " "}</span>
    </>
  );
}
