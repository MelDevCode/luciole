/* Mon guide de phonétique → /phonetique/guide
   The playbook: every rule's one-line summary on ONE page, printable.
   Nothing is written here: it collects `guide` from each rule in
   lib/phonetics/*.js, so a new rule appears here automatically.
   Each line links to its full explanation (with audio).                    */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import WordChip from "@/components/WordChip";
import Ipa from "@/components/Ipa";
import { TOPICS } from "@/lib/phonetics/lettreAuSon";
import { RULES_AUDIO } from "@/lib/phonetics/audio";
import PrintButton from "./PrintButton";
import styles from "./guide.module.css";

export const metadata = { title: "Mon guide de phonétique" };

// Sections of the guide. Later: L'alphabet, Liaison & enchaînement…
const SECTIONS = [
  { title: "De la lettre au son", base: "/phonetique/lettre-au-son", topics: TOPICS },
];

export default function Guide() {
  return (
    <PageShell>
      <p className="crumbs"><Link href="/phonetique">Phonétique</Link> › Mon guide</p>

      <div className={styles.head}>
        <div>
          <h1 className="page-title c-phon">Mon guide de phonétique</h1>
          <p className={styles.lede}>Les règles essentielles, en une page. Clique sur une règle pour l&apos;explication complète.</p>
          <PrintButton />
        </div>
        <Meli pose="guide" priority />
      </div>

      {SECTIONS.map(section => (
        <section key={section.title} className={styles.section}>
          <h2 className={styles.sectionTitle}>{section.title}</h2>
          {section.topics.map(topic => (
            <div key={topic.slug} className={styles.topic}>
              <h3 className={styles.topicTitle}>
                <Link href={`${section.base}/${topic.slug}`}>{topic.title}</Link>
              </h3>
              <ul className={styles.list}>
                {topic.rules.map(r => (
                  <li key={r.id} className={styles.item}>
                    <Link href={`${section.base}/${topic.slug}#${r.id}`} className={styles.rule}>{r.guide}</Link>
                    <span className={styles.ex}>
                      {r.examples.slice(0, 2).map(ex => <WordChip key={ex.w} ex={ex} audio={RULES_AUDIO} compact />)}
                    </span>
                    {/* printed instead of the buttons: plain "word /ipa/" */}
                    <span className={styles.printEx}>
                      {r.examples.slice(0, 2).map(ex => (
                        <span key={ex.w}>{ex.w.replace(/\*/g, "")} <Ipa text={ex.ipa} /></span>
                      ))}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>
      ))}

      <p className={styles.more}>Bientôt dans le guide : L&apos;alphabet · Les consonnes · Liaison &amp; enchaînement.</p>
    </PageShell>
  );
}
