/* L'alphabet → /phonetique/alphabet
   Page frame (Server Component). The header, spelling box and grid live in
   Alphabet.js, because the spelling box sits inside the header, next to Méli. */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Alphabet from "./Alphabet";

export const metadata = { title: "L'alphabet" };

export default function AlphabetPage() {
  return (
    <PageShell>
      <p className="crumbs"><Link href="/phonetique">Phonétique</Link> › L&apos;alphabet</p>
      <Alphabet />
    </PageShell>
  );
}
