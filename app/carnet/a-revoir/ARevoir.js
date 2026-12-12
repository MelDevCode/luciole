"use client";
/* À revoir (browser side)
   1. Mots: every word marked « À revoir », wherever it is (A1 units and themes,
      my lists). Click → its panel, like in Les mots.
   2. Sons: the Paires minimales sets I got wrong (saved by the quiz in
      localStorage "luciole.paires"), grouped by contrast.                    */
import { useMemo, useState } from "react";
import Link from "next/link";
import Ipa from "@/components/Ipa";
import { COLLECTIONS } from "@/lib/vocab/data";
import { itemKey } from "@/lib/vocab/items";
import { useLists, useStatus } from "@/lib/vocab/useVocab";
import { useStored } from "@/lib/useStored";
import { contrastById } from "@/lib/phonetics/paires";
import { WordRow } from "@/app/vocabulaire/WordCard";
import WordPanel from "@/app/vocabulaire/WordPanel";
import v from "@/app/vocabulaire/vocabulaire.module.css";
import s from "./revoir.module.css";

// Every word Luciole knows about: the course first, then my lists (same key = same word)
function allWords(lists) {
  const seen = new Map();
  for (const c of COLLECTIONS) for (const sec of c.sections) for (const w of sec.words) if (!seen.has(itemKey(w))) seen.set(itemKey(w), w);
  for (const l of lists) for (const w of l.items) if (!seen.has(itemKey(w))) seen.set(itemKey(w), w);
  return seen;
}

export default function ARevoir() {
  const [status] = useStatus();
  const { lists } = useLists();
  const [openKey, setOpenKey] = useState(null);
  const [pairesRaw] = useStored("luciole.paires", "{}");

  const words = useMemo(() => {
    const all = allWords(lists);
    return Object.keys(status).filter(k => status[k] === "revoir" && all.has(k)).map(k => all.get(k));
  }, [status, lists]);

  const sons = useMemo(() => {
    let missed = [];
    try { missed = JSON.parse(pairesRaw).missed ?? []; } catch { /* nothing saved */ }
    const byContrast = new Map();
    for (const k of missed) {
      const [cid, si] = k.split(":");
      const c = contrastById(cid);
      const set = c?.sets[+si];
      if (!set) continue;
      if (!byContrast.has(cid)) byContrast.set(cid, { c, sets: [] });
      byContrast.get(cid).sets.push(set);
    }
    return [...byContrast.values()];
  }, [pairesRaw]);

  const openIndex = words.findIndex(w => itemKey(w) === openKey);
  const open = openIndex >= 0 ? words[openIndex] : null;

  return (
    <div className={s.wrap}>
      <section aria-labelledby="h-mots">
        <h2 id="h-mots" className={s.h2}>Mots <span className={s.n}>{words.length}</span></h2>
        {words.length ? (
          <ul className={v.rows}>
            {words.map(w => (
              <WordRow key={itemKey(w)} item={w} status="revoir" onOpen={x => setOpenKey(itemKey(x))} hoverSound={false} ipaAlways />
            ))}
          </ul>
        ) : (
          <p className={s.empty}>Aucun mot pour l&apos;instant. Dans <Link href="/vocabulaire">Les mots</Link> ou <Link href="/vocabulaire?c=listes">Mes listes</Link>, ouvre un mot et choisis « ↻ À revoir ».</p>
        )}
      </section>

      <section aria-labelledby="h-sons">
        <h2 id="h-sons" className={s.h2}>Sons <span className={s.n}>{sons.reduce((n, x) => n + x.sets.length, 0)}</span></h2>
        {sons.length ? (
          <>
            <ul className={s.sons}>
              {sons.map(({ c, sets }) => (
                <li key={c.id} className={s.son}>
                  <p className={s.sonHead}><b className={s.label}>{c.label}</b> <span className={s.hint}>{c.hint}</span></p>
                  <ul className={s.sets}>
                    {sets.map(set => (
                      <li key={set.map(x => x[0]).join("/")}>
                        {set.map(([w, ipa], i) => (
                          <span key={w}>{i > 0 && <span className={s.slash}> / </span>}{w} <Ipa text={ipa} className={s.ipa} /></span>
                        ))}
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
            <Link className={s.go} href="/phonetique/paires-minimales">↺ Réviser aux paires minimales</Link>
          </>
        ) : (
          <p className={s.empty}>Pas d&apos;erreur à revoir. <Link href="/phonetique/paires-minimales">Paires minimales →</Link></p>
        )}
      </section>

      {open && (
        <WordPanel key={itemKey(open)} item={open} onClose={() => setOpenKey(null)}
                   onPrev={openIndex > 0 ? () => setOpenKey(itemKey(words[openIndex - 1])) : null}
                   onNext={openIndex < words.length - 1 ? () => setOpenKey(itemKey(words[openIndex + 1])) : null} />
      )}
    </div>
  );
}
