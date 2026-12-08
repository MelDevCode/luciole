/* Vocabulaire → /vocabulaire   (?c=u3 opens a unit, ?c=l:<id> one of your lists,
                               ?c=nombres&n=71 the numbers theme on a number)
   Server Component: the page frame. Everything interactive is in Vocabulaire.js. */
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { parseNumber } from "@/lib/nombres";
import { fredoka } from "./nombres/fonts";
import Vocabulaire from "./Vocabulaire";

export const metadata = { title: "Vocabulaire" };

export default async function VocabulairePage({ searchParams }) {
  const { c, n } = await searchParams;
  return (
    <PageShell wide>
      <div className={fredoka.variable}>
      <div className="page-head">
        <div>
          <h1 className="page-title c-voc">
            <ThemeIcon className="ico-img" src="/img/icons/vocabulaire.png" width={256} height={256} alt="" />
            Vocabulaire
          </h1>
          <p className="page-lede">Les mots par niveau et par thème, en images et en listes, avec le son et des phrases.</p>
        </div>
        <Meli pose="lecture" priority />
      </div>
      <Vocabulaire initial={typeof c === "string" ? c : "u0"} initialNumber={parseNumber(n ?? "") ?? 21} />
      </div>
    </PageShell>
  );
}
