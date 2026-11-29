"use client";
/* The four tenses as tabs: Présent · Passé composé · Imparfait · Futur.
   The passé composé comes from lib/dictionnaire/tenses.js: avoir/être + participle,
   with (e)/(e)s agreement when the auxiliary is être.
   The Futur tab also offers the futur proche (je vais + infinitive).
   ← → move between tabs (keyboard), the tab is kept in the URL (?temps=…),
   and printing shows all four tenses.                                       */
import { useRef, useState } from "react";
import { TENSES, allTenses, futurProche } from "@/lib/dictionnaire/tenses";
import Conjugation from "../../Conjugation";
import styles from "./conjugaison.module.css";

export default function ConjugationTabs({ c, initial }) {
  const [tab, setTab] = useState(TENSES.some(t => t.key === initial) ? initial : "present");
  const tabRefs = useRef({});
  const forms = allTenses(c);

  function choose(key) {
    setTab(key);
    const params = new URLSearchParams(window.location.search);
    params.set("temps", key);
    window.history.replaceState(null, "", `?${params}`);         // shareable / survives a reload
  }

  function onKey(e, i) {
    const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = TENSES[(i + step + TENSES.length) % TENSES.length].key;
    choose(next);
    tabRefs.current[next]?.focus();
  }

  return (
    <div className={styles.wrap}>
      <div className={styles.tabs} role="tablist" aria-label="Temps">
        {TENSES.map((t, i) => (
          <button key={t.key} id={`tab-${t.key}`} type="button" role="tab"
                  ref={el => { tabRefs.current[t.key] = el; }}
                  aria-selected={tab === t.key} aria-controls={`panel-${t.key}`}
                  tabIndex={tab === t.key ? 0 : -1}
                  className={styles.tab} onClick={() => choose(t.key)} onKeyDown={e => onKey(e, i)}>
            {t.label}
          </button>
        ))}
      </div>

      {TENSES.map(t => (
        <div key={t.key} id={`panel-${t.key}`} role="tabpanel" aria-labelledby={`tab-${t.key}`}
             className={styles.panel} hidden={tab !== t.key}>
          <Conjugation forms={forms[t.key]} title={t.label}>
            {t.key === "passe" && c.aux === "e" && (
              <p className={styles.note}>Avec <strong>être</strong>, le participe s&apos;accorde : elle est allée, ils sont allés.</p>
            )}
          </Conjugation>
          {t.key === "futur" && c.ipa && (
            <details className={styles.proche}>
              <summary>💬 À l&apos;oral, on dit souvent : <strong>je vais {c.verb}</strong> (futur proche)</summary>
              <Conjugation forms={futurProche(c)} title="Futur proche · aller + infinitif" />
            </details>
          )}
        </div>
      ))}
    </div>
  );
}
