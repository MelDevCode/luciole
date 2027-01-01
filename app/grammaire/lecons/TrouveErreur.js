"use client";
/* « Trouve l'erreur »: three broken sentences per lesson (from the Circuit's Mode Panne).
   The sentence is a row of blocks with ONE error. Fix it with one gesture: drag a spare
   piece onto the wrong block, slide a piece or a block between two blocks, or drag the
   intruder down into the tray. A right drop snaps in, glows and is read aloud; a wrong
   one flies back and says whether you found the right spot. Each fixed sentence lights
   a firefly; three lit = the lesson is « faite » (faites.js).
   Mouse, touch and pen: pointer events (a ghost block follows the finger).
   Keyboard and taps: pick a block (Enter / tap), then its new place (a block, a ＋, the tray).
   Sentences: erreurs.js · logic: trouve.js                                               */
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Ipa from "@/components/Ipa";
import { speak } from "@/lib/voice";
import { tokens, isPunct, sep, join, cap, same, diagnose, apply, arrange } from "./trouve";
import { markFaite, useFaite } from "./faites";
import s from "./erreur.module.css";

const reduced = () => typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
const keyOf = t => (t ? (t.kind === "tile" ? `tile:${t.id}` : t.kind === "gap" ? `gap:${t.k}` : "tray") : null);

function fresh(item, n) {
  return {
    line: tokens(item.bad).map((t, i) => ({ id: `l${i}`, t, p: isPunct(t) })),
    tray: arrange(item.pieces || [], n).map((t, i) => ({ id: `p${i}`, t: t.replace(/_/g, " ") })),
    misses: 0, solved: false, shown: false, fixedId: null, outId: null, msg: null, hit: false,
  };
}

/* "why" with its [IPA] set in the IPA font */
const withIpa = text => text.split(/(\[[^\]]+\])/).map((p, i) => (p.startsWith("[") ? <span key={i} className={s.ip}>{p}</span> : p));

/* a sentence as text, one block marked (before: struck out · after: highlighted) */
function Marked({ ts, at, caretAt, cls }) {
  return ts.map((t, i) => (
    <span key={i}>
      {sep(ts, i)}
      {caretAt === i && <span className={s.caret} aria-label="(mot manquant)">‸</span>}
      {at === i ? <span className={cls}>{i === 0 ? cap(t) : t}</span> : i === 0 ? cap(t) : t}
    </span>
  ));
}

