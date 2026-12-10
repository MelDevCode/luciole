/* Liaison, enchaînement & élision → /phonetique/liaison
   1. the three lights (obligatoire / interdite / facultative)
   2. how the sound changes · enchaînement · élision
   3. Le laboratoire (Labo.js): switch links on and off and hear the difference */
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import WordChip from "@/components/WordChip";
import Ipa from "@/components/Ipa";
import { LIGHTS, CHANGES, ENCHAINEMENT, ELISION, RYTHME } from "@/lib/phonetics/liaison";
import Labo from "./Labo";
import styles from "./liaison.module.css";

export const metadata = { title: "Liaison & enchaînement" };

export default function Liaison() {
  return (
    <PageShell wide>

      <div className="page-head">
        <div>
          <h1 className="page-title c-phon">Liaison &amp; enchaînement</h1>
          <p className={styles.lede}>Quand les mots se donnent la main. Clique sur un exemple pour l&apos;entendre.</p>
        </div>
        <Meli pose="liaison" priority />
      </div>

      <div className={styles.lights}>
        {LIGHTS.map(l => (
          <section key={l.id} className={styles.light} style={{ "--lt": l.color }} aria-labelledby={`h-${l.id}`}>
            <h2 id={`h-${l.id}`} className={styles.lightTitle}>
              <span className={styles.bulb} aria-hidden="true" />{l.label}<small>{l.hint}</small>
            </h2>
            <ul className={styles.rules}>
              {l.rules.map(r => (
                <li key={r.text}>
                  <span className={styles.ruleText}>{r.text}</span>
                  <span className={styles.ex}>{r.ex.map(ex => <WordChip key={ex.w} ex={ex} compact />)}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>

      <div className={styles.extras}>
        <section className={styles.extra} aria-labelledby="h-change">
          <h2 id="h-change" className={styles.h3}>Le son change</h2>
          <ul className={styles.changes}>
            {CHANGES.map(c => (
              <li key={c.from}>
                <span className={styles.arrow}><b>{c.from}</b> → <Ipa text={c.to} slashes={false} className={styles.to} /></span>
                <WordChip ex={c.ex} compact />
                {c.note && <small>{c.note}</small>}
              </li>
            ))}
          </ul>
        </section>
        <section className={styles.extra} aria-labelledby="h-enc">
          <h2 id="h-enc" className={styles.h3}>Enchaînement <span className={styles.enc}>⁀</span></h2>
          <p className={styles.small}>{ENCHAINEMENT.text}</p>
          <span className={styles.ex}>{ENCHAINEMENT.ex.map(ex => <WordChip key={ex.w} ex={ex} compact />)}</span>
          <h2 className={styles.h3} style={{ marginTop: 12 }}>Élision <span className={styles.apo}>&apos;</span></h2>
          <p className={styles.small}>{ELISION.text}</p>
          <span className={styles.ex}>{ELISION.ex.map(ex => <WordChip key={ex.w} ex={ex} compact />)}</span>
        </section>
        <section className={`${styles.extra} ${styles.wide}`} aria-labelledby="h-rythme">
          <h2 id="h-rythme" className={styles.h3}>Le rythme : l&apos;accent sur la fin</h2>
          <p className={styles.small}>{RYTHME.text}</p>
          <span className={styles.ex}>{RYTHME.ex.map(ex => <WordChip key={ex.w} ex={ex} compact />)}</span>
        </section>
      </div>

      <Labo />
    </PageShell>
  );
}
