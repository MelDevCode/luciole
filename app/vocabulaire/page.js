/* Les mots → /vocabulaire   (?c=u3 opens a unit, ?c=nombres&n=71 the numbers on a number)
   Mes listes → /vocabulaire?c=listes or ?c=l:<id>  (same page, shown as part of Mon carnet)
   Server Component: the page frame. Everything interactive is in Vocabulaire.js. */
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { parseNumber } from "@/lib/nombres";
import { fredoka } from "./nombres/fonts";
import { vocabGroup } from "@/lib/vocab/views";
import Vocabulaire from "./Vocabulaire";

export async function generateMetadata({ searchParams }) {
  const { c } = await searchParams;
  return { title: vocabGroup(typeof c === "string" ? c : "") === "listes" ? "Mes listes" : "Les mots" };
}

export default async function VocabulairePage({ searchParams }) {
  const { c, n } = await searchParams;
  const lists = vocabGroup(typeof c === "string" ? c : "") === "listes";
  return (
    <PageShell wide>
      <div className={fredoka.variable}>
      <div className="page-head">
        <div>
          <h1 className="page-title c-voc">
            <ThemeIcon className="ico-img" src={lists ? "/img/icons/app/mon-carnet.png" : "/img/icons/vocabulaire.png"} width={256} height={256} alt="" />
            {lists ? "Mes listes" : "Les mots"}
          </h1>
          <p className="page-lede">{lists
            ? "Les mots et les phrases que j'ai gardés, du cours, du Dictionnaire, de Traduire ou de Transcrire."
            : "Le vocabulaire par niveau et par thème, en images et en listes, avec le son et des phrases."}</p>
        </div>
        <Meli pose={lists ? "liste" : "lecture"} priority />
      </div>
      <Vocabulaire initial={typeof c === "string" ? c : "u0"} initialNumber={parseNumber(n ?? "") ?? 21} />
      </div>
    </PageShell>
  );
}
