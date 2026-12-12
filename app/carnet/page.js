/* Mon carnet → /carnet
   What is MINE: my lists, my translations, what I need to review.          */
import ThemeIcon from "@/components/ThemeIcon";
import HubTile from "@/components/HubTile";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";

export const metadata = { title: "Mon carnet" };

const PAGES = [
  { href: "/vocabulaire?c=listes", color: "c-voc", icon: "/img/icons/app/mon-carnet.png",
    title: "Mes listes", text: "Les mots et les phrases que j'ai gardés, avec leur API" },
  { href: "/carnet/traductions", color: "c-trad", icon: "/img/icons/app/traduire.png",
    title: "Mes traductions", text: "Tout ce que j'ai traduit, à relire et à rouvrir" },
  { href: "/carnet/a-revoir", color: "c-gram wide", icon: "/img/icons/app/a-revoir.png",
    title: "À revoir", text: "Les mots marqués « À revoir » et mes erreurs aux paires minimales" },
];

export default function Carnet() {
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-voc">
            <ThemeIcon className="ico-img" src="/img/icons/phonetique/guide.png" width={256} height={256} alt="" />
            Mon carnet
          </h1>
          <p className="page-lede">Ce qui est à moi : mes listes, mes traductions, ce que je dois revoir.</p>
        </div>
        <Meli pose="liste" />
      </div>

      <nav className="tiles" aria-label="Mon carnet">
        {PAGES.map(t => <HubTile key={t.title} t={t} />)}
      </nav>
    </PageShell>
  );
}
