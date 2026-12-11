/* Phonétique → /phonetique
   The hub of the sound section: Mon guide on top, then the topics in
   learning order. A topic without `href` shows "bientôt".
   Icons in public/img/icons/phonetique/.                                    */
import Link from "next/link";
import Image from "next/image";
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";

export const metadata = { title: "Phonétique" };

const ICON = n => `/img/icons/phonetique/${n}.png`;

const GUIDE = { href: "/phonetique/guide", color: "c-phon", icon: ICON("guide"),
  title: "Mon guide de phonétique", text: "Toutes les règles essentielles en une page, à imprimer" };

// In learning order. `step` is the small label above the title.
const TOPICS = [
  { step: "1 · L'alphabet", href: "/phonetique/alphabet", color: "c-voc", icon: ICON("alphabet"),
    title: "L'alphabet", text: "Le nom des lettres, épeler son nom, son e-mail" },
  { step: "2 · Les sons", href: "/phonetique/voyelles", color: "c-phon", icon: ICON("voyelles"),
    title: "Les voyelles", text: "16 voyelles et 3 semi-voyelles, bouche et audio" },
  { step: "2 · Les sons", href: "/phonetique/consonnes", color: "c-gram", icon: ICON("consonnes"),
    title: "Les consonnes", text: "[ʁ], [ʒ], [ɲ]… et les autres" },
  { step: "3 · De la lettre au son", href: "/phonetique/lettre-au-son", color: "c-dict", icon: ICON("lettre-au-son"),
    title: "De la lettre au son", text: "Groupes de lettres, accents, lettres muettes, consonnes finales" },
  { step: "4 · Entre les mots", href: "/phonetique/liaison", color: "c-voc", icon: ICON("liaison"),
    title: "Liaison & enchaînement", text: "nous‿avons, il⁀est, l'ami" },
  { step: "5 · Entraînement", href: "/phonetique/paires-minimales", color: "c-gram", icon: ICON("paires-minimales"),
    title: "Paires minimales", text: "tu / tout, peu / peur : entraîne ton oreille" },
  { step: "6 · Le sens", href: "/phonetique/faux-amis", color: "c-dict", icon: ICON("faux-amis"),
    title: "Faux amis", text: "embarrassée ≠ embarazada, librairie ≠ library" },
];

const TRANSCRIRE = { step: "Outil", href: "/phonetique/transcription", color: "c-dict", icon: ICON("transcription"),
  title: "Transcrire en API", text: "Écris une phrase : l'API, les liaisons et les lettres muettes" };

function Tile({ t, featured = false }) {
  const cls = `tile ${t.color} ${featured ? "featured" : ""}`;
  const inner = <TopicContent t={t} />;
  return t.href
    ? <Link className={cls} href={t.href}>{inner}</Link>
    : <div className={cls} aria-disabled="true">{inner}</div>;
}

/* Colours the liaison ‿ and enchaînement ⁀ marks in a tile's subtext */
function withLinks(text) {
  return text.split(/([‿⁀])/).map((part, i) =>
    part === "‿" ? <span key={i} className="lz">‿</span>
    : part === "⁀" ? <span key={i} className="enc">⁀</span>
    : part);
}

function TopicContent({ t }) {
  return (
    <>
      {t.thumb ? <Image className="thumb" src={t.thumb} width={240} height={165} alt="" />
        : t.icon ? <ThemeIcon className="ico-img" src={t.icon} width={256} height={256} alt="" />
        : t.pose ? <Meli pose={t.pose} className="tile-meli" />
        : <span className="ico" aria-hidden="true">{t.emoji}</span>}
      <span>
        {t.step && <em className="tile-step">{t.step}</em>}
        <b>{t.title}{!t.href && <span className="soon">bientôt</span>}</b>
        <small>{withLinks(t.text)}</small>
      </span>
    </>
  );
}

export default function Phonetique() {
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-phon">
            <ThemeIcon className="ico-img" src="/img/icons/phonetique.png" width={256} height={256} alt="" />
            Phonétique
          </h1>
          <p className="page-lede">Tout part des sons. Choisis un thème.</p>
        </div>
        <Meli pose="ecoute" />
      </div>

      <nav className="tiles" aria-label="Thèmes de phonétique">
        {/* 8 tiles, all the same size: the guide and Transcrire first, then the lessons */}
        <Tile t={GUIDE} />
        <Tile t={TRANSCRIRE} />
        {TOPICS.map(t => <Tile key={t.title} t={t} />)}
      </nav>
    </PageShell>
  );
}
