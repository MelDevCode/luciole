/* Vocabulaire → /vocabulaire   (?c=u3 opens a unit, ?c=l:<id> one of your lists)
   Server Component: the page frame. Everything interactive is in Vocabulaire.js. */
import Image from "next/image";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import Vocabulaire from "./Vocabulaire";

export const metadata = { title: "Vocabulaire" };

export default async function VocabulairePage({ searchParams }) {
  const { c } = await searchParams;
  return (
    <PageShell wide>
      <div className="page-head">
        <div>
          <h1 className="page-title c-voc">
            <Image className="ico-img" src="/img/icons/vocabulaire.png" width={256} height={256} alt="" />
            Vocabulaire
          </h1>
          <p className="page-lede">Les mots d&apos;Odyssée A1 en images et en listes, avec l&apos;API, le son et des phrases.</p>
        </div>
        <Meli pose="lecture" priority />
      </div>
      <Vocabulaire initial={typeof c === "string" ? c : "u0"} />
    </PageShell>
  );
}
