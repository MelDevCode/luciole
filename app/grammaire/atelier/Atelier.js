"use client";
/* L'Atelier: build a French sentence with your hands, like Tony Stark in his workshop.
   Every gesture IS the grammar (embodied learning: the movement mirrors the rule):
   - drag « ne … pas » onto the sentence: it splits and clamps around the verb
   - drag an adjective next to the noun: if you guess the wrong side, it slides across
   - slide the time puck along the timeline: past on the left, future on the right
   - drag a word into the lens: it comes apart (stem + ending, de + le, je → j')
   - throw a word off the bench to remove it; the ones French can't lose bounce back
   - fuse little words in the Laboratoire des fusions: de + le → du
   The English follows live, word by word: hover a French tile to see its match.
   Everything also works with clicks and the keyboard.                              */
import Link from "next/link";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import Ipa from "@/components/Ipa";
import { speak } from "@/lib/voice";
import { VERBS } from "../verbes";
import { lessonById } from "../lecons/data";

import {
  START, PRONOUNS, VERB_KEYS, TIMELINE, ADJ, adjsFor, nounOf, CONNECTORS, tilesOf, sentence, english, englishText,
  lessonFor, noteFor, REFUSE, removable, normalize, tenseAllowed, compsOf, compLabel, lensOf,
  ATOMS_A, ATOMS_B, fuse, FUSION_COUNT, FUSION_RESULTS, DEFIS, defiDone,
} from "./model";
import s from "./atelier.module.css";

const ROLE_NAME = { q: "question", subj: "sujet", neg: "négation", verb: "verbe", aux: "auxiliaire", de: "de", inf: "infinitif", pp: "participe", prep: "préposition", art: "article", artNeg: "article", comp: "complément", attr: "adjectif", adj: "adjectif", conn: "lien", clause: "suite" };
const VERB_LABEL = k => VERBS[k].inf[0];

/* the fusions you discovered (saved in the browser) */
const FKEY = "luciole.grammaire.fusions";
const fusSubscribe = cb => { window.addEventListener("luciole-fusions", cb); return () => window.removeEventListener("luciole-fusions", cb); };
const fusSnap = () => { try { return localStorage.getItem(FKEY) || "[]"; } catch { return "[]"; } };
function addFusion(r) {
  try {
    const all = JSON.parse(fusSnap());
    if (!all.includes(r)) localStorage.setItem(FKEY, JSON.stringify([...all, r]));
    window.dispatchEvent(new Event("luciole-fusions"));
  } catch { /* private mode */ }
}

