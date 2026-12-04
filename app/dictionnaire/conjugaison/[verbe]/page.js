/* Conjugaison → /dictionnaire/conjugaison/aimer   (?temps=futur opens a tab)
   A Server Component with a DYNAMIC segment: [verbe] can be any of the 7,000
   verbs, so the page is rendered on request instead of built in advance.
   It reads the engine directly (no API needed: we are already on the server).
   Only the tabs and the tables (ConjugationTabs.js) run in the browser.      */
import Link from "next/link";
import { notFound } from "next/navigation";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { conjugation } from "@/lib/dictionnaire/engine";
import { GROUP, AUX } from "@/lib/dictionnaire/tenses";
import ListenButton from "./ListenButton";
import ConjugationTabs from "./ConjugationTabs";
import styles from "./conjugaison.module.css";

const verbFrom = async params => {
  const { verbe } = await params;
  try { return decodeURIComponent(verbe); } catch { return verbe; }
};

export async function generateMetadata({ params }) {
  return { title: `Conjugaison · ${await verbFrom(params)}` };
}

export default async function ConjugaisonPage({ params, searchParams }) {
  const verb = await verbFrom(params);
  const { temps } = await searchParams;
  const c = conjugation(verb);
  if (!c) notFound();

  return (
    <PageShell>
      <p className="crumbs">
        <Link href={`/dictionnaire?q=${encodeURIComponent(verb)}`}>← {verb} dans le dictionnaire</Link>
      </p>

      <div className="page-head">
        <div>
          <h1 className={`page-title ${styles.verb}`}>{c.verb}</h1>
          {c.ipa && <p className={styles.ipa}>/{c.ipa}/</p>}
          <div className={`tags ${styles.tags}`}>
            <span className="tag info">{GROUP[c.group]}</span>
            <span className="tag info">{AUX[c.aux]}</span>
          </div>
          {c.meaning && <p className={styles.meaning}>{c.meaning}</p>}
          <ListenButton word={c.verb} audio={c.audio} />
        </div>
        <Meli pose="lecture" priority />
      </div>

      <ConjugationTabs c={c} initial={temps} />
    </PageShell>
  );
}
