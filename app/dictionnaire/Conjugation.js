"use client";
/* One conjugation table (one tense): written form (with ‿ liaison, j' élision,
   faded silent letters, (e) agreement), what you say in IPA, click a row to
   hear it, ↑ ↓ to move, "Tout écouter" for all the persons in a row.
   forms = 6 × [written, ipa] or null (a verb like falloir only has "il").
   The two toggles (Liaisons, Lettres muettes) are remembered.              */
import { Fragment, useMemo, useRef, useState } from "react";
import { speak, stopSpeech } from "@/lib/voice";
import { useStored } from "@/lib/useStored";

const PRONOUNS = [
  { p: "je", ipa: "ʒə" }, { p: "tu", ipa: "ty" }, { p: "il", ipa: "il" },
  { p: "nous", ipa: "nu" }, { p: "vous", ipa: "vu" }, { p: "ils", ipa: "il" },
];
const VOWEL_START = /^(\[h\])?[aeiouyâêîôûéèœ]/i;   // vowel or h muet
const plainForm = w => w.replace(/\([^)]*\)/g, "").replace(/[[\]]/g, "");

// "aim[ent]" → aim<span class="silent">ent</span>   ·   "allé(e)s" → allé<span class="agree">(e)</span>s
export function WithSilent({ form }) {
  return form.split(/(\[[^\]]+\]|\([^)]*\))/).filter(Boolean).map((part, i) =>
    part.startsWith("[") ? <span key={i} className="silent">{part.slice(1, -1)}</span>
      : part.startsWith("(") ? <span key={i} className="agree">{part}</span>
      : <Fragment key={i}>{part}</Fragment>
  );
}

export function rowFor(form, vipa, n) {
  const pr = PRONOUNS[n];
  const vowel = VOWEL_START.test(form);
  if (pr.p === "je" && vowel) {
    return { written: <><span className="el">j&apos;</span><WithSilent form={form} /></>, spoken: <>ʒ{vipa}</>, say: `j'${plainForm(form)}` };
  }
  if ((pr.p === "nous" || pr.p === "vous" || pr.p === "ils") && vowel) {
    // liaison ON: nous‿aimons /nu.z‿ɛ.mɔ̃/   OFF: nous aimons /nu zɛ.mɔ̃/
    return {
      written: <>{pr.p}<span className="lz lz-on">‿</span><span className="lz-off"> </span><WithSilent form={form} /></>,
      spoken: <>{pr.ipa}<span className="lz lz-on">.z‿</span><span className="lz-off"> z</span>{vipa}</>,
      say: `${pr.p} ${plainForm(form)}`,
    };
  }
  return { written: <>{pr.p} <WithSilent form={form} /></>, spoken: <>{pr.ipa} {vipa}</>, say: `${pr.p} ${plainForm(form)}` };
}

export default function Conjugation({ forms, title = "présent", children }) {
  const [prefsRaw, setPrefsRaw] = useStored("luciole.conjPrefs", "{}");
  const prefs = useMemo(() => { try { return JSON.parse(prefsRaw); } catch { return {}; } }, [prefsRaw]);
  const [current, setCurrent] = useState(null);
  const [playing, setPlaying] = useState(null);
  const [all, setAll] = useState(false);
  const run = useRef(0);
  const rowRefs = useRef([]);

  const rows = forms
    .map((f, n) => f && { ...rowFor(f[0], f[1], n), same: forms.some((o, k) => o && k !== n && o[1] === f[1]) })
    .filter(Boolean);
  const toggle = cls => setPrefsRaw(JSON.stringify({ ...prefs, [cls]: !prefs[cls] }));

  async function sayRow(n) {
    const id = ++run.current;
    setAll(false);
    setCurrent(n);
    setPlaying(n);
    await speak(rows[n].say);
    if (run.current === id) setPlaying(null);
  }

  async function playAll() {
    const id = ++run.current;
    if (all) { stopSpeech(); setAll(false); setPlaying(null); return; }   // second click = stop
    setAll(true);
    for (let n = 0; n < rows.length; n++) {
      setCurrent(n);
      setPlaying(n);
      await speak(rows[n].say);
      if (run.current !== id) return;
      await new Promise(r => setTimeout(r, 250));      // small pause between persons
    }
    setPlaying(null);
    setAll(false);
  }

  function onKey(e, n) {
    const next = e.key === "ArrowDown" ? n + 1 : e.key === "ArrowUp" ? n - 1 : null;
    if (next === null || next < 0 || next >= rows.length) return;
    e.preventDefault();
    rowRefs.current[next]?.focus();
    sayRow(next);
  }

  const cls = ["conj", prefs["no-lz"] && "no-lz", prefs["no-sil"] && "no-sil"].filter(Boolean).join(" ");

  return (
    <section className={cls} aria-label={`Conjugaison : ${title}`}>
      <div className="conj-band">
        <span>📖 {title}</span>
        <span className="toggles">
          <button className="tog" type="button" aria-pressed={!prefs["no-lz"]} onClick={() => toggle("no-lz")}>Liaisons</button>
          <button className="tog" type="button" aria-pressed={!prefs["no-sil"]} onClick={() => toggle("no-sil")}>Lettres muettes</button>
          <button className="play-all" type="button" aria-pressed={all} onClick={playAll}>{all ? "■ Arrêter" : "▶ Tout écouter"}</button>
        </span>
      </div>
      <div className="conj-head"><span>On écrit</span><span>On dit</span><span /></div>
      <div className="conj-rows">
        {rows.map((r, n) => (
          <button key={n} type="button" ref={el => { rowRefs.current[n] = el; }}
                  className={`conj-row ${r.same ? "same" : ""} ${playing === n ? "playing" : ""}`}
                  aria-current={current === n}
                  onClick={() => sayRow(n)} onKeyDown={e => onKey(e, n)}>
            {/* screen readers get r.say ("je vais"): the coloured spans would be read as "jevais" */}
            <span className="cw" aria-hidden="true">{r.written}</span>
            <span className="ci" aria-hidden="true">/{r.spoken}/</span>
            <span className="spk" aria-hidden="true">🔊</span>
            <span className="sr">{`${r.say}, écouter`}</span>
          </button>
        ))}
      </div>
      <div className="conj-legend">
        <span><b className="lz">‿</b> liaison</span>
        <span><b className="el">j&apos;</b> élision</span>
        <span><span className="silent">ent</span> lettre muette</span>
        <span><span className="same-sw" />même son</span>
      </div>
      {children}
    </section>
  );
}
