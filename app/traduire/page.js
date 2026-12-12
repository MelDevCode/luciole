/* Traduire → /traduire
   ?t=<id> opens one of my translations (the links in Mon carnet › Mes traductions).
   A Server Component: it reads the recent translations from the database and the
   DeepL credit (free call) BEFORE sending the page, so they show at once.
   The interactive part (Traduire.js) then talks to /api/traduire.        */
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { usage } from "@/lib/traduire/deepl";
import { currentUser, history } from "@/lib/traduire/store";
import Traduire from "./Traduire";

export const metadata = { title: "Traduire" };
export const dynamic = "force-dynamic";   // always fresh: the history changes with every translation

export default async function TraduirePage({ searchParams }) {
  const { t } = await searchParams;                 // ?t=<id>: open that translation (from Mon carnet)
  const user = await currentUser();
  const [items, credit] = await Promise.all([
    history(user.id),
    usage().catch(() => null),           // no credit bar if DeepL can't be reached; the page still works
  ]);

  return (
    <PageShell wide>
      <div className="page-head">
        <div>
          <h1 className="page-title">
            <ThemeIcon className="ico-img" src="/img/icons/app/traduire.png" width={256} height={256} alt="" />
            Traduire
          </h1>
          <p className="page-lede">Un paragraphe entier, traduit avec son contexte, puis aligné phrase par phrase.</p>
        </div>
        <Meli pose="traduction" priority />
      </div>

      <Traduire initialHistory={items.map(h => ({ ...h, last: h.last.toISOString() }))} credit={credit}
                openId={typeof t === "string" ? t : null} />
    </PageShell>
  );
}
