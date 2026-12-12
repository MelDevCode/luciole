/* Mon carnet › À revoir → /carnet/a-revoir
   The words I marked « À revoir » (in a unit, a theme or one of my lists)
   and my mistakes in Paires minimales. Everything is in ARevoir.js (browser):
   the marks come from /api/listes, the Paires mistakes from this browser.   */
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import ARevoir from "./ARevoir";

export const metadata = { title: "À revoir" };

export default function ARevoirPage() {
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-gram">
            <ThemeIcon className="ico-img" src="/img/icons/app/a-revoir.png" width={256} height={256} alt="" />
            À revoir
          </h1>
          <p className="page-lede">Les mots que j&apos;ai marqués « À revoir » et les sons où je me trompe encore.</p>
        </div>
        <Meli pose="reflexion" />
      </div>
      <ARevoir />
    </PageShell>
  );
}
