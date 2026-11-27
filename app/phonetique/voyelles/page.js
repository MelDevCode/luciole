/* Les voyelles → /phonetique/voyelles
   Server Component: it lays out the sections from the data in lib/vowels.js.
   The interactive pieces (VowelCard, PairButton) are Client Components that
   live next to this page. Files other than page.js in a route folder don't
   become pages, so keeping a page's own components here is tidy and safe. */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { ORAL_ROWS, ORAL_EXTRA, NASALS, SEMIS, PAIRS } from "@/lib/vowels";
import VowelCard, { OpeningDots } from "./VowelCard";
import PairButton from "./PairButton";
import styles from "./voyelles.module.css";

export const metadata = { title: "Les voyelles" };

export default function Voyelles() {
  return (
    <PageShell wide>
      <p className="crumbs"><Link href="/phonetique">Phonétique</Link> › Les voyelles</p>

      <header className={styles.vHead}>
        <h1 className="greet">Les voyelles françaises
          <span className="date">Regarde la bouche, écoute, répète. Clique sur un mot pour l&apos;entendre.</span>
        </h1>
        <div className={styles.vLegend} aria-label="Légende">
          <span><b className={styles.badgeIco}>👄</b> lèvres</span>
          <span><b className={styles.badgeIco}>👅</b> langue</span>
          <span><OpeningDots n={2} /> ouverture</span>
          <span><b className={styles.hl}>mauve</b> = les lettres qui font le son</span>
        </div>
      </header>

      {/* 1. Oral vowels: the grid */}
      <section className={styles.vSection} aria-labelledby="h-oral">
        <h2 className={styles.vTitle} id="h-oral">Voyelles orales</h2>
        <p className={styles.vTip}>💡 Astuce : les voyelles de la colonne du milieu se font <b>comme celles de gauche</b> (même langue), mais avec les <b>lèvres arrondies</b>. Dis [i]… et arrondis : [y] !</p>
        <div className={styles.vGrid}>
          <div className={`${styles.gh} ${styles.corner}`} />
          <div className={styles.gh}>Langue avant<br /><small>lèvres étirées</small></div>
          <div className={`${styles.gh} ${styles.mid}`}>Langue avant<br /><small>lèvres arrondies</small></div>
          <div className={styles.gh}>Langue arrière<br /><small>lèvres arrondies</small></div>
          {ORAL_ROWS.map(row => [
            <div key={row.label} className={styles.rh}>{row.label}</div>,
            ...row.cards.map((c, i) => (
              <div key={c.sym} className={`${styles.cell} ${i === 1 ? styles.mid : ""}`}><VowelCard d={c} /></div>
            )),
          ])}
        </div>
        <div className={styles.vPair}>
          {ORAL_EXTRA.map(c => <VowelCard key={c.sym} d={c} />)}
        </div>
      </section>

      {/* 2. Nasal vowels */}
      <section className={styles.vSection} aria-labelledby="h-nasal">
        <h2 className={styles.vTitle} id="h-nasal">Voyelles nasales <small>· l&apos;air passe par le nez ET la bouche</small></h2>
        <p className={styles.vTip}>👃 On ne prononce pas le <i>n</i> ni le <i>m</i> : <i>bon</i> = [bɔ̃], pas « bonne ». Test : pince ton nez, le son doit changer.</p>
        <div className={styles.vRow}>{NASALS.map(c => <VowelCard key={c.sym} d={c} />)}</div>
      </section>

      {/* 3. Semivowels */}
      <section className={styles.vSection} aria-labelledby="h-semi">
        <h2 className={styles.vTitle} id="h-semi">Semi-voyelles <small>· un glissement rapide, jamais une syllabe</small></h2>
        <div className={styles.vRow}>{SEMIS.map(c => <VowelCard key={c.sym} d={c} />)}</div>
      </section>

      {/* 4. Minimal pairs */}
      <section className={styles.vSection} aria-labelledby="h-pairs">
        <h2 className={styles.vTitle} id="h-pairs">Ne confonds pas !</h2>
        <div className={styles.pairs}>
          {PAIRS.map(([[w1, ipa1], [w2, ipa2]]) => (
            <div key={w1 + w2} className={styles.pair}>
              <PairButton word={w1} ipa={ipa1} />
              <span className={styles.vs}>≠</span>
              <PairButton word={w2} ipa={ipa2} />
            </div>
          ))}
        </div>
      </section>

      <footer className="foot">
        Prononciation standard. Les formes de bouche sont un guide : écoute et répète chaque jour. ·
        Audio : <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a> via Wiktionary
      </footer>
    </PageShell>
  );
}
