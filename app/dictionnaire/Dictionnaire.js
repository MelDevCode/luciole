"use client";
/* Dictionnaire (browser side). It never holds the dictionary: it asks the
   server route /api/dictionnaire for suggestions while you type and for the
   result when you search.
   - autocomplete: ↑ ↓ to move, Enter to choose, Esc to close (combobox pattern)
   - language: Auto / Anglais / Français (remembered)
   - history: the last 10 searches (remembered), click to search again
   - the search is kept in the URL (?q=pomme): the page can be reloaded,
     shared, or come back to from a conjugation page. The server renders
     that first result (initial), so it appears without waiting.           */
import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import Meli from "@/components/Meli";
import { parseNumber, frenchNumber } from "@/lib/nombres";
import { useStored } from "@/lib/useStored";
import { fold } from "@/lib/dictionnaire/fold";
import ResultCard, { Flag } from "./ResultCard";
import styles from "./dictionnaire.module.css";

const HISTORY_MAX = 10;
const api = params => fetch("/api/dictionnaire?" + new URLSearchParams(params)).then(r => r.json());

// Highlight the typed part, even when accents differ (fen → <mark>fen</mark>être)
function Highlight({ word, typed }) {
  const q = fold(typed.trim().replace(/^(to|the|a|an) /i, ""));
  let n = 0, folded = "";
  while (n < word.length && folded.length < q.length) folded += fold(word[n++]);
  return <><mark>{word.slice(0, n)}</mark>{word.slice(n)}</>;
}

