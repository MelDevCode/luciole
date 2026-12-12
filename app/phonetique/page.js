/* Les sons → /phonetique   (Apprendre › Les sons)
   The hub of the sound section: Mon guide on top, then the topics in
   learning order. A topic without `href` shows "bientôt".
   Icons in public/img/icons/phonetique/.                                    */
import ThemeIcon from "@/components/ThemeIcon";
import HubTile from "@/components/HubTile";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";

export const metadata = { title: "Les sons" };

const ICON = n => `/img/icons/phonetique/${n}.png`;

const GUIDE = { href: "/phonetique/guide", color: "c-phon", icon: ICON("guide"),
  title: "Mon guide de phonétique", text: "Toutes les règles essentielles en une page, à imprimer" };

// In learning order.
const TOPICS = [
  { href: "/phonetique/alphabet", color: "c-voc", icon: ICON("alphabet"),
    title: "L'alphabet", text: "Le nom des lettres, épeler son nom, son e-mail" },
  { href: "/phonetique/voyelles", color: "c-phon", icon: ICON("voyelles"),
    title: "Les voyelles", text: "16 voyelles et 3 semi-voyelles, bouche et audio" },
  { href: "/phonetique/consonnes", color: "c-gram", icon: ICON("consonnes"),
    title: "Les consonnes", text: "[ʁ], [ʒ], [ɲ]… et les autres" },
  { href: "/phonetique/lettre-au-son", color: "c-dict", icon: ICON("lettre-au-son"),
    title: "De la lettre au son", text: "Groupes de lettres, accents, lettres muettes, consonnes finales" },
  { href: "/phonetique/liaison", color: "c-voc", icon: ICON("liaison"),
    title: "Liaison & enchaînement", text: "nous‿avons, il⁀est, l'ami" },
  { href: "/phonetique/ecrit-oral", color: "c-dict", icon: "/img/icons/app/voix.png",   // placeholder icon until the next Gemini sheet
    title: "Ce qu'on écrit, ce qu'on dit", text: "je ne sais pas → chais pas : le français de tous les jours" },
  { href: "/phonetique/paires-minimales", color: "c-gram", icon: ICON("paires-minimales"),
    title: "Paires minimales", text: "tu / tout, peu / peur : entraîne ton oreille" },
];

export default function Phonetique() {
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-phon">
            <ThemeIcon className="ico-img" src="/img/icons/phonetique.png" width={256} height={256} alt="" />
            Les sons
          </h1>
          <p className="page-lede">La phonétique : tout part des sons. Choisis un thème.</p>
        </div>
        <Meli pose="ecoute" />
      </div>

      <nav className="tiles" aria-label="Les sons">
        {/* the guide first, then the lessons in learning order (Transcrire is in Outils, Faux amis in Les mots) */}
        <HubTile t={GUIDE} />
        {TOPICS.map(t => <HubTile key={t.title} t={t} />)}
      </nav>
    </PageShell>
  );
}
