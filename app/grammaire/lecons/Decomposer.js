"use client";
/* Le Décomposer: one example sentence taken apart, right under its row.
   Each piece sits in its own block (role on top, word with its silent letters, IPA);
   a word that agrees shows its two halves (canadien | ne); a liaison shows between
   two blocks; arcs under the blocks link the subject to what agrees with it.
   Blocks are keyed by their text: when one changes, only that one pops in again.                                       */
import { useLayoutEffect, useRef, useState } from "react";
import Ipa from "@/components/Ipa";
import s from "./decomposer.module.css";

export default function Decomposer({ item }) {
  const box = useRef(null);
  const els = useRef([]);
  const [arcs, setArcs] = useState([]);
  const [wrapped, setWrapped] = useState(false);   // blocks on two lines (phone): the links become chips

  // measure the blocks, then draw one arc per agreement (below the blocks)
  useLayoutEffect(() => {
    const draw = () => {
      const b = box.current;
      if (!b) return;
      const r0 = b.getBoundingClientRect();
      const rs = els.current.slice(0, item.parts.length).map(el => el?.getBoundingClientRect()).filter(Boolean);
      const oneLine = rs.length > 0 && rs.every(r => Math.abs(r.top - rs[0].top) < 4);
      setWrapped(!oneLine);
      if (!oneLine) { setArcs([]); return; }
      const mid = i => { const r = els.current[i]?.getBoundingClientRect(); return r ? { x: r.left - r0.left + r.width / 2, y: r.bottom - r0.top } : null; };
      setArcs((item.agree || []).map((a, n) => {
        const p = mid(a.from), q = mid(a.to);
        if (!p || !q) return null;
        const y = Math.max(p.y, q.y) + 4, depth = 24 + n * 30;
        // the label sits just under the lowest point of its arc
        return { d: `M ${p.x} ${y} C ${p.x} ${y + depth * 1.33}, ${q.x} ${y + depth * 1.33}, ${q.x} ${y}`, lx: (p.x + q.x) / 2, ly: y + depth + 16, label: a.label };
      }).filter(Boolean));
    };
    draw();
    const late = setTimeout(draw, 600);           // again once the blocks have finished popping in
    const ro = new ResizeObserver(draw);
    ro.observe(box.current);
    return () => { ro.disconnect(); clearTimeout(late); };
  }, [item]);

  const depth = 24 + Math.max(0, (item.agree || []).length - 1) * 30;
  return (
    <div className={s.deco} aria-label={`Décomposition : ${item.fr}`}>
      <div ref={box} className={s.stage} style={{ paddingBottom: wrapped ? 0 : depth + 28 }}>
        <div className={s.blocks}>
          {item.parts.map((p, i) => [
            i > 0 && (item.links || []).some(l => l.after === i - 1) && (
              <span key={`link${i}`} className={s.liaison} title="liaison">‿<span>{item.links.find(l => l.after === i - 1).label}</span></span>
            ),
            <div key={`${p.role}:${p.t}`} ref={el => { els.current[i] = el; }} className={`${s.block} ${s["r_" + p.role] || ""}`}>
              <span className={s.role}>{p.label}</span>
              {p.split ? (
                <span className={s.word} lang="fr">
                  {p.split.map(([t, lab], j) => (
                    <span key={j} className={`${s.piece} ${j > 0 ? s.added : ""}`}>
                      <span>{t}</span><span className={s.pieceLab}>{lab}</span>
                    </span>
                  ))}
                </span>
              ) : p.letters ? (
                <span className={s.word} lang="fr">{p.letters.map((x, j) => <span key={j} className={x.silent ? s.silent : undefined}>{x.g}</span>)}</span>
              ) : <span className={s.word} lang="fr">{p.t}</span>}
              <span className={s.ipa}><Ipa text={p.ipa} /></span>
              {p.note && <span className={s.note}>{p.note}</span>}
            </div>,
          ])}
        </div>
        <svg className={s.arcs} aria-hidden="true">
          {arcs.map((a, i) => (
            <g key={i}>
              <path d={a.d} className={s.arc} style={{ animationDelay: `${300 + i * 150}ms` }} />
              <text x={a.lx} y={a.ly} className={s.arcLab} textAnchor="middle">{a.label}</text>
            </g>
          ))}
        </svg>
        {/* the same links as text: chips when the blocks wrap (phone), read out otherwise */}
        <ul className={wrapped ? s.links : "sr"} aria-label="Accords">
          {(item.agree || []).map((a, i) => <li key={i} className={s.link}>{a.label}</li>)}
        </ul>
      </div>
      {item.heard && <p className={s.heard}><span aria-hidden="true">🔊 </span>{item.heard}</p>}
    </div>
  );
}
