/* Mon carnet › Mes traductions → /carnet/traductions
   Everything I've translated (from the database, newest first).
   A Server Component reads it; Traductions.js shows it and can delete.     */
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { currentUser, history } from "@/lib/traduire/store";
import Traductions from "./Traductions";

export const metadata = { title: "Mes traductions" };
export const dynamic = "force-dynamic";   // always fresh: it changes with every translation

export default async function MesTraductions() {
  const user = await currentUser();
  const items = await history(user.id, 300);
  return (
    <PageShell>
      <div className="page-head">
        <div>
          <h1 className="page-title c-trad">
            <ThemeIcon className="ico-img" src="/img/icons/app/traduire.png" width={256} height={256} alt="" />
            Mes traductions
          </h1>
          <p className="page-lede">Tout ce que j&apos;ai traduit. Un clic le rouvre dans Traduire, sans rien payer.</p>
        </div>
        <Meli pose="traduction" />
      </div>
      <Traductions initial={items.map(h => ({ ...h, last: h.last.toISOString() }))} />
    </PageShell>
  );
}
