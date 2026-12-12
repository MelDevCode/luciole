/* Outils → /outils
   The tools you open while studying: look a word up, translate, transcribe.  */
import ThemeIcon from "@/components/ThemeIcon";
import HubTile from "@/components/HubTile";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";

export const metadata = { title: "Outils" };

const TOOLS = [
  { href: "/dictionnaire", color: "c-dict", icon: "/img/icons/app/dictionnaire.png",
    title: "Dictionnaire", text: "Anglais ↔ français, l'API, le son et la conjugaison de 7 000 verbes" },
  { href: "/traduire", color: "c-trad", icon: "/img/icons/app/traduire.png",
    title: "Traduire", text: "Un texte entier avec DeepL, puis aligné phrase par phrase" },
  { href: "/transcrire", color: "c-phon wide", icon: "/img/icons/app/transcrire.png",
    title: "Transcrire en API", text: "Écris une phrase : l'API, les liaisons et les lettres muettes" },
];

export default function Outils() {
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-dict">
            <ThemeIcon className="ico-img" src="/img/icons/app/outils.png" width={256} height={256} alt="" />
            Outils
          </h1>
          <p className="page-lede">Chercher un mot, traduire un texte, voir comment une phrase se prononce.</p>
        </div>
        <Meli pose="loupe" />
      </div>

      <nav className="tiles" aria-label="Outils">
        {TOOLS.map(t => <HubTile key={t.title} t={t} />)}
      </nav>
    </PageShell>
  );
}
