/* Dictionnaire → /dictionnaire
   A Server Component: it can read server data directly. Here it asks the
   engine how many words the dictionary has, for the footer, and when the URL
   has ?q=pomme it runs that first search here, on the server.
   The interactive part (Dictionnaire.js) talks to /api/dictionnaire instead. */
import ThemeIcon from "@/components/ThemeIcon";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import { entryCount, search } from "@/lib/dictionnaire/engine";
import Dictionnaire from "./Dictionnaire";
import styles from "./dictionnaire.module.css";

export const metadata = { title: "Dictionnaire" };

export default async function DictionnairePage({ searchParams }) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.slice(0, 60).trim() : "";
  const initial = query ? { ...search(query), query } : null;

  return (
    <PageShell className={styles.shell}>
      <div className="page-head">
        <div>
          <h1 className="page-title c-dict">
            <ThemeIcon className="ico-img" src="/img/icons/app/dictionnaire.png" width={256} height={256} alt="" />
            Dictionnaire
          </h1>
          <p className="page-lede">Anglais ou français → le mot en français, son API, sa conjugaison.</p>
        </div>
        <Meli pose="reflexion" priority />
      </div>

      <Dictionnaire key={query} initial={initial} />

      <footer className="foot">
        ✨ {entryCount().toLocaleString("fr-FR")} mots · Données :{" "}
        <a href="https://en.wiktionary.org/" target="_blank" rel="noopener noreferrer">Wiktionary</a>{" "}
        (CC BY-SA) via <a href="https://kaikki.org/" target="_blank" rel="noopener noreferrer">kaikki.org</a> ·
        Audio : <a href="https://commons.wikimedia.org/" target="_blank" rel="noopener noreferrer">Wikimedia Commons</a>
      </footer>
    </PageShell>
  );
}