export default function TrouveErreur({ id, items }) {
  const [n, setN] = useState(0);
  const [fixed, setFixed] = useState(() => items.map(() => false));
  const [b, setB] = useState(() => fresh(items[0], 0));
  const [picked, setPicked] = useState(null);       // keyboard / tap: the block in hand
  const [dragging, setDragging] = useState(null);   // pointer: { id, t, w, h, tray }
  const [over, setOver] = useState(null);           // the drop target under the pointer (key)
  const [ipa, setIpa] = useState("");
  const [finished, setFinished] = useState(false);
  const faite = useFaite(id);

  const item = items[n];
  const bad = useMemo(() => tokens(item.bad), [item]);
  const good = useMemo(() => tokens(item.good), [item]);
  const diag = useMemo(() => diagnose(bad, good), [bad, good]);
  const spotId = diag && diag.kind !== "insert" ? `l${diag.i}` : null;

  const box = useRef(null), ghost = useRef(null), nextBtn = useRef(null);
  const drag = useRef(null), swallow = useRef(false);
  const els = useRef(new Map());
  const setEl = key => el => { if (el) els.current.set(key, el); else els.current.delete(key); };
  const inLine = tid => b.line.some(x => x.id === tid);
  const textOf = tid => [...b.line, ...b.tray].find(x => x.id === tid)?.t || "";

  // once fixed: hear it, get its IPA, hand the keyboard to « Phrase suivante »
  useEffect(() => {
    if (!b.solved) return;
    const text = join(good);
    speak(text);
    nextBtn.current?.focus({ preventScroll: true });
    const ctrl = new AbortController();
    fetch("/api/ipa", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ text }), signal: ctrl.signal })
      .then(r => r.json()).then(d => setIpa(d.ipa || "")).catch(() => {});
    return () => ctrl.abort();
  }, [b.solved, good]);

  // three fixed: the lesson is done
  const allFixed = fixed.every(Boolean);
  useEffect(() => { if (allFixed) markFaite(id); }, [allFixed, id]);

  /* ── one move, from a drop or a tap: "ok" | "miss" | "noop" ── */
  function attempt(tid, target) {
    if (b.solved) return "noop";
    const next = apply(b, tid, target);
    if (!next) return "noop";
    if (same(next.line.map(x => x.t), good)) {
      setB(x => ({ ...x, line: next.line, tray: next.tray, solved: true, fixedId: next.line.some(y => y.id === tid) ? tid : null, outId: next.out, msg: null }));
      setFixed(f => f.map((v, k) => v || k === n));
      return "ok";
    }
    // missed: did they at least find the spot?
    const onSpot = (target.kind === "tile" && target.id === spotId && diag.kind === "swap")
                || (target.kind === "gap" && diag.kind === "insert" && target.k === diag.i);
    const movedSpot = tid === spotId;
    const msg = onSpot ? "Bon endroit… mais pas la bonne pièce."
      : movedSpot && diag.kind === "remove" ? "C'est bien l'intrus ! Sors-le de la phrase : glisse-le dans les pièces."
      : movedSpot && diag.kind === "move" ? "C'est bien ce bloc qui n'est pas à sa place. Essaie ailleurs."
      : movedSpot && diag.kind === "swap" ? "C'est bien ce bloc qui cloche… mais il faut le remplacer : pose une pièce dessus."
      : "Pas là : cette partie de la phrase est juste.";
    setB(x => ({ ...x, misses: x.misses + 1, msg, hit: onSpot || movedSpot }));
    return "miss";
  }

  function shake(tid) {
    const el = els.current.get(tid);
    if (!el || reduced()) return;
    el.animate([{ transform: "translateX(0)" }, { transform: "translateX(-7px)" }, { transform: "translateX(6px)" }, { transform: "translateX(-3px)" }, { transform: "translateX(0)" }], { duration: 360, easing: "ease-out" });
  }

  /* ── keyboard and taps ── */
  function tapTile(x, where) {
    if (swallow.current || b.solved || x.p) return;
    if (!picked || where === "tray" && !inLine(picked)) { setPicked(picked === x.id ? null : x.id); return; }
    if (picked === x.id) { setPicked(null); return; }
    if (where === "tray") { setPicked(x.id); return; }            // a line block in hand, a tray block tapped: take that one instead
    const r = attempt(picked, { kind: "tile", id: x.id });
    if (r === "miss") shake(picked);
    setPicked(null);
  }
  function tapGap(k) {
    if (!picked) return;
    const r = attempt(picked, { kind: "gap", k });
    if (r === "miss") shake(picked);
    setPicked(null);
  }
  function tapTray() {
    if (!picked || !inLine(picked)) return;
    const r = attempt(picked, { kind: "tray" });
    if (r === "miss") shake(picked);
    setPicked(null);
  }

  /* ── pointer drag ── */
  function targetAt(x, y, tid) {
    const el = document.elementFromPoint(x, y)?.closest("[data-drop]");
    if (!el || !box.current?.contains(el)) return null;
    const [kind, v] = el.dataset.drop.split(":");
    if (kind === "tray") return inLine(tid) ? { kind: "tray" } : null;
    if (kind === "gap") return { kind: "gap", k: +v };
    if (v === tid) return null;
    // near the edges of a block = between two blocks; in the middle = onto it
    const k = +el.dataset.k, r = el.getBoundingClientRect(), rel = (x - r.left) / r.width;
    if (rel < 0.22) return { kind: "gap", k };
    if (rel > 0.78) return { kind: "gap", k: k + 1 };
    return { kind: "tile", id: v };
  }
  function place() {
    const d = drag.current, g = ghost.current;
    if (d && g) g.style.transform = `translate(${d.x - d.dx}px, ${d.y - d.dy}px) rotate(${d.tilt}deg) scale(1.06)`;
  }
  useLayoutEffect(place, [dragging]);

  // on a touch screen the ghost floats 44px above the finger, so you can see where it goes
  function down(e, x, where) {
    if (b.solved || x.p || (e.pointerType === "mouse" && e.button !== 0)) return;
    const r = e.currentTarget.getBoundingClientRect();
    drag.current = { id: x.id, t: e.currentTarget.textContent, where, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY,
                     dx: e.clientX - r.left, dy: e.clientY - r.top + (e.pointerType === "mouse" ? 0 : 44), r, on: false, pid: e.pointerId, el: e.currentTarget, tilt: 0 };
  }
  function move(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.pid) return;
    const px = d.x;
    d.x = e.clientX; d.y = e.clientY;
    if (!d.on) {
      if (Math.hypot(d.x - d.x0, d.y - d.y0) < 6) return;
      d.on = true;
      try { d.el.setPointerCapture(d.pid); } catch { /* already released */ }
      setPicked(null);
      setDragging({ id: d.id, t: d.t, w: d.r.width, h: d.r.height, tray: d.where === "tray" });
    }
    d.tilt = Math.max(-10, Math.min(10, d.tilt * 0.75 + (d.x - px) * 0.6));
    place();
    const k = keyOf(targetAt(d.x, d.y, d.id));
    setOver(o => (o === k ? o : k));
  }
  function up(e) {
    const d = drag.current;
    if (!d || e.pointerId !== d.pid) return;
    drag.current = null;
    if (!d.on) return;                                  // a tap: onClick handles it
    swallow.current = true;
    setTimeout(() => { swallow.current = false; }, 0);
    const tg = targetAt(d.x, d.y, d.id);
    setOver(null);
    const res = tg ? attempt(d.id, tg) : "noop";
    const g = ghost.current;
    if (res === "ok" || !g || reduced()) { setDragging(null); if (res === "miss") shake(d.id); return; }
    // fly back home
    const a = g.animate([{ transform: g.style.transform }, { transform: `translate(${d.r.left}px, ${d.r.top}px) rotate(0deg) scale(1)` }],
                        { duration: 300, easing: "cubic-bezier(.3,1.25,.5,1)", fill: "forwards" });
    a.onfinish = () => { setDragging(null); if (res === "miss") shake(d.id); };
  }
  function cancel() { drag.current = null; setDragging(null); setOver(null); }

  /* ── next, show, restart ── */
  function next() {
    if (n < items.length - 1) { setB(fresh(items[n + 1], n + 1)); setN(n + 1); }
    else setFinished(true);
    setIpa(""); setPicked(null);
    requestAnimationFrame(() => box.current?.querySelector("[data-first]")?.focus({ preventScroll: true }));
  }
  function show() {
    const L = good.map((t, i) => ({ id: `g${i}`, t, p: isPunct(t) }));
    const at = diag.kind === "move" ? diag.j : diag.kind === "remove" ? -1 : diag.i;
    setB(x => ({ ...x, line: L, solved: true, shown: true, fixedId: at >= 0 ? `g${at}` : null, msg: null }));
    setFixed(f => f.map((v, k) => v || k === n));
  }
  function restart() { setN(0); setB(fresh(items[0], 0)); setFixed(items.map(() => false)); setFinished(false); setIpa(""); }

  /* ── drawing ── */
  const handFromLine = (picked && inLine(picked)) || (dragging && !dragging.tray);
  const hinting = b.misses >= 2 && !b.solved;
  const firstBlock = b.line.findIndex(x => !x.p);

  const tile = (x, k, where) => {
    const isFixed = b.solved && x.id === b.fixedId;
    const cls = [s.tile, where === "tray" && s.spare, dragging?.id === x.id && s.lifted, over === `tile:${x.id}` && s.target,
                 hinting && x.id === spotId && s.hint, isFixed && s.fixedTile, where === "tray" && b.solved && x.id === b.outId && s.out].filter(Boolean).join(" ");
    const label = where === "line" && k === 0 ? cap(x.t) : x.t;
    if (b.solved) return <span key={x.id} className={cls} lang="fr">{label}{isFixed && <span className={s.sparks} aria-hidden="true">{[0, 1, 2, 3, 4, 5, 6, 7].map(i => <i key={i} style={{ "--a": `${i * 45 + 20}deg` }} />)}</span>}</span>;
    return (
      <button key={x.id} ref={setEl(x.id)} type="button" className={cls} lang="fr"
              data-drop={where === "line" ? `tile:${x.id}` : undefined} data-k={k} data-first={where === "line" && k === firstBlock ? "" : undefined}
              aria-pressed={picked === x.id}
              aria-label={picked && picked !== x.id && where === "line" ? `Échanger « ${textOf(picked)} » avec « ${x.t} »` : `« ${x.t} »${where === "tray" ? ", pièce de rechange" : ""}`}
              onPointerDown={e => down(e, x, where)} onPointerMove={move} onPointerUp={up} onPointerCancel={cancel}
              onClick={() => tapTile(x, where)}>
        {label}
      </button>
    );
  };

  const gap = k => {
    const nextTok = b.line[k], prevTok = b.line[k - 1];
    const tight = (prevTok && prevTok.t.endsWith("'")) || (nextTok?.p && /^[.,…]/.test(nextTok.t));
    if (b.solved) return <span key={`g${k}`} className={tight ? s.gapTight : s.gapRest} />;
    const cls = [s.gap, tight && s.gapTight, over === `gap:${k}` && s.gapOn, hinting && diag.kind === "insert" && diag.i === k && s.gapHint].filter(Boolean).join(" ");
    return (
      <button key={`g${k}`} type="button" className={cls} data-drop={`gap:${k}`} tabIndex={picked ? 0 : -1} aria-hidden={!picked || undefined}
              aria-label={`Poser « ${textOf(picked)} » ici${nextTok && !nextTok.p ? `, avant « ${nextTok.t} »` : ", à la fin"}`}
              onClick={() => tapGap(k)}>
        {picked && <span className={s.plus} aria-hidden="true">＋</span>}
      </button>
    );
  };

  const count = fixed.filter(Boolean).length;
  const markAt = diag.kind === "remove" ? -1 : diag.kind === "move" ? diag.j : diag.i;

  return (
    <section ref={box} className={s.box} aria-labelledby="trouve" onKeyDown={e => { if (e.key === "Escape") setPicked(null); }}>
      <div className={s.head}>
        <h2 id="trouve" className={s.title}>Trouve l&apos;erreur</h2>
        {faite && <span className={s.done}>✓ faite</span>}
        <div className={s.flies} role="img" aria-label={`${count} phrase${count > 1 ? "s" : ""} réparée${count > 1 ? "s" : ""} sur ${items.length}`}>
          {items.map((_, k) => <span key={k} className={s.fly} data-lit={fixed[k]} data-now={!finished && k === n} />)}
        </div>
        <p className={s.how}>One block in each sentence is wrong. <b>Drag</b> a piece onto it, slide a block into place, or pull the intruder down into the tray. No mouse? Tap or press Enter to pick up a block, then choose where it goes.</p>
      </div>

      {finished ? (
        <div className={s.finale} role="status">
          <p className={s.finTitle}><span className={s.finFlies} aria-hidden="true">✦ ✦ ✦</span> Leçon faite</p>
          <p>Les trois phrases sont réparées. Next: the <a href="#rappel">Rappel</a> below, new sentences on the same rule, coming back at the right time.</p>
          <button type="button" className={s.ghostBtn} onClick={restart}>↻ Recommencer</button>
        </div>
      ) : (
        <div className={`${s.bench} ${b.solved ? s.fixed : ""} ${dragging ? s.dragMode : picked ? s.tapMode : ""}`}>
          <p className={s.status}>{b.solved ? (b.shown ? "✓ Voici la correction" : "✓ Réparée !") : `⚠ Phrase ${n + 1} sur ${items.length} · une pièce cloche`}</p>
          {item.ctx && <p className={s.ctx} lang="fr">{item.ctx}</p>}
          {item.cue && !b.solved && <p className={s.cue}><span className={s.tag}>EN</span> {item.en}</p>}

          <div className={s.line} lang="fr">
            {b.line.map((x, k) => [gap(k), x.p ? <span key={x.id} className={s.punct}>{x.t}</span> : tile(x, k, "line")])}
            {!b.line[b.line.length - 1]?.p && gap(b.line.length)}
          </div>
          {item.reply && <p className={s.ctx} lang="fr">{item.reply}</p>}

          {!b.solved && (
            <div className={`${s.tray} ${handFromLine ? s.trayOpen : ""} ${over === "tray" ? s.trayOn : ""}`} data-drop="tray">
              <span className={s.trayLabel}>Pièces</span>
              {b.tray.map((x, k) => tile(x, k, "tray"))}
              {!b.tray.length && <span className={s.empty}>{handFromLine ? "" : "vide"}</span>}
              {picked && inLine(picked) && (
                <button type="button" className={s.trayBtn} onClick={tapTray}>↓ Sortir « {textOf(picked)} » de la phrase</button>
              )}
              {dragging && !dragging.tray && <span className={s.dropHere} aria-hidden="true">↓ lâche ici pour l&apos;enlever</span>}
            </div>
          )}

          <p className={`${s.msg} ${b.solved ? s.msgOff : ""} ${b.msg ? (b.hit ? s.msgNear : s.msgMiss) : ""}`} role="status" aria-live="polite">
            {b.solved ? "" : picked ? `« ${textOf(picked)} » en main : choisis un bloc à échanger, un ＋ pour l'insérer${inLine(picked) ? ", ou sors-le dans les pièces" : ""}. Échap pour annuler.`
              : b.msg ? `${b.msg}${hinting ? " Indice : regarde ce qui clignote." : ""}` : ""}
          </p>
          {!b.solved && b.misses >= 3 && <button type="button" className={s.ghostBtn} onClick={show}>Voir la correction</button>}

          {b.solved && (
            <div className={s.result}>
              <p className={s.before} lang="fr"><span className="sr">Avant : </span>
                <Marked ts={bad} at={diag.kind === "insert" ? -1 : diag.i} caretAt={diag.kind === "insert" ? diag.i : -1} cls={s.wrong} />
              </p>
              <div className={s.afterRow}>
                <p className={s.after} lang="fr"><span className="sr">Après : </span><Marked ts={good} at={markAt} cls={s.right} /></p>
                <button type="button" className={s.listen} onClick={() => speak(join(good))} aria-label="Écouter la phrase corrigée" title="Écouter">🔊</button>
              </div>
              {ipa && <p className={s.ipa}><Ipa text={ipa} /></p>}
              {!item.cue && <p className={s.en} lang="en"><span className={s.tag}>EN</span> {item.en}</p>}
              <p className={s.why}>{withIpa(item.why)}</p>
              <div className={s.actions}>
                <button ref={nextBtn} type="button" className={s.btn} onClick={next}>{n < items.length - 1 ? "Phrase suivante →" : "Terminer ✓"}</button>
              </div>
            </div>
          )}
        </div>
      )}

      {dragging && createPortal(
        <div ref={ghost} className={s.ghost} style={{ width: dragging.w, height: dragging.h }} aria-hidden="true" lang="fr">
          {dragging.t}
        </div>, document.body,
      )}
    </section>
  );
}
