/* Les mots → Faux amis → /vocabulaire/faux-amis  (?mot=nombre opens the right track on that word)
   Server Component: it adds the IPA to every word and sentence with
   Luciole's engine, then hands everything to FauxAmis.js.               */
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { transcribe } from "@/lib/ipa/transcribe";
import { FAUX_AMIS } from "@/lib/phonetics/fauxAmis";
import FauxAmis from "./FauxAmis";
import styles from "./fauxAmis.module.css";

export const metadata = { title: "Faux amis" };

const ipa = text => { try { return transcribe(text).ipa; } catch { return ""; } };
const withIpa = f => ({ ...f, ipa: ipa(f.fr), sayIpa: ipa(f.say), exIpa: ipa(f.ex) });

export default async function FauxAmisPage({ searchParams }) {
  const { mot } = await searchParams;
  const faux = { es: FAUX_AMIS.es.map(withIpa), en: FAUX_AMIS.en.map(withIpa) };
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-gram">Faux amis</h1>
          <p className={styles.lede}>Des mots qui ressemblent à un mot espagnol ou anglais… mais qui veulent dire autre chose.</p>
        </div>
        <Meli pose="confuse" priority />
      </div>
      <FauxAmis faux={faux} mot={typeof mot === "string" ? mot : ""} />
    </PageShell>
  );
}
