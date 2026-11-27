/* De la lettre au son → /phonetique/lettre-au-son
   Hub of the four spelling → sound topics. Everything comes from
   lib/phonetics/lettreAuSon.js: add a topic there and it appears here. */
import Link from "next/link";
import Image from "next/image";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { TOPICS } from "@/lib/phonetics/lettreAuSon";
import styles from "./rules.module.css";

export const metadata = { title: "De la lettre au son" };

export default function LettreAuSon() {
  return (
    <PageShell>
      <p className="crumbs"><Link href="/phonetique">Phonétique</Link> › De la lettre au son</p>

      <div className={styles.head}>
        <div>
          <h1 className="page-title c-phon">De la lettre au son</h1>
          <p className={styles.lede}>I see these letters… how do I say them? Four families of rules.</p>
        </div>
        <Meli pose="loupe" priority />
      </div>

      <nav className={styles.tiles} aria-label="Thèmes">
        {TOPICS.map(t => (
          <Link key={t.slug} href={`/phonetique/lettre-au-son/${t.slug}`} className={styles.tile}>
            <Image className="ico-img" src={t.icon} width={256} height={256} alt="" />
            <span>
              <b>{t.title}</b>
              <small>{t.lede}</small>
              <span className={styles.count}>{t.rules.length} règles</span>
            </span>
          </Link>
        ))}
      </nav>

      <p><Link className={styles.toGuide} href="/phonetique/guide">Toutes les règles en une page : Mon guide</Link></p>
    </PageShell>
  );
}
