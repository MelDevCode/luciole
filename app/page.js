/* Accueil (home page) → http://localhost:3000/
   Three parts, kept simple:
     1. Méli saying the wish of the moment, « Bon week-end, Melissa ! », and the date (Greeting.js)
     2. Raccourcis: the four pages I use most
     3. The three doors: Apprendre · Outils · Mon carnet
   A Server Component; Greeting.js is the small Client Component that reads YOUR clock. */
import Link from "next/link";
import ThemeIcon from "@/components/ThemeIcon";
import HubTile from "@/components/HubTile";
import PageShell from "@/components/PageShell";
import Greeting from "@/components/Greeting";

const SHORTCUTS = [
  { href: "/vocabulaire?c=listes",  label: "Mes listes",  icon: "/img/icons/app/mon-carnet.png" },
  { href: "/transcrire",            label: "Transcrire",  icon: "/img/icons/app/transcrire.png" },
  { href: "/phonetique/alphabet",   label: "L'alphabet",  icon: "/img/icons/phonetique/alphabet.png" },
  { href: "/vocabulaire?c=nombres", label: "Les nombres", icon: "/img/icons/app/nombres.png" },
];

const DOORS = [
  { href: "/apprendre", color: "c-phon", icon: "/img/icons/app/apprendre.png",
    title: "Apprendre", text: "Les sons, les mots, bientôt la grammaire et des histoires" },
  { href: "/outils", color: "c-dict", icon: "/img/icons/app/outils.png",
    title: "Outils", text: "Dictionnaire, Traduire, Transcrire en API" },
  { href: "/carnet", color: "c-voc wide", icon: "/img/icons/phonetique/guide.png",
    title: "Mon carnet", text: "Mes listes, mes traductions et ce que je dois revoir" },
];

export default function Home() {
  return (
    <PageShell>
      <Greeting name="Melissa" />

      <nav className="shortcuts" aria-label="Raccourcis">
        {SHORTCUTS.map(s => (
          <Link key={s.href} className="shortcut" href={s.href}>
            <ThemeIcon className="shortcut-ico" src={s.icon} width={96} height={96} alt="" />
            <span>{s.label}</span>
          </Link>
        ))}
      </nav>

      <nav className="tiles" aria-label="Sections">
        {DOORS.map(t => <HubTile key={t.title} t={t} />)}
      </nav>
    </PageShell>
  );
}
