/* Shown for any address that doesn't exist (yet).
   While we move Petit Dico into Luciole, the sections not ported yet land here. */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";

export const metadata = { title: "Bientôt" };

export default function NotFound() {
  return (
    <PageShell>
      <div className="construction">
        <Meli pose="sommeil" />
        <h1 className="page-title">Pas encore ici…</h1>
        <p className="page-lede">Cette page arrive bientôt dans Luciole. Méli fait la sieste en attendant.</p>
        <p><Link className="refresh" href="/">✨ Retour à l&apos;accueil</Link></p>
      </div>
    </PageShell>
  );
}
