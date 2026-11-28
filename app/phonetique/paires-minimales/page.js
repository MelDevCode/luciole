/* Paires minimales → /phonetique/paires-minimales  (ear training; the quiz is in Quiz.js) */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import Meli from "@/components/Meli";
import Quiz from "./Quiz";
import styles from "./paires.module.css";

export const metadata = { title: "Paires minimales" };

export default function PairesMinimales() {
  return (
    <PageShell>
      <p className="crumbs"><Link href="/phonetique">Phonétique</Link> › Paires minimales</p>
      <div className="page-head">
        <div>
          <h1 className="page-title c-phon">Paires minimales</h1>
          <p className={styles.lede}>Deux mots, un seul son de différence. Entraîne ton oreille.</p>
        </div>
        <Meli pose="casque" priority />
      </div>
      <Quiz />
    </PageShell>
  );
}
