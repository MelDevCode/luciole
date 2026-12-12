"use client";
/* Traduire: the interactive part.
     1. write a text → while you type, ask the server if it's already cached (free)
     2. Traduire → POST /api/traduire (cache first; DeepL only if new = billed)
     3. Aligner → split into sentences, merge / cut / shift / edit, save the pairs
   The DeepL key never comes here: the browser only talks to our own /api routes. */
import { useEffect, useState } from "react";
import Link from "next/link";
import AddToList from "@/components/AddToList";
import { speak } from "@/lib/voice";
import { LANGS, FORMALITY, MAX_CHARS, langOf, splitSentences } from "@/lib/traduire/langs";
import IpaText from "@/components/IpaText";
import styles from "./traduire.module.css";
import ipaStyles from "./ipa.module.css";

const fmt = n => (n ?? 0).toLocaleString("fr-FR");
const glue = lang => (lang === "ja" ? "" : " ");   // Japanese sentences join without a space
const cell = (text, edited = false) => ({ text, edited });

async function api(url, options) {
  const res = await fetch(url, options && { ...options, headers: { "Content-Type": "application/json" } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.error || `Erreur ${res.status}`);
  return data;
}
const send = (method, body) => ({ method, body: JSON.stringify(body) });

// One translation → its line in "Mes traductions"
const historyItem = (t, segments) => ({
  id: t.id, source: t.sourceLang, target: t.targetLang, formality: t.formality,
  text: t.sourceText.slice(0, 160), billed: t.billedCharacters, times: t.timesRequested,
  last: t.lastRequestedAt, segments,
});

const RECENT = 5;   // the full history is in Mon carnet › Mes traductions

export default function Traduire({ initialHistory, credit, openId = null }) {
  // ---- the request ----
  const [source, setSource] = useState("en");
  const [target, setTarget] = useState("fr");
  const [formality, setFormality] = useState(0);         // index into FORMALITY
  const [text, setText] = useState("");
  const [context, setContext] = useState("");
  const [showContext, setShowContext] = useState(false);

  // ---- server answers ----
  const [check, setCheck] = useState({ key: "", hit: null });   // cache check for the current text
  const [used, setUsed] = useState(credit?.count ?? 0);
  const [items, setItems] = useState(initialHistory);
  const [result, setResult] = useState(null);             // the translation row + { cached, billed }
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [confirmRedo, setConfirmRedo] = useState(false);

  // ---- the aligner ----
  const [align, setAlign] = useState(null);               // { src: [cell], tgt: [cell], manual, dirty }
  const [view, setView] = useState("cote");               // cote | bitexte
  const [active, setActive] = useState(null);             // { side, i, mode: "cut" | "edit" }
  const [saveMsg, setSaveMsg] = useState("");
  const [toDelete, setToDelete] = useState(null);         // id waiting for a second click

  const targetLang = langOf(target);
  const fmlValue = targetLang.formality ? FORMALITY[formality] : "default";
  const chars = text.trim().length;
  const tooLong = chars > MAX_CHARS;
  const key = JSON.stringify({ text: text.trim(), source, target, formality: fmlValue });
  const hit = check.key === key ? check.hit : null;       // an old answer for another text doesn't count

  /* While you type: is it already in the cache? (database only, waits 400 ms after the last key) */
  useEffect(() => {
    const req = JSON.parse(key);
    if (!req.text || req.text.length > MAX_CHARS) return;
    const ctrl = new AbortController();
    const timer = setTimeout(() => {
      api("/api/traduire/check", { ...send("POST", req), signal: ctrl.signal })
        .then(d => setCheck({ key, hit: d.hit }))
        .catch(() => {});
    }, 400);
    return () => { clearTimeout(timer); ctrl.abort(); };
  }, [key]);

  /* Opened from Mon carnet (?t=<id>): show that translation once */
  useEffect(() => {
    if (openId) openFromHistory(openId);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only on arrival, not on every render
  }, [openId]);

  function rememberInHistory(t, segments) {
    setItems(list => [historyItem(t, segments), ...list.filter(h => h.id !== t.id)]);
  }

  function showTranslation(t, extra) {
    setResult({ ...t, ...extra });
    setAlign(t.segments?.length ? fromSaved(t.segments) : null);
    setActive(null); setSaveMsg(""); setError(""); setConfirmRedo(false);
  }

  async function translate(force = false) {
    if (!chars || tooLong || busy) return;
    setBusy(true); setError(""); setConfirmRedo(false);
    try {
      const d = await api("/api/traduire", send("POST", {
        text, source, target, formality: fmlValue, context, force,
      }));
      if (!d.cached) setUsed(u => u + d.billed);
      // a cache hit may already have saved segments: fetch them (free)
      const full = d.cached ? (await api(`/api/traduire/${d.translation.id}`)).translation : d.translation;
      showTranslation(full, { cached: d.cached, billed: d.billed });
      rememberInHistory(full, full.segments?.length ?? 0);
      setCheck({ key, hit: { id: full.id, times: full.timesRequested } });
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  async function openFromHistory(id) {
    setError("");
    try {
      const { translation: t } = await api(`/api/traduire/${id}`);
      setSource(t.sourceLang); setTarget(t.targetLang); setText(t.sourceText);
      setContext(t.context ?? ""); setShowContext(!!t.context);
      const f = FORMALITY.indexOf(t.formality);
      setFormality(f < 0 ? 0 : f);
      showTranslation(t, { cached: true, billed: 0 });
      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      setError(e.message);
    }
  }

  async function remove(id) {
    if (toDelete !== id) { setToDelete(id); return; }      // first click asks, second click deletes
    try {
      await api(`/api/traduire/${id}`, { method: "DELETE" });
      setItems(list => list.filter(h => h.id !== id));
      if (result?.id === id) { setResult(null); setAlign(null); }
      setCheck({ key: "", hit: null });
    } catch (e) {
      setError(e.message);
    }
    setToDelete(null);
  }

  function swap() {
    setSource(target); setTarget(source);
    if (result) setText(result.resultText);
    setResult(null); setAlign(null); setError("");
  }

  // ---------- aligner ----------
  function fromSaved(segs) {
    return {
      src: segs.map(s => cell(s.sourceText, s.edited)),
      tgt: segs.map(s => cell(s.targetText, s.edited)),
      manual: segs.some(s => s.alignedBy === "manual"), dirty: false,
    };
  }

  function suggest() {
    setAlign({
      src: splitSentences(result.sourceText, result.sourceLang).map(t => cell(t)),
      tgt: splitSentences(result.resultText, result.targetLang).map(t => cell(t)),
      manual: false, dirty: true,
    });
    setActive(null); setSaveMsg("");
  }

  function edit(side, change) {
    setAlign(a => ({ ...a, [side]: change([...a[side]]), manual: true, dirty: true }));
    setActive(null); setSaveMsg("");
  }
  const langFor = side => (side === "src" ? result.sourceLang : result.targetLang);

  const ops = side => ({
    merge: i => edit(side, arr => {
      const [a, b] = [arr[i], arr[i + 1]];
      arr.splice(i, 2, cell([a.text, b.text].filter(Boolean).join(glue(langFor(side))), a.edited || b.edited));
      return arr;
    }),
    cut: (i, left, right) => edit(side, arr => { arr.splice(i, 1, cell(left, arr[i].edited), cell(right, arr[i].edited)); return arr; }),
    gap: i => edit(side, arr => { arr.splice(i, 0, cell("")); return arr; }),
    drop: i => edit(side, arr => { arr.splice(i, 1); return arr; }),
    rewrite: (i, value) => edit(side, arr => { arr[i] = cell(value.trim(), true); return arr; }),
  });

  const rows = align
    ? Array.from({ length: Math.max(align.src.length, align.tgt.length) }, (_, i) => ({
        src: align.src[i] ?? cell(""), tgt: align.tgt[i] ?? cell(""),
      }))
    : [];
  const loose = rows.filter(r => !r.src.text || !r.tgt.text).length;

  async function saveAlignment() {
    setSaveMsg("");
    try {
      const segs = rows.map(r => ({ sourceText: r.src.text, targetText: r.tgt.text, edited: r.src.edited || r.tgt.edited }));
      await api(`/api/traduire/${result.id}`, send("PUT", { segments: segs, manual: align.manual }));
      setAlign(a => ({ ...a, dirty: false }));
      setItems(list => list.map(h => (h.id === result.id ? { ...h, segments: segs.length } : h)));
      setSaveMsg(`${segs.length} paires enregistrées.`);
    } catch (e) {
      setError(e.message);
    }
  }

  /* A pair can go in a vocabulary list when one side is French.
     Lists show item.en as "the meaning", so the other side goes there even when
     it's Spanish; meaningLang says which language it really is. (Stage 2, the
     "fiches", will give each language its own field.)                        */
  const listItem = r => {
    const [fr, other, lang] = result.targetLang === "fr" ? [r.tgt.text, r.src.text, result.sourceLang]
      : result.sourceLang === "fr" ? [r.src.text, r.tgt.text, result.targetLang] : [];
    return fr ? { fr, en: other, meaningLang: lang, t: "phrase", from: "traducteur" } : null;
  };

  const pct = credit ? Math.min(100, (used / credit.limit) * 100) : 0;

  return (
    <div className={styles.wrap}>
      {/* ---------- credit meter ---------- */}
      {credit && (
        <div className={styles.credit}>
          <div className={styles.creditTop}>
            <span>Crédit DeepL</span>
            <span><strong>{fmt(credit.limit - used)}</strong> caractères restants sur {fmt(credit.limit)}</span>
          </div>
          <div className={styles.bar} role="meter" aria-valuemin={0} aria-valuemax={credit.limit} aria-valuenow={used}
               aria-label="Caractères utilisés">
            <span style={{ width: `${Math.max(pct, 0.6)}%` }} />
          </div>
        </div>
      )}

      {/* ---------- the translator ---------- */}
      <section className={styles.panel} aria-label="Traduire">
        <div className={styles.langBar}>
          <label className={styles.langPick}>
            <span className="sr">Langue source</span>
            <select value={source} onChange={e => { setSource(e.target.value); if (e.target.value === target) setTarget(source); }}>
              {LANGS.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </label>
          <button type="button" className={styles.swap} onClick={swap} aria-label="Inverser les langues" title="Inverser">⇄</button>
          <label className={styles.langPick}>
            <span className="sr">Langue cible</span>
            <select value={target} onChange={e => { setTarget(e.target.value); if (e.target.value === source) setSource(target); }}>
              {LANGS.map(l => <option key={l.code} value={l.code}>{l.label}</option>)}
            </select>
          </label>

          {targetLang.formality && (
            <div className={styles.seg} role="radiogroup" aria-label="Registre">
              {targetLang.formality.map((label, i) => (
                <button key={label} type="button" role="radio" aria-checked={formality === i}
                        className={formality === i ? styles.on : ""} onClick={() => setFormality(i)}>{label}</button>
              ))}
            </div>
          )}
        </div>

        <div className={styles.panes}>
          {/* source */}
          <div className={styles.pane}>
            <textarea className={styles.input} value={text} lang={source} rows={7}
                      onChange={e => setText(e.target.value)}
                      onKeyDown={e => { if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) translate(); }}
                      placeholder="Écris ou colle un paragraphe…" aria-label="Texte à traduire" />
            <button type="button" className={styles.ctxToggle} aria-expanded={showContext}
                    onClick={() => setShowContext(s => !s)}>
              {showContext ? "− Contexte" : "＋ Contexte"} <span className={styles.free}>gratuit</span>
            </button>
            {showContext && (
              <textarea className={`${styles.input} ${styles.ctx}`} value={context} rows={2}
                        onChange={e => setContext(e.target.value.slice(0, 1000))}
                        placeholder="Ex. : un message à ma prof de français. Aide DeepL, n'est ni traduit ni facturé."
                        aria-label="Contexte" />
            )}
            <div className={styles.cost}>
              {tooLong ? <span className={styles.warn}>{fmt(chars)} / {fmt(MAX_CHARS)} : trop long, coupe le texte.</span>
               : hit ? <span className={styles.okHit}>✓ Déjà traduit ({hit.times}×) : 0 caractère facturé</span>
               : chars ? <span>{fmt(chars)} caractères seront facturés <span className={styles.small}>(espaces compris)</span></span>
               : <span className={styles.small}>Ctrl + Entrée pour traduire</span>}
              <button type="button" className={styles.translate} onClick={() => translate()}
                      disabled={!chars || tooLong || busy}>
                {busy ? "Traduction…" : hit ? "Afficher" : "Traduire"}
              </button>
            </div>
          </div>

          {/* result */}
          <div className={`${styles.pane} ${styles.out}`} aria-live="polite">
            {error && <p className={styles.miss} role="alert">{error}</p>}
            {!error && busy && <p className={styles.small}>DeepL traduit…</p>}
            {!error && !busy && !result && <p className={styles.small}>La traduction apparaîtra ici.</p>}
            {!busy && result && (
              <>
                <p className={styles.result} lang={result.targetLang}>{result.resultText}</p>
                <div className={styles.meta}>
                  {result.cached
                    ? <span className={`${styles.badge} ${styles.badgeHit}`}>Cache · 0 caractère</span>
                    : <span className={styles.badge}>DeepL · {fmt(result.billed)} caractères</span>}
                  <span className={styles.actions}>
                    {result.targetLang === "fr" && (
                      <button type="button" className={styles.ghost} onClick={() => speak(result.resultText)}>Écouter</button>
                    )}
                    <button type="button" className={styles.ghost}
                            onClick={() => navigator.clipboard?.writeText(result.resultText)}>Copier</button>
                    {result.cached && !confirmRedo && (
                      <button type="button" className={styles.ghost} onClick={() => setConfirmRedo(true)}
                              title="Demander une nouvelle traduction à DeepL (par ex. avec un autre contexte)">Retraduire</button>
                    )}
                    {!align && <button type="button" className={styles.alignBtn} onClick={suggest}>Aligner →</button>}
                  </span>
                </div>
                {confirmRedo && (
                  <div className={styles.confirm}>
                    <span>Retraduire coûte {fmt(result.sourceText.length)} caractères
                      {result.segments?.length ? " et efface l'alignement enregistré" : ""}.</span>
                    <span className={styles.actions}>
                      <button type="button" className={styles.ghost} onClick={() => setConfirmRedo(false)}>Annuler</button>
                      <button type="button" className={styles.translate} onClick={() => translate(true)}>Retraduire</button>
                    </span>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      {/* ---------- pronunciation of the French side (made and saved by the server, free) ---------- */}
      {result?.ipa?.words?.length > 0 && !busy && (
        <section className={ipaStyles.box} aria-label="Prononciation">
          <div className={ipaStyles.head}>
            <h2 className={ipaStyles.title}>Prononciation <span>{result.ipa.side === "result" ? "de la traduction" : "du texte"}</span></h2>
            <Link className={ipaStyles.more} href={`/transcrire?text=${encodeURIComponent(result.ipa.text.slice(0, 1500))}`}>
              Ouvrir dans Transcrire →
            </Link>
          </div>
          <IpaText data={result.ipa} compact />
          <p className={ipaStyles.hint}>Click a word to hear it, a dashed link to switch it. Transcrire explains every rule.</p>
        </section>
      )}

      {/* ---------- aligner ---------- */}
      {result && align && (
        <section className={styles.aligner} aria-label="Alignement">
          <div className={styles.alignHead}>
            <div>
              <h2 className={styles.h2}>Aligner les segments</h2>
              <p className={styles.small}>
                Fusionne, coupe ou décale pour que chaque ligne corresponde. ✎ corrige une phrase (l&apos;original de DeepL reste gardé).
              </p>
            </div>
            <div className={styles.seg} role="radiogroup" aria-label="Affichage">
              <button type="button" role="radio" aria-checked={view === "cote"} className={view === "cote" ? styles.on : ""}
                      onClick={() => setView("cote")}>Côte à côte</button>
              <button type="button" role="radio" aria-checked={view === "bitexte"} className={view === "bitexte" ? styles.on : ""}
                      onClick={() => setView("bitexte")}>Bitexte</button>
            </div>
          </div>

          {view === "cote" && (
            <div className={styles.colHead} aria-hidden="true">
              <span />
              <span>{langOf(result.sourceLang).label}</span>
              <span>{langOf(result.targetLang).label}</span>
              <span />
            </div>
          )}

          <ol className={view === "cote" ? styles.rowsCote : styles.rowsBi}>
            {rows.map((r, i) => {
              const item = listItem(r);
              const lonely = !r.src.text || !r.tgt.text;
              return (
                <li key={i} className={`${styles.row} ${lonely ? styles.lonely : ""}`}>
                  <span className={styles.num}>{i + 1}</span>
                  {["src", "tgt"].map(side => (
                    <Cell key={side} cell={r[side]} lang={langFor(side)}
                          last={i >= align[side].length - 1} filler={i >= align[side].length}
                          mode={active?.side === side && active.i === i ? active.mode : null}
                          onMode={mode => setActive(mode ? { side, i, mode } : null)}
                          ops={ops(side)} i={i} />
                  ))}
                  <span className={styles.rowEnd}>
                    {lonely ? <span className={styles.flag} title="Un côté est vide">à vérifier</span>
                     : item ? <AddToList item={item} label="＋ Liste" />
                     : null}
                    {(r.src.edited || r.tgt.edited) && <span className={styles.editedTag}>modifié</span>}
                  </span>
                </li>
              );
            })}
          </ol>

          <div className={styles.saveBar}>
            <span className={styles.small}>
              {rows.length} paires
              {loose ? ` · ${loose} à vérifier (un côté vide : omission ou ajout ?)` : " · tout est aligné"}
              {align.dirty && <strong className={styles.unsaved}> · non enregistré</strong>}
            </span>
            <span className={styles.actions}>
              <button type="button" className={styles.ghost} onClick={suggest}>Revenir à la suggestion</button>
              <button type="button" className={styles.translate} onClick={saveAlignment} disabled={!align.dirty}>
                {"Enregistrer l'alignement"}
              </button>
            </span>
          </div>
          {saveMsg && <p className={styles.saved} role="status">✓ {saveMsg}</p>}
        </section>
      )}

      {/* ---------- history = the cache ---------- */}
      <section className={styles.history} aria-label="Récentes">
        <h2 className={styles.h2}>Récentes</h2>
        <p className={styles.small}>Tout ce qui a déjà été traduit est gardé : le rouvrir ne coûte rien.
          {" "}<Link href="/carnet/traductions">Toutes mes traductions →</Link></p>
        {!items.length && <p className={styles.small}>Rien pour l&apos;instant.</p>}
        <ul>
          {items.slice(0, RECENT).map(h => (
            <li key={h.id} className={styles.histLine}>
              <button type="button" className={styles.histBtn} onClick={() => openFromHistory(h.id)}>
                <span className={styles.histPair}>
                  {h.source.toUpperCase()} → {h.target.toUpperCase()}
                  {h.formality !== "default" && ` · ${h.formality === "more" ? "vous" : "tu"}`}
                </span>
                <span className={styles.histText}>{h.text}</span>
                <span className={styles.histMeta} suppressHydrationWarning>
                  {new Date(h.last).toLocaleDateString("fr-FR", { day: "numeric", month: "short" })}
                  {" · "}{h.times}× · {fmt(h.billed)} car.{h.segments ? ` · ${h.segments} paires` : ""}
                </span>
              </button>
              <button type="button" className={styles.histDel} onClick={() => remove(h.id)}
                      onBlur={() => setToDelete(null)}
                      aria-label="Supprimer cette traduction">{toDelete === h.id ? "Supprimer ?" : "✕"}</button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

/* One side of a pair: the text, plus its tools.
   mode "cut": every space between words becomes a button; click where to cut.
   mode "edit": a text box to correct the sentence.                          */
function Cell({ cell: c, lang, last, filler, mode, onMode, ops, i }) {
  const [draft, setDraft] = useState(c.text);
  const ja = lang === "ja";
  const tokens = ja ? [...c.text] : c.text.split(/\s+/).filter(Boolean);
  const join = list => list.join(ja ? "" : " ");

  if (mode === "cut") {
    return (
      <div className={`${styles.cell} ${styles.cutting}`} lang={lang}>
        <p className={styles.cutText}>
          {tokens.map((t, k) => (
            <span key={k}>
              {t}
              {k < tokens.length - 1 && (
                <button type="button" className={styles.cutHere} aria-label={`Couper après « ${t} »`}
                        onClick={() => ops.cut(i, join(tokens.slice(0, k + 1)), join(tokens.slice(k + 1)))}>
                  {ja ? "" : " "}
                </button>
              )}
            </span>
          ))}
        </p>
        <div className={styles.tools}>
          <span className={styles.small}>Clique entre deux mots pour couper.</span>
          <button type="button" className={styles.tool} onClick={() => onMode(null)}>Annuler</button>
        </div>
      </div>
    );
  }

  if (mode === "edit") {
    const save = () => (draft.trim() && draft.trim() !== c.text ? ops.rewrite(i, draft) : onMode(null));
    return (
      <div className={`${styles.cell} ${styles.cutting}`} lang={lang}>
        <textarea className={`${styles.input} ${styles.editBox}`} value={draft} autoFocus rows={3}
                  onChange={e => setDraft(e.target.value)} aria-label="Corriger le segment"
                  onKeyDown={e => {
                    if (e.key === "Escape") onMode(null);
                    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); save(); }
                  }} />
        <div className={styles.tools}>
          <span className={styles.small}>Entrée pour valider · Échap pour annuler</span>
          <button type="button" className={styles.tool} onClick={save}>✓ Valider</button>
          <button type="button" className={styles.tool} onClick={() => onMode(null)}>Annuler</button>
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.cell} ${!c.text ? styles.empty : ""}`} lang={lang}>
      {c.text ? <p>{c.text}</p> : <p className={styles.small}>(vide)</p>}
      <div className={styles.tools}>
        {c.text && lang === "fr" && <button type="button" className={styles.tool} onClick={() => speak(c.text)}>Écouter</button>}
        {c.text && <button type="button" className={styles.tool} onClick={() => { setDraft(c.text); onMode("edit"); }}>✎ Corriger</button>}
        {c.text && !last && <button type="button" className={styles.tool} onClick={() => ops.merge(i)} title="Fusionner avec le segment suivant">⤓ Fusionner</button>}
        {c.text && tokens.length > 1 && <button type="button" className={styles.tool} onClick={() => onMode("cut")} title="Couper ce segment">✂ Couper</button>}
        {c.text && <button type="button" className={styles.tool} onClick={() => ops.gap(i)} title="Insérer une case vide avant (décale la suite vers le bas)">⇣ Décaler</button>}
        {!c.text && !filler && <button type="button" className={styles.tool} onClick={() => ops.drop(i)} title="Retirer la case vide">✕ Retirer</button>}
      </div>
    </div>
  );
}
