/* Les consonnes → /phonetique/consonnes  (page frame; the content is in Consonnes.js) */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Consonnes from "./Consonnes";

export const metadata = { title: "Les consonnes" };

export default function ConsonnesPage() {
  return (
    <PageShell wide>
      <p className="crumbs"><Link href="/phonetique">Phonétique</Link> › Les consonnes</p>
      <Consonnes />
    </PageShell>
  );
}
