"use client";
/* Vocabulaire (browser side)
   Two areas share this page (?c=…): Les mots (Niveaux · Thèmes · Les nombres,
   in Apprendre) and Mes listes (in Mon carnet). The menu bar above switches them.
   Left: the collections of that view (a level selector + its units, the
   themes, or MY lists).
   Right: the words of the selected collection, in three modes:
     Voir   → picture cards (words that can be drawn) + a list (the others)
     Écoute → listening practice      Cartes → flashcards
   A theme is just a ready-made list: your own lists use the same cards.
   Clicking a word opens its panel (WordPanel.js).
   "Les nombres" is a special theme: no word list, a number tool (nombres/).  */
import Meli from "@/components/Meli";
import ThemeIcon from "@/components/ThemeIcon";
import { useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { vocabGroup } from "@/lib/vocab/views";
import { COLLECTIONS } from "@/lib/vocab/data";
import { itemKey, dayIconOf } from "@/lib/vocab/items";
import { useLists, useStatus } from "@/lib/vocab/useVocab";
import { useStored } from "@/lib/useStored";
import { WordCard, WordRow } from "./WordCard";
import WordPanel from "./WordPanel";
import AddWord from "./AddWord";
import { Ecoute, Cartes } from "./Practice";
import Nombres from "./nombres/Nombres";
import s from "./vocabulaire.module.css";

const UNITS = COLLECTIONS.filter(c => c.kind === "unit");
/* Levels of the Common European Framework. A unit without "level" is A1.
   A level with no units yet shows as "bientôt" in the selector.          */
const LEVELS = ["A1", "A2", "B1", "B2", "C1", "C2"];
const levelOf = c => c.level ?? "A1";
const THEMES = COLLECTIONS.filter(c => c.kind === "theme");
const A1_WORDS = (() => {
  const seen = new Map();
  for (const c of COLLECTIONS) for (const sec of c.sections) for (const w of sec.words) if (!seen.has(w.fr)) seen.set(w.fr, w);
  return [...seen.values()];
})();
const MODES = [["voir", "Voir"], ["ecoute", "Écoute"], ["cartes", "Cartes"]];
const NUMBERS = { id: "nombres", title: "Les nombres", sub: "Compter jusqu'à 100 et lire n'importe quel nombre" };

// "Les nombres" isn't a word collection, so its icon lives with the app icons
const NumberBadge = ({ big = false }) => (
  <ThemeIcon className={big ? s.headIcon : s.numIcon} src="/img/icons/app/nombres.png" width={big ? 72 : 40} height={big ? 72 : 40} alt="" />
);
const countWords = c => c.sections.reduce((n, sec) => n + sec.words.length, 0);
const mots = n => `${n} mot${n > 1 ? "s" : ""}`;

export default function Vocabulaire({ initial, initialNumber }) {
  // What's selected lives in the URL (?c=…), so the menu bar above and this page agree
  const sel = useSearchParams().get("c") ?? initial;
  const group = vocabGroup(sel);
  const [level, setLevel] = useState(() => levelOf(UNITS.find(u => u.id === sel) ?? UNITS[0]));
  const [mode, setMode] = useState("voir");
  const [openKey, setOpenKey] = useState(null);
  const [newName, setNewName] = useState("");
  const [renaming, setRenaming] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [hover, setHover] = useStored("luciole.vocab.hover", "on");
  const [ipa, setIpa] = useStored("luciole.vocab.ipa", "survol");
  const [status] = useStatus();
  const L = useLists();

  const numbers = sel === NUMBERS.id;
  // "Mes listes" without a chosen list opens the first one (if there is one)
  const list = sel.startsWith("l:") ? L.lists.find(l => l.id === sel.slice(2))
    : sel === "listes" ? L.lists[0] ?? null : null;
  const noList = group === "listes" && !list;
  const collection = useMemo(() => (list || noList ? null
    : numbers ? { ...NUMBERS, label: "Thème", sections: [] }
    : COLLECTIONS.find(c => c.id === sel) ?? COLLECTIONS[0]), [list, noList, numbers, sel]);

  // Sections to show: a collection has titled sections, a list is one block
  const sections = useMemo(() => (list ? [{ title: "", words: list.items }] : collection?.sections ?? []), [list, collection]);
  const words = useMemo(() => sections.flatMap(sec => sec.words), [sections]);
  const openIndex = words.findIndex(w => itemKey(w) === openKey);
  const open = openIndex >= 0 ? words[openIndex] : null;

  function choose(id) {
    setOpenKey(null);
    setRenaming(false);
    setConfirmDelete(false);
    window.history.replaceState(null, "", `?c=${encodeURIComponent(id)}`);
  }

  function createList(e) {
    e.preventDefault();
    if (!newName.trim()) return;
    const id = L.create(newName);
    setNewName("");
    choose("l:" + id);
  }

  function pickLevel(lv) {
    setLevel(lv);
    const first = UNITS.find(u => levelOf(u) === lv);
    if (first) choose(first.id);
  }

  const remove = list ? item => L.removeItem(list.id, itemKey(item)) : null;
  const props = { onOpen: w => setOpenKey(itemKey(w)), onRemove: remove, hoverSound: hover === "on", ipaAlways: ipa === "toujours" };

  return (
    <div className={s.layout}>
      {/* ---------- collections ---------- */}
      <nav className={s.side} aria-label="Collections">
        {group === "niveaux" && <>
          <div className={s.levels} role="radiogroup" aria-label="Niveau">
            {LEVELS.map(lv => {
              const has = UNITS.some(u => levelOf(u) === lv);
              return (
                <button key={lv} type="button" role="radio" aria-checked={level === lv} disabled={!has}
                        title={has ? `Niveau ${lv}` : `${lv} : bientôt`} onClick={() => pickLevel(lv)}>{lv}</button>
              );
            })}
          </div>
          <p className={s.sideTitle}>Unités · {level}</p>
          {UNITS.filter(u => levelOf(u) === level).map(c => (
            <button key={c.id} type="button" className={s.sideItem} aria-current={sel === c.id} onClick={() => choose(c.id)}>
              <ThemeIcon src={`/img/vocab/${c.icon}.png`} day={dayIconOf(c.icon)} width={40} height={40} alt="" />
              <span><b>{c.label}</b><small>{c.title}</small></span>
            </button>
          ))}
        </>}

        {group === "themes" && <>
          <p className={s.sideTitle}>Thèmes</p>
          {THEMES.map(c => (
            <button key={c.id} type="button" className={s.sideItem} aria-current={sel === c.id} onClick={() => choose(c.id)}>
              <ThemeIcon src={`/img/vocab/${c.icon}.png`} day={dayIconOf(c.icon)} width={40} height={40} alt="" />
              <span><b>{c.title}</b><small>{mots(countWords(c))}</small></span>
            </button>
          ))}
          <button type="button" className={s.sideItem} aria-current={numbers} onClick={() => choose(NUMBERS.id)}>
            <NumberBadge />
            <span><b>{NUMBERS.title}</b><small>0 → 100 et plus</small></span>
          </button>
        </>}

        {group === "listes" && <>
          <p className={s.sideTitle}>Mes listes</p>
          {L.lists.map(l => (
            <button key={l.id} type="button" className={s.sideItem} aria-current={list?.id === l.id} onClick={() => choose("l:" + l.id)}>
              <span className={s.listDot} aria-hidden="true">✦</span>
              <span><b>{l.name}</b><small>{mots(l.items.length)}</small></span>
            </button>
          ))}
          <form className={s.newList} onSubmit={createList}>
            <input value={newName} onChange={e => setNewName(e.target.value)} placeholder="Nouvelle liste…" maxLength={40} aria-label="Nom de la nouvelle liste" />
            <button type="submit" aria-label="Créer la liste">＋</button>
          </form>
        </>}
      </nav>

      {/* ---------- the words ---------- */}
      <section className={s.main} aria-label="Mots">
        {noList ? (
          <p className={s.hint}>Tu n&apos;as pas encore de liste. Donne-lui un nom à gauche, puis ajoute des mots avec
            « ＋ Liste » (dans une unité, un thème, le Dictionnaire ou le Traducteur).</p>
        ) : <>
        <header className={s.head}>
          {numbers ? <NumberBadge big />
            : collection && <ThemeIcon className={s.headIcon} src={`/img/vocab/${collection.icon}.png`} day={dayIconOf(collection.icon)} width={72} height={72} alt="" />}
          <div className={s.grow}>
            <p className={s.kicker}>{list ? "Ma liste" : collection.label}</p>
            {list && renaming ? (
              <form onSubmit={e => { e.preventDefault(); L.rename(list.id, e.target.name.value); setRenaming(false); }}>
                <input name="name" className={s.renameInput} defaultValue={list.name} autoFocus maxLength={40} onBlur={e => { L.rename(list.id, e.target.value); setRenaming(false); }} />
              </form>
            ) : (
              <h2 className={s.title}>{list ? list.name : collection.title}</h2>
            )}
            <p className={s.count}>{numbers ? NUMBERS.sub : <>{mots(words.length)}{collection?.sub ? ` · ${collection.sub}` : ""}</>}</p>
          </div>
          {list && !renaming && (
            <div className={s.listTools}>
              <button type="button" className={s.smallBtn} onClick={() => setRenaming(true)}>Renommer</button>
              {confirmDelete
                ? <button type="button" className={`${s.smallBtn} ${s.danger}`} onClick={() => { L.remove(list.id); choose("listes"); }}>Supprimer pour de bon ?</button>
                : <button type="button" className={s.smallBtn} onClick={() => setConfirmDelete(true)}>Supprimer</button>}
            </div>
          )}
        </header>

        {numbers && <div className={s.numbersWrap}><Nombres start={initialNumber} /></div>}

        {!numbers && <div className={s.toolbar}>
          <div className={s.modes} role="tablist" aria-label="Mode">
            {MODES.map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={mode === id} className={s.mode} onClick={() => setMode(id)}>{label}</button>
            ))}
          </div>
          {mode === "voir" && (
            <div className={s.prefs}>
              <button type="button" className="tog" aria-pressed={ipa === "toujours"} onClick={() => setIpa(ipa === "toujours" ? "survol" : "toujours")}>API toujours</button>
              <button type="button" className="tog" aria-pressed={hover === "on"} onClick={() => setHover(hover === "on" ? "off" : "on")}>Son au survol</button>
            </div>
          )}
        </div>}

        {list && <AddWord a1Words={A1_WORDS} onAdd={item => L.add(list.id, item)} inList={item => L.has(list.id, item)} />}

        {!numbers && mode === "voir" && (
          words.length === 0 ? (
            <div className={s.emptyList}>
              <Meli pose="liste" className={s.emptyMeli} />
              <p className={s.hint}>Cette liste est vide. Ajoute des mots ici, depuis une unité (bouton « ＋ Liste » dans la fiche d&apos;un mot) ou depuis le Dictionnaire.</p>
            </div>
          ) : sections.map((sec, n) => {
            const cards = sec.words.filter(w => w.img || w.icon);
            const rows = sec.words.filter(w => !(w.img || w.icon));
            return (
              <div key={sec.title + n} className={s.section}>
                {sec.title && sections.length > 1 && <h3 className={s.sectionTitle}>{sec.title}</h3>}
                {cards.length > 0 && (
                  <div className={s.cards}>
                    {/* the first cards are visible straight away: load their pictures first (better LCP) */}
                    {cards.map((w, i) => <WordCard key={itemKey(w)} item={w} status={status[itemKey(w)]} eager={n === 0 && i < 6} {...props} />)}
                  </div>
                )}
                {rows.length > 0 && (
                  <ul className={s.rows}>
                    {rows.map(w => <WordRow key={itemKey(w)} item={w} status={status[itemKey(w)]} {...props} />)}
                  </ul>
                )}
              </div>
            );
          })
        )}
        {!numbers && mode === "ecoute" && <Ecoute key={sel} words={words} />}
        {!numbers && mode === "cartes" && <Cartes key={sel} words={words} />}
        </>}
      </section>

      {open && (
        <WordPanel key={itemKey(open)} item={open} listId={list?.id} onClose={() => setOpenKey(null)}
                   onPrev={openIndex > 0 ? () => setOpenKey(itemKey(words[openIndex - 1])) : null}
                   onNext={openIndex < words.length - 1 ? () => setOpenKey(itemKey(words[openIndex + 1])) : null} />
      )}
    </div>
  );
}
