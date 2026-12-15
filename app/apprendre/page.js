/* Apprendre → /apprendre
   The learning path: the rooms you work through, in order.
   Lire is coming: its tile shows « bientôt » (no link).                      */
import ThemeIcon from "@/components/ThemeIcon";
import HubTile from "@/components/HubTile";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";

export const metadata = { title: "Apprendre" };

const ROOMS = [
  { href: "/phonetique", color: "c-phon", icon: "/img/icons/phonetique.png",
    title: "Les sons", text: "L'alphabet, les voyelles, les consonnes, la liaison, les paires minimales" },
  { href: "/vocabulaire", color: "c-voc", icon: "/img/icons/vocabulaire.png",
    title: "Les mots", text: "Les unités d'Odyssée, les thèmes, les nombres et les faux amis" },
  { href: "/grammaire", color: "c-gram", icon: "/img/icons/grammaire.png",
    title: "Grammaire", text: "Les verbes, les articles, les questions" },
  // a book for now (the vocabulary's « un livre »): Lire gets its own icon in a next Gemini sheet
  { color: "c-dict", icon: "/img/vocab/a1/livre.png",
    title: "Lire", text: "De courtes histoires, phrase par phrase, avec l'API et le son" },
];

export default function Apprendre() {
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-phon">
            <ThemeIcon className="ico-img" src="/img/icons/app/apprendre.png" width={256} height={256} alt="" />
            Apprendre
          </h1>
          <p className="page-lede">Le chemin : les sons, puis les mots, la grammaire et enfin des histoires.</p>
        </div>
        <Meli pose="reflexion" />
      </div>

      <nav className="tiles" aria-label="Apprendre">
        {ROOMS.map(t => <HubTile key={t.title} t={t} />)}
      </nav>
    </PageShell>
  );
}