export default function Atelier() {
  const [st, setSt] = useState(START);
  const [sel, setSel] = useState(null);           // tile key in the lens
  const [hot, setHot] = useState(null);           // hovered key (French ↔ English)
  const [toast, setToast] = useState(null);       // { text, tone } · read out to screen readers
  const [notice, setNotice] = useState(null);     // a rule or a refusal worth reading, shown in the lens
  const [shake, setShake] = useState(null);
  const [ipa, setIpa] = useState("");
  const [drag, setDrag] = useState(null);         // { item, x, y, moved, over }
  const [defiOn, setDefiOn] = useState(true);
  const [defi, setDefi] = useState(0);
  const [slots, setSlots] = useState([null, null]);
  const [fusion, setFusion] = useState(null);

  const tiles = useMemo(() => tilesOf(st), [st]);
  const text = sentence(tiles, st.q);
  const en = english(st);
  const found = JSON.parse(useSyncExternalStore(fusSubscribe, fusSnap, () => "[]"));
  const solved = defiOn && defiDone(st, DEFIS[defi]);
  /* every change goes through normalize(): what makes no sense is refused, with the reason */
  const set = patch => { const r = normalize(st, { ...st, ...patch }); setSt(r.st); if (r.msg) say(r.msg, "warn"); return !r.msg; };
  const toastN = useRef(0);
  const say = (t, tone = "info") => {
    toastN.current += 1; setToast({ text: t, tone, id: toastN.current });          // screen readers hear every move
    setNotice(tone === "info" ? null : { text: t, tone, id: toastN.current });     // the lens shows what's worth reading
  };

  /* IPA of the sentence (the engine on the server, debounced) */
  useEffect(() => {
    const ctrl = new AbortController();
    const t = setTimeout(() => {
      fetch("/api/ipa", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text: text.replace(/ \?$/, "") }), signal: ctrl.signal })
        .then(r => r.json()).then(d => setIpa(d.ipa || "")).catch(() => {});
    }, 250);
    return () => { clearTimeout(t); ctrl.abort(); };
  }, [text]);

  /* FLIP: every tile glides from where it was (or from where you dropped it) */
  const els = useRef(new Map());
  const prev = useRef(new Map());
  const dropFrom = useRef(null);
  useLayoutEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const next = new Map();
    els.current.forEach((el, key) => {
      const r = el.getBoundingClientRect();
      next.set(key, r);
      if (reduce) return;
      const from = dropFrom.current?.key === key ? { left: dropFrom.current.x - r.width / 2, top: dropFrom.current.y - r.height / 2 } : prev.current.get(key);
      if (from) {
        const dx = from.left - r.left, dy = from.top - r.top;
        if (Math.abs(dx) > 1 || Math.abs(dy) > 1) el.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], { duration: dropFrom.current?.key === key ? 650 : 420, easing: "cubic-bezier(.3, 1.3, .5, 1)" });
      } else el.animate([{ transform: "scale(.4)", opacity: 0 }, { transform: "none", opacity: 1 }], { duration: 380, easing: "cubic-bezier(.3, 1.4, .5, 1)" });
    });
    prev.current = next;
    dropFrom.current = null;
  }, [tiles]);
  /* toolbelt rows are one line: mark the ones that continue past the edge (a fade shows there's more) */
  const beltRef = useRef(null);
  useEffect(() => {
    const rows = [...(beltRef.current?.querySelectorAll(":scope > div") || [])];
    const mark = r => { r.dataset.more = r.scrollLeft + r.clientWidth < r.scrollWidth - 2 ? "1" : ""; };
    const offs = rows.map(r => { const h = () => mark(r); mark(r); r.addEventListener("scroll", h, { passive: true }); return () => r.removeEventListener("scroll", h); });
    const ro = new ResizeObserver(() => rows.forEach(mark));
    if (beltRef.current) ro.observe(beltRef.current);
    return () => { ro.disconnect(); offs.forEach(f => f()); };
  }, [st.verb, st.comp]);
  const lensRef = useRef(null);
  const showLens = key => {      // open the lens on that piece (a drop in the lens)
    setSel(key); setNotice(null);
    if (window.innerWidth < 900) requestAnimationFrame(() => lensRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };
  const openLens = key => {      // a click opens the lens on that piece; a second click on the same piece closes it
    if (sel === key && !notice) { setSel(null); return; }   // (with a message on top, the click brings the piece back instead)
    setSel(key); setNotice(null);
    if (window.innerWidth < 900) requestAnimationFrame(() => lensRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" }));
  };
  const tileRef = key => el => { if (el) els.current.set(key, el); else els.current.delete(key); };

  /* ── what each tool does (drop, or click) ── */
  function apply(item, at) {
    const [kind, id] = item.split(":");
    if (kind === "pron") {
      const fem = id === "elle" || id === "elles" ? true : id === "il" || id === "ils" ? false : st.fem;
      if (set({ person: id, fem })) say(`Subject → ${id}. Watch the verb ending change with it.`);
    } else if (kind === "verb") {
      if (id === st.verb) return;
      if (set({ verb: id })) say(`Verb → ${VERB_LABEL(id)}. Its complements are in the toolbelt.`);
    } else if (kind === "comp") {
      if (set({ comp: id })) say(`Complément → ${compLabel(st.verb, id)}.`);
    } else if (kind === "neg") {
      if (st.neg) return say("Already negative: throw ne or pas off the bench to remove it.");
      if (set({ neg: true })) say("ne … pas clamps around the CONJUGATED verb. Look what happens to un / une / du.", "good");
    } else if (kind === "q") {
      if (set({ q: id, conn: null })) say(id === "estce" ? "est-ce que at the front: a yes/no question, nothing else moves." : "Same words, the voice goes up ↗: the everyday question.", "good");
    } else if (kind === "adj") {
      const A = ADJ[id];
      const noun = els.current.get("comp");
      if (at && noun) {
        const r = noun.getBoundingClientRect();
        const guessed = at.x < r.left + r.width / 2 ? "before" : "after";
        dropFrom.current = { key: "adj", x: at.x, y: at.y };
        set({ adj: id });
        if (guessed === A.pos) say(`Bien placé ! « ${A.m} » goes ${A.pos === "before" ? "BEFORE" : "AFTER"} the noun.`, "good");
        else say(A.pos === "before" ? `Almost: « ${A.m} » is one of the short ones (beau, petit, grand, nouveau, vieux) that go BEFORE the noun.` : `Almost: like most adjectives, « ${A.m} » goes AFTER the noun.`, "warn");
      } else { set({ adj: id }); say(`« ${A.m} » goes ${A.pos === "before" ? "before" : "after"} the noun. Next time, drag it: guess the side!`); }
    } else if (kind === "conn") {
      if (set({ conn: id, q: "none" })) say(`${CONNECTORS[id].fr}: ${CONNECTORS[id].en}.${st.q !== "none" ? " The question left: we link two statements." : " A second idea joins the first."}`, "good");
    }
  }

  function remove(key) {
    if (!removable(key)) { setShake(key); setTimeout(() => setShake(null), 450); return say(REFUSE[key] || "This one stays.", "warn"); }
    const patch = key === "ne" || key === "pas" ? { neg: false } : key === "q" ? { q: "none" } : key === "adj" ? { adj: null } : { conn: null };
    const clean = set(patch);
    if (sel === key || ((key === "ne" || key === "pas") && (sel === "ne" || sel === "pas"))) setSel(null);
    if (clean) say("Retiré.");
  }

  /* ── pointer dragging (works with mouse, pen and touch) ── */
  function startDrag(e, item, onClick) {
    if (e.button !== undefined && e.button !== 0) return;
    const x0 = e.clientX, y0 = e.clientY;
    let moved = false;
    const move = ev => {
      if (!moved && Math.hypot(ev.clientX - x0, ev.clientY - y0) < 6) return;
      moved = true;
      const zone = document.elementFromPoint(ev.clientX, ev.clientY)?.closest("[data-drop]")?.dataset.drop || null;
      setDrag({ item, x: ev.clientX, y: ev.clientY, over: zone });
    };
    const stop = () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", cancel);
      setDrag(null);
    };
    const cancel = () => stop();   // the browser took the pointer (scroll, native drag…): forget this drag, change nothing
    const up = ev => {
      stop();
      if (!moved) return onClick?.();
      const zone = document.elementFromPoint(ev.clientX, ev.clientY)?.closest("[data-drop]")?.dataset.drop || null;
      drop(item, zone, { x: ev.clientX, y: ev.clientY });
    };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", cancel);
  }

  function drop(item, zone, at) {
    if (item.startsWith("tile:")) {
      const key = item.slice(5);
      if (zone === "lens") return showLens(key);
      if (zone === "bench") return;
      return remove(key);
    }
    if (item.startsWith("lens:")) { if (zone !== "lens") setSel(null); return; }   // dragged out of the lens: it closes
    if (item.startsWith("atom:")) {
      const [, side, w] = item.split(":");
      if (zone === "slotA" || zone === "slotB") putAtom(zone === "slotA" ? 0 : 1, w, side);
      return;
    }
    if (zone === "bench" || zone === "lens") apply(item, zone === "bench" ? at : null);
  }

  /* ── fusions ── */
  function putAtom(i, w) {
    const next = [...slots]; next[i] = w; setSlots(next);
    if (next[0] && next[1]) {
      const f = fuse(next[0], next[1]);
      setFusion(f);
      if (f.ok) { addFusion(f.r); speak(f.r); }
    } else setFusion(null);
  }
  const clickAtom = w => (ATOMS_A.includes(w) && !slots[0] ? putAtom(0, w) : putAtom(slots[0] ? 1 : 0, w));

  const selTile = tiles.find(t => t.key === sel);
  const lens = selTile ? lensOf(selTile, st) : null;
  const exp = selTile ? noteFor(selTile, st) : null;
  const lessonId = selTile ? lessonFor(selTile, st) : null;
  const lesson = lessonId && lessonById(lessonId);
  const adjs = adjsFor(st);
  const comps = compsOf(st.verb);
  const cats = [...new Set(comps.map(c => c.cat))];
  const tIndex = TIMELINE.findIndex(t => t.id === st.tense);

  /* the time puck */
  const track = useRef(null);
  function puckDrag(e) {
    const r = track.current.getBoundingClientRect();
    const at = x => Math.max(0, Math.min(TIMELINE.length - 1, Math.round(((x - r.left) / r.width) * (TIMELINE.length - 1))));
    const go = x => set({ tense: TIMELINE[at(x)].id });
    go(e.clientX);
    const move = ev => go(ev.clientX);
    const up = () => { window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
  }

  const chip = (item, label, extra = "", title) => (
    <button key={item} type="button" className={`${s.chip} ${extra}`} title={title}
            onPointerDown={e => startDrag(e, item, () => apply(item, null))}
            onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); apply(item, null); } }}>
      {label}
    </button>
  );

  return (
    <div className={s.wrap}>
      <header>
        <p className={s.kicker}>Grammaire · L&apos;Atelier</p>
        <h1 className={s.title}>L&apos;Atelier</h1>
        <p className={s.lede}>Take the sentence apart with your hands. Drag the parts onto the bench, slide time, throw words away, pull a word into the lens to see what it&apos;s made of. Every move is a rule.</p>
      </header>

      {defiOn && (
        <section className={`${s.defi} ${solved ? s.defiDone : ""}`} aria-live="polite">
          <span className={s.defiN}>Défi {defi + 1}/{DEFIS.length}</span>
          <span className={s.defiEn}>Build: <b>« {DEFIS[defi].en} »</b></span>
          {solved
            ? <button type="button" className={s.btn} onClick={() => setDefi((defi + 1) % DEFIS.length)}>✓ Réussi · défi suivant →</button>
            : <button type="button" className={s.ghost} onClick={() => setDefi((defi + 1) % DEFIS.length)}>Passer</button>}
          <button type="button" className={s.ghostSmall} onClick={() => setDefiOn(false)}>Masquer les défis</button>
        </section>
      )}
      {!defiOn && <button type="button" className={s.ghostSmall} onClick={() => setDefiOn(true)}>🎯 Défis</button>}

      <div className={s.main}>
          {/* the bench */}
          <section data-drop="bench" className={`${s.bench} ${drag && !drag.item.startsWith("atom") ? (drag.over === "bench" ? s.benchHot : s.benchArmed) : ""}`} aria-label="L'établi">
            <div className={s.grid} aria-hidden="true" />
            <div className={s.corner}>
              <button type="button" className={s.iconBtn} onClick={() => speak(text.replace(/ \?$/, " ?"))} aria-label="Écouter la phrase" title="Écouter">🔊</button>
              <button type="button" className={s.ghostSmall} onClick={() => { setSt(START); setSel(null); say("Établi remis à zéro."); }}>Recommencer</button>
            </div>
            <p className={s.benchHint}>{drag?.item.startsWith("tile:") ? (removable(drag.item.slice(5)) ? "Lâche hors de l'établi pour retirer · dans la lentille pour agrandir" : "Ce bloc est obligatoire : essaie de le jeter…") : "l'établi"}</p>
            <div className={s.tiles}>
              {tiles.map((t, ti) => (
                <button key={t.key} ref={tileRef(t.key)} type="button" data-key={t.key}
                        className={`${s.tile} ${s["r_" + t.role] || ""} ${hot === t.key ? s.hot : ""} ${sel === t.key ? s.selected : ""} ${shake === t.key ? s.shake : ""}`}
                        onPointerDown={e => startDrag(e, `tile:${t.key}`, () => openLens(t.key))}
                        onKeyDown={e => {
                          if (e.key === "Delete" || e.key === "Backspace") { e.preventDefault(); remove(t.key); }
                          if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openLens(t.key); }
                          if (e.key === "Escape") setSel(null);
                        }}
                        onMouseEnter={() => setHot(t.key)} onMouseLeave={() => setHot(null)}
                        onFocus={() => setHot(t.key)} onBlur={() => setHot(null)}>
                  <span className={s.tRole} aria-hidden="true">{ROLE_NAME[t.role] || t.role}</span>
                  <span className={s.tWord}>{t.t}{ti === tiles.length - 1 && <span className={s.punctIn} aria-hidden="true">{st.q === "none" ? "." : "\u202f?"}</span>}</span>
                </button>
              ))}
            </div>
            <div className={s.readout}>
              <p className={s.ipa}>{ipa ? <Ipa text={ipa} /> : " "}{st.q === "into" && <span className={s.rise} title="la voix monte"> ↗</span>}</p>
              <p className={s.en} data-en={englishText(st)}>
                <span className="sr">English: {englishText(st)}</span>
                {en.map((w, i) => (
                  <span key={i} aria-hidden="true">
                    {i > 0 && w.t !== "," && " "}
                    <span className={`${s.enW} ${hot && hot === w.key ? s.enHot : ""} ${(hot === "ne" || hot === "pas") && w.key === "ne" ? s.enHot : ""}`}
                          onMouseEnter={() => setHot(w.key)} onMouseLeave={() => setHot(null)}>{i === 0 ? w.t.charAt(0).toUpperCase() + w.t.slice(1) : w.t}</span>
                  </span>
                ))}
                <span aria-hidden="true">{st.q !== "none" ? "?" : "."}</span>
              </p>
              <p className="sr" role="status" key={toast?.id}>{toast?.text}</p>
              {/* the lens: a drawer under the sentence */}
              <div ref={lensRef} data-drop="lens" onKeyDown={e => { if (e.key === "Escape") { setSel(null); setNotice(null); } }} className={`${s.lens} ${selTile || notice ? s.lensOpen : ""} ${drag?.item.startsWith("tile:") ? (drag.over === "lens" ? s.lensHot : s.lensArmed) : ""}`}>
                {notice && (
                  <div className={`${s.notice} ${s["n_" + notice.tone]}`} key={notice.id}>
                    <p>{notice.tone === "warn" ? "⚠ " : "✦ "}{notice.text}</p>
                    {!selTile && <button type="button" className={s.lensClose} onClick={() => setNotice(null)} aria-label="Fermer la lentille">✕</button>}
                  </div>
                )}
                {!selTile ? (!notice &&
                  <p className={s.lensEmpty}>🔍 <b>La lentille</b> · glisse un bloc ici (ou clique dessus) pour le regarder de près</p>
                ) : (
                  <div className={s.lensIn} key={sel + selTile.t}>
                    <div className={s.lensHead}>
                      <p className={s.lensRole}>🔍 {ROLE_NAME[selTile.role] || selTile.role}</p>
                      <button type="button" className={s.lensClose} onClick={() => { setSel(null); setNotice(null); }} aria-label="Fermer la lentille">✕</button>
                    </div>
                    <div className={s.lensBody}>
                    <div className={s.parts} onPointerDown={e => startDrag(e, `lens:${sel}`)} onDragStart={e => e.preventDefault()} title="Glisse hors de la lentille pour la fermer">
                      {lens.parts.map((p, i) => (
                        <span key={i} className={`${s.part} ${s["p_" + p.k] || ""}`} style={{ animationDelay: `${i * 90}ms` }}>
                          <span className={s.partT}>{p.t}</span>{p.label && <span className={s.partL}>{p.label}</span>}
                        </span>
                      ))}
                    </div>
                    <div className={s.lensCopy}>
                      {lens.text && <p className={s.lensText}>{lens.text}</p>}
                      {exp?.text && <p className={s.lensText}><b>{exp.title}.</b> {exp.text}</p>}
                      <div className={s.lensBtns}>
                        {lesson && <Link className={s.lessonLink} href={`/grammaire/lecons/${lesson.id}`}>Leçon : {lesson.title} →</Link>}
                        {removable(selTile.key) && <button type="button" className={s.ghostSmall} onClick={() => remove(selTile.key)}>Retirer ce bloc</button>}
                      </div>
                    </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </section>

          {/* the timeline */}
          <section className={s.timeSec} aria-label="Le temps">
            <p className={s.toolLabel}>Le temps · glisse le curseur <span className={s.soft}>(passé ← → futur)</span></p>
            <div ref={track} className={s.track} onPointerDown={puckDrag}
                 role="slider" tabIndex={0} aria-label="Temps du verbe" aria-valuemin={0} aria-valuemax={TIMELINE.length - 1} aria-valuenow={tIndex} aria-valuetext={TIMELINE[tIndex].label}
                 onKeyDown={e => {
                   const dir = e.key === "ArrowLeft" || e.key === "ArrowDown" ? -1 : e.key === "ArrowRight" || e.key === "ArrowUp" ? 1 : 0;
                   if (!dir) return;
                   e.preventDefault();
                   // jump over the stops this sentence refuses; if there's nowhere to go, the nearest one explains why
                   let i = tIndex + dir;
                   while (i >= 0 && i < TIMELINE.length && !tenseAllowed(st, TIMELINE[i].id)) i += dir;
                   const near = TIMELINE[Math.max(0, Math.min(TIMELINE.length - 1, tIndex + dir))].id;
                   set({ tense: i >= 0 && i < TIMELINE.length ? TIMELINE[i].id : near });
                 }}>
              <div className={s.rail} aria-hidden="true" />
              {TIMELINE.map((t, i) => (
                <div key={t.id} className={`${s.stop} ${i === tIndex ? s.stopOn : ""} ${!tenseAllowed(st, t.id) ? s.stopOff : ""}`} style={{ left: `${(i / (TIMELINE.length - 1)) * 100}%` }} aria-hidden="true">
                  <span className={s.stopDot} />
                  <span className={s.stopCue}>{t.cue}</span>
                  <span className={s.stopName}>{t.label}</span>
                </div>
              ))}
              <div className={s.puck} style={{ left: `${(tIndex / (TIMELINE.length - 1)) * 100}%` }} aria-hidden="true" />
            </div>
          </section>
          {/* the toolbelt */}
          <section ref={beltRef} className={s.belt} aria-label="Les outils">
            <div className={s.row}><p className={s.toolLabel}>Modules</p>
              {chip("neg:1", <><b>ne</b> … <b>pas</b></>, s.cNeg, "Négation")}
              {chip("q:estce", "est-ce que ?", s.cQ, "Question avec est-ce que")}
              {chip("q:into", "↗ intonation", s.cQ, "Question par l'intonation")}
            </div>
            <div className={s.row}><p className={s.toolLabel}>Liens</p>{Object.entries(CONNECTORS).map(([k, c]) => chip(`conn:${k}`, c.fr, `${s.cConn} ${st.conn === k ? s.chipOn : ""}`))}</div>
            <div className={s.row}><p className={s.toolLabel}>Sujets</p>{PRONOUNS.map(p => chip(`pron:${p}`, p, `${s.cSubj} ${st.person === p ? s.chipOn : ""}`))}</div>
            <div className={s.row}><p className={s.toolLabel}>Verbes</p>{VERB_KEYS.map(v => chip(`verb:${v}`, VERB_LABEL(v), `${s.cVerb} ${st.verb === v ? s.chipOn : ""}`))}</div>
            <div className={s.row}><p className={s.toolLabel}>{st.verb === "etre" ? "Adjectifs" : "Compléments"}</p>
              {cats.map(cat => (
                <span key={cat} className={s.compGroup}>
                  {cats.length > 1 && <span className={s.compCat} aria-hidden="true">{cat}</span>}
                  {comps.filter(c => c.cat === cat).map(c => chip(`comp:${c.id}`, compLabel(st.verb, c.id), `${c.attr ? s.cAdj : s.cComp} ${st.comp === c.id ? s.chipOn : ""}`))}
                </span>
              ))}
            </div>
            {adjs.length > 0 && (
              <div className={s.row}><p className={s.toolLabel}>Adjectifs</p>
                {adjs.map(a => chip(`adj:${a}`, ADJ[a].m, `${s.cAdj} ${st.adj === a ? s.chipOn : ""}`, `Glisse « ${ADJ[a].m} » AVANT ou APRÈS « ${nounOf(st)} »`))}
              </div>
            )}
                      </section>


      </div>

      {/* le laboratoire des fusions */}
      <section className={s.lab} aria-labelledby="lab-h">
        <h2 id="lab-h" className={s.labTitle}>Le laboratoire des fusions</h2>
        <p className={s.lede}>Some little words fuse into a new element (de + le → du); others refuse. Drag one word into each chamber, or click them.</p>
        <div className={s.labGrid}>
          <div className={s.atoms}>
            <div className={s.row}>{ATOMS_A.map(w => <button key={"a" + w} type="button" className={`${s.atom} ${s.atomA}`} onPointerDown={e => startDrag(e, `atom:a:${w}`, () => clickAtom(w))} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); clickAtom(w); } }}>{w}</button>)}</div>
            <div className={s.row}>{ATOMS_B.map(w => <button key={"b" + w} type="button" className={`${s.atom} ${s.atomB}`} onPointerDown={e => startDrag(e, `atom:b:${w}`, () => putAtom(slots[0] ? 1 : 0, w))} onKeyDown={e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); putAtom(slots[0] ? 1 : 0, w); } }}>{w}</button>)}</div>
          </div>
          <div className={s.reactor}>
            <div data-drop="slotA" className={`${s.slot} ${drag?.over === "slotA" ? s.slotHot : ""}`}>{slots[0] || "?"}</div>
            <span className={s.plus} aria-hidden="true">+</span>
            <div data-drop="slotB" className={`${s.slot} ${drag?.over === "slotB" ? s.slotHot : ""}`}>{slots[1] || "?"}</div>
            <span className={s.plus} aria-hidden="true">→</span>
            <div className={`${s.result} ${fusion ? (fusion.ok ? s.resOk : s.resNo) : ""}`} key={slots.join("+")} aria-live="polite">
              {fusion ? (fusion.ok ? <><span className={s.resT}>{fusion.r}</span><span className={s.resIpa}><Ipa text={fusion.ipa} /></span></> : <span className={s.resT}>✕</span>) : "…"}
            </div>
            <button type="button" className={s.ghostSmall} onClick={() => { setSlots([null, null]); setFusion(null); }}>Vider</button>
          </div>
          {fusion && <p className={s.labWhy}>{fusion.why}</p>}
          <div>
            <p className={s.toolLabel}>Tableau des éléments · {found.length}/{FUSION_COUNT}</p>
            <div className={s.table}>
              {FUSION_RESULTS.map(r => <span key={r} className={`${s.cell} ${found.includes(r) ? s.cellOn : ""}`}>{found.includes(r) ? r : "?"}</span>)}
            </div>
          </div>
        </div>
      </section>

      {drag && (
        <div className={s.ghostTile} style={{ left: drag.x, top: drag.y }} aria-hidden="true">
          {drag.item.startsWith("tile:") || drag.item.startsWith("lens:") ? tiles.find(t => t.key === drag.item.slice(5))?.t
            : drag.item.startsWith("atom:") ? drag.item.split(":")[2]
            : drag.item.startsWith("adj:") ? ADJ[drag.item.slice(4)].m
            : drag.item.startsWith("verb:") ? VERB_LABEL(drag.item.slice(5))
            : drag.item.startsWith("comp:") ? compLabel(st.verb, drag.item.slice(5))
            : drag.item.startsWith("conn:") ? CONNECTORS[drag.item.slice(5)].fr
            : drag.item === "neg:1" ? "ne … pas" : drag.item === "q:estce" ? "est-ce que" : drag.item === "q:into" ? "↗" : drag.item.split(":")[1]}
        </div>
      )}
    </div>
  );
}
