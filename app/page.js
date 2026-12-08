/* Accueil (home page) → http://localhost:3000/
   A Server Component: the static parts (title, tiles) are ready-made HTML.
   The parts that need the browser (today's date, the random quote) are
   small Client Components placed inside it.                                 */
import Link from "next/link";
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import TodayLine from "@/components/TodayLine";
import QuoteBubble from "@/components/QuoteBubble";

const TILES = [
  { href: "/phonetique",   color: "c-phon", icon: "phonetique",   title: "Phonétique",   text: "Voyelles, sons et liaisons" },
  { href: "/vocabulaire",  color: "c-voc",  icon: "vocabulaire",  title: "Vocabulaire",  text: "Les mots de mes cours" },
  { href: "/grammaire",    color: "c-gram", icon: "grammaire",    title: "Grammaire",    text: "Verbes, articles, questions", soon: true },
  { href: "/dictionnaire", color: "c-dict", icon: "dictionnaire", title: "Dictionnaire", text: "Anglais ↔ français, avec l'API" },
  { href: "/traduire",     color: "c-trad wide", icon: "app/traduire", title: "Traduire", text: "Un texte entier avec DeepL, puis aligné phrase par phrase" },
];

export default function Home() {
  return (
    <PageShell>
      <h1 className="greet">
        Bonjour Melissa !
        <TodayLine />
      </h1>

      {/* Méli the jellyfish says the quote of the day */}
      <div className="scene">
        <Meli pose="repos" priority />
        <QuoteBubble />
      </div>

      <nav className="tiles" aria-label="Sections">
        {TILES.map(t => (
          <Link key={t.href} className={`tile ${t.color}`} href={t.href}>
            <ThemeIcon className="ico-img" src={`/img/icons/${t.icon}.png`} width={256} height={256} alt="" />
            <span>
              <b>{t.title}{t.soon && <span className="soon">bientôt</span>}</b>
              <small>{t.text}</small>
            </span>
          </Link>
        ))}
      </nav>
    </PageShell>
  );
}
