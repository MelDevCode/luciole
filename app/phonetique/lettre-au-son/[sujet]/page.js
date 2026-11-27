/* One topic of "De la lettre au son" → /phonetique/lettre-au-son/<sujet>
   The folder name [sujet] in brackets makes this a DYNAMIC route:
   one file serves /groupes, /accents, /lettres-muettes and /consonnes-finales.
   - generateStaticParams() lists the pages to build in advance
   - dynamicParams = false → any other address shows the "not found" page
   - params is a Promise in Next.js 16, so we `await` it                    */
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import WordChip from "@/components/WordChip";
import { TOPICS, topicBySlug } from "@/lib/phonetics/lettreAuSon";
import { RULES_AUDIO } from "@/lib/phonetics/audio";
import styles from "../rules.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return TOPICS.map(t => ({ sujet: t.slug }));
}

export async function generateMetadata({ params }) {
  const { sujet } = await params;
  return { title: topicBySlug(sujet)?.title ?? "De la lettre au son" };
}

export default async function Sujet({ params }) {
  const { sujet } = await params;
  const topic = topicBySlug(sujet);
  if (!topic) notFound();

  const i = TOPICS.indexOf(topic);
  const prev = TOPICS[i - 1], next = TOPICS[i + 1];

  return (
    <PageShell>
      <p className="crumbs">
        <Link href="/phonetique">Phonétique</Link> › <Link href="/phonetique/lettre-au-son">De la lettre au son</Link> › {topic.title}
      </p>

      <div className={styles.head}>
        <div>
          <h1 className="page-title c-phon">{topic.title}</h1>
          <p className={styles.lede}>{topic.lede} <span aria-hidden="true">· clique sur un mot pour l&apos;entendre</span></p>
        </div>
        <Meli pose={topic.pose} priority />
      </div>

      <div className={styles.rules}>
        {topic.rules.map(r => (
          <article key={r.id} id={r.id} className={styles.rule}>
            <h2 className={styles.ruleTitle}>{r.title}</h2>
            <p className={styles.explain}>{r.explain}</p>
            <div className={styles.examples}>
              {r.examples.map(ex => <WordChip key={ex.w} ex={ex} audio={RULES_AUDIO} />)}
            </div>
            {r.except && (
              <div className={styles.except}>
                <p><b>Attention :</b> {r.except.text}</p>
                <div className={styles.examples}>
                  {r.except.examples.map(ex => <WordChip key={ex.w} ex={ex} audio={RULES_AUDIO} />)}
                </div>
              </div>
            )}
            <p className={styles.guideLine}><b>Dans mon guide :</b> {r.guide}</p>
          </article>
        ))}
      </div>

      <nav className={styles.pager} aria-label="Autres thèmes">
        {prev ? <Link href={`/phonetique/lettre-au-son/${prev.slug}`}>← {prev.title}</Link> : <span />}
        {next ? <Link href={`/phonetique/lettre-au-son/${next.slug}`}>{next.title} →</Link>
              : <Link href="/phonetique/guide">Mon guide →</Link>}
      </nav>
    </PageShell>
  );
}
