/* Les sons › Ce qu'on écrit, ce qu'on dit → /phonetique/ecrit-oral  (?niveau=A2)
   Written French, careful speech and everyday speech, side by side.
   Server Component: Luciole's engine writes the careful IPA of every phrase
   (the everyday IPA is in the data, by hand), then EcritOral.js shows them. */
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { transcribe } from "@/lib/ipa/transcribe";
import { LEVELS, PHRASES, plainWritten } from "@/lib/phonetics/ecritOral";
import EcritOral from "./EcritOral";
import s from "./ecritOral.module.css";

export const metadata = { title: "Ce qu'on écrit, ce qu'on dit" };

const ipa = text => { try { return transcribe(text).ipa; } catch { return ""; } };

export default async function EcritOralPage({ searchParams }) {
  const { niveau } = await searchParams;
  const phrases = Object.fromEntries(LEVELS.map(lv => [lv, PHRASES[lv].map(p => ({ ...p, ipa: p.ipa || ipa(plainWritten(p.w)) }))]));
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-phon">Ce qu&apos;on écrit, ce qu&apos;on dit</h1>
          <p className="page-lede">Le français écrit, le français soigné… et ce que les gens disent vraiment.</p>
        </div>
        <Meli pose="telephone" priority />
      </div>

      <div className={s.intro} lang="en">
        <p><b>Soigné</b> (careful) is the French of the news, of class and of your book: every word is said.
          <b> Tous les jours</b> (everyday) is what you hear in the street, at work and in films: some sounds disappear.</p>
        <p>Learn to <i>understand</i> both. To speak, the careful version is always right; the everyday one sounds natural with friends.</p>
      </div>

      <EcritOral phrases={phrases} initialLevel={LEVELS.includes(niveau) ? niveau : "A1"} />
    </PageShell>
  );
}