export default function Dictionnaire({ initial = null }) {
  const [query, setQuery] = useState(initial?.query ?? "");
  const [res, setRes] = useState(initial);              // last search result
  const [loading, setLoading] = useState(false);
  const [sugg, setSugg] = useState([]);
  const [active, setActive] = useState(-1);
  const [lang, setLang] = useStored("luciole.lang", "auto");
  const [historyRaw, setHistoryRaw] = useStored("luciole.history", "[]");
  const history = useMemo(() => { try { return JSON.parse(historyRaw); } catch { return []; } }, [historyRaw]);

  const inputRef = useRef(null);
  const goRef = useRef(null);
  const dialogRef = useRef(null);
  const timer = useRef(null);
  const controller = useRef(null);
  const searchId = useRef(0);

  /* Coming back with the browser's ← button: Next.js restores the page it had
     cached (without the result), but the URL still says ?q=… → search again. */
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (!q || initial) return;
    let cancelled = false;
    api({ q, lang }).then(data => {
      if (cancelled) return;
      setQuery(q);
      setRes({ ...data, query: q });
    });
    return () => { cancelled = true; };
  }, [initial, lang]);

  /* ---------- search ---------- */
  async function run(text, forceLang, record = true) {
    const q = text.trim();
    if (!q) return;
    closeSuggestions();
    const id = ++searchId.current;
    setLoading(true);
    const data = await api({ q, lang: forceLang || lang });
    if (id !== searchId.current) return;                 // a newer search started meanwhile
    setLoading(false);
    setRes({ ...data, query: q });
    window.history.replaceState(null, "", `?q=${encodeURIComponent(q)}`);
    if (record && data.term) {
      const list = [{ term: data.term, found: data.results.length > 0 }, ...history.filter(h => h.term !== data.term)];
      setHistoryRaw(JSON.stringify(list.slice(0, HISTORY_MAX)));
    }
  }

  function onSubmit(e) {
    e.preventDefault();
    if (active >= 0) { choose(active); return; }
    const btn = goRef.current;                            // little "bump" animation on the button
    btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
    run(query);
    inputRef.current?.select();
  }

  /* ---------- autocomplete ---------- */
  function onType(e) {
    const text = e.target.value;
    setQuery(text);
    setActive(-1);
    clearTimeout(timer.current);
    controller.current?.abort();
    if (fold(text.trim()).length < 2) { setSugg([]); return; }
    timer.current = setTimeout(async () => {               // wait until typing pauses (120 ms)
      controller.current = new AbortController();
      try {
        const r = await fetch("/api/dictionnaire?" + new URLSearchParams({ q: text, lang, type: "suggest" }),
                              { signal: controller.current.signal });
        setSugg((await r.json()).suggestions);
      } catch { /* aborted: a newer request replaced it */ }
    }, 120);
  }

  function closeSuggestions() {
    clearTimeout(timer.current);
    controller.current?.abort();
    setSugg([]);
    setActive(-1);
  }

  function choose(n) {
    const s = sugg[n];
    if (!s) return;
    setQuery(s.word);
    run(s.word, s.lang);                                   // search in the language of the suggestion
  }

  function onKeyDown(e) {
    if (!sugg.length) return;
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(a => (a + 1) % sugg.length); }
    else if (e.key === "ArrowUp") { e.preventDefault(); setActive(a => (a - 1 + sugg.length) % sugg.length); }
    else if (e.key === "Escape") closeSuggestions();
  }

  /* ---------- language and history ---------- */
  function chooseLang(l) {
    setLang(l);
    if (query.trim()) run(query, l, false);                 // re-run, without touching the history
    inputRef.current?.focus();
  }

  function clearHistory(e) {
    if (e.target.returnValue === "confirm") { setHistoryRaw("[]"); setRes(null); inputRef.current?.focus(); }
  }

  const open = sugg.length > 0;

  return (
    <>
      <form className="search" role="search" autoComplete="off" onSubmit={onSubmit}>
        <label htmlFor="query" className="sr">Mot en anglais ou en français</label>
        <div className="field">
          <input id="query" ref={inputRef} type="text" value={query} onChange={onType} onKeyDown={onKeyDown}
                 onBlur={() => setTimeout(closeSuggestions, 120)} placeholder="Un mot en anglais ou en français…"
                 spellCheck={false} required autoFocus
                 role="combobox" aria-autocomplete="list" aria-controls="suggest" aria-expanded={open}
                 aria-activedescendant={active >= 0 ? `sug-${active}` : undefined} />
          <ul className="suggest" id="suggest" role="listbox" aria-label="Suggestions" hidden={!open}>
            {sugg.map((s, n) => (
              <li key={s.lang + s.word} id={`sug-${n}`} role="option" aria-selected={n === active}
                  onMouseDown={e => { e.preventDefault(); choose(n); }}>
                <span className="s-word"><Highlight word={s.word} typed={query} /></span>
                <span className={s.lang === "fr" ? "s-ipa" : "s-tr"}>{s.detail}</span>
                <Flag lang={s.lang} />
              </li>
            ))}
          </ul>
        </div>
        <button className="go" type="submit" ref={goRef} aria-busy={loading}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <circle className="loupe" cx="10.5" cy="10.5" r="6.5" />
            <path className="loupe" d="M15.5 15.5 L21 21" />
            <path className="spark" d="M18 2.5 L18.9 5.1 L21.5 6 L18.9 6.9 L18 9.5 L17.1 6.9 L14.5 6 L17.1 5.1 Z" />
          </svg>
          <span className="sr">Chercher</span>
        </button>
      </form>

      <div className="lang" role="group" aria-label="Langue de recherche">
        <span className="lang-label">Je cherche en :</span>
        <button className="lang-opt" type="button" aria-pressed={lang === "auto"} onClick={() => chooseLang("auto")}>Auto</button>
        <button className="lang-opt" type="button" aria-pressed={lang === "en"} onClick={() => chooseLang("en")}>Anglais</button>
        <button className="lang-opt" type="button" aria-pressed={lang === "fr"} onClick={() => chooseLang("fr")}>Français</button>
      </div>

      <section className={styles.answer} aria-live="polite">
        {res && parseNumber(res.query) !== null ? (
          // a number typed in digits: send it to the Nombres page
          <Link className={styles.numberCard} href={`/vocabulaire?c=nombres&n=${parseNumber(res.query)}`}>
            <span className={styles.numberDigits}>{res.query}</span>
            <span>{frenchNumber(parseNumber(res.query)).words}</span>
            <span className={styles.numberGo}>Voir dans Les nombres →</span>
          </Link>
        ) : res && (res.results.length
          ? <ResultCard key={res.query + res.lang} res={res} onSwitch={l => run(res.query, l)} />
          : (
            <div className="empty">
              <Meli pose="sommeil" className="small" />
              <p>« {res.query} » n&apos;est pas encore dans mon dictionnaire.</p>
            </div>
          ))}
      </section>

      {history.length > 0 && (
        <section className="history" aria-label="Recherches récentes">
          <span className="hl">Récemment</span>
          <div className="chips">
            {history.map(h => (
              <button key={h.term} type="button" className={h.found ? "chip" : "chip missing"}
                      onClick={() => { setQuery(h.term); run(h.term); }}>{h.term}</button>
            ))}
          </div>
          <button className="clear" type="button" onClick={() => dialogRef.current?.showModal()}>Effacer</button>
        </section>
      )}

      {/* native <dialog>: focus trapping and Esc-to-close for free */}
      <dialog className="modal" ref={dialogRef} aria-labelledby="dlg-title" onClose={clearHistory}
              onClick={e => { if (e.target === dialogRef.current) dialogRef.current.close("cancel"); }}>
        <form method="dialog">
          <Meli pose="reflexion" className="small" />
          <h2 id="dlg-title">Tu es sûre ?</h2>
          <p>{history.length === 1 ? "Ton mot récent va disparaître." : `Tes ${history.length} mots récents vont disparaître.`}</p>
          <div className="mrow">
            <button className="mbtn" value="cancel" autoFocus>Annuler</button>
            <button className="mbtn pri" value="confirm">Effacer</button>
          </div>
        </form>
      </dialog>
      <p className={styles.hint}>{loading ? "Je cherche…" : " "}</p>
    </>
  );
}
