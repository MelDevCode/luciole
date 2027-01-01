"use client";
/* <IpaText data={transcription} /> : an interactive transcription, drawn like
   Phonétique → Liaison → Le laboratoire, so the whole app speaks one language:
     - the sentence, with a clickable link between the words
       (‿ liaison · ⁀ enchaînement · "·" no link), coloured by kind;
     - the IPA line underneath, where the linking consonant sits IN the line
       and glows: le.z‿a.mi
   Click a word to see its sound and its silent letters, a link to switch it
   (and read the rule), a sound in the IPA to learn how to make it.

   data = what /api/ipa (lib/ipa/transcribe.js) returns. Use it anywhere.
   Props: silent (fade silent letters), traps (sounds Spanish speakers find
   hard), compact (smaller, no explanation card: for the translator),
   action (what to put at the end of each phrase, for a text of several lines
   or a very long one: action({ fr, ipa }) → a button, or nothing).

   The text keeps its lines and paragraphs, in French and in IPA.             */
import { Fragment, useMemo, useState } from "react";
import Link from "next/link";
import { speak } from "@/lib/voice";
import { PHONEMES, LINKS, splitPhonemes } from "@/lib/ipa/phonemes";
import { ipaLine } from "@/lib/ipa/liaison";
import { MAX_ITEM_CHARS } from "@/lib/vocab/items";
import s from "./IpaText.module.css";

const SRC = { dict: "Dictionnaire", forme: "Forme d'un mot du dictionnaire", expr: "Expression", nombre: "Nombre", regles: "Règles d'orthographe (mot inconnu du dictionnaire)" };
// the letter to write in front of the next word so the voice makes the liaison (like the laboratoire)
const SAY = { z: "z", t: "t", n: "n", ʁ: "r", p: "p", v: "v", k: "k" };

const defaultOn = link => (link?.type === "facult" ? link.on : !!link?.type && link.type !== "interdite");

/** The words, line by line: [{ from, to, gap }] (gap: a new paragraph starts here) */
function linesOf(words) {
  const lines = [];
  let from = 0;
  words.forEach((w, i) => {
    if (!w.br && i < words.length - 1) return;
    lines.push({ from, to: i, gap: from > 0 && words[from - 1].br === 2 });
    from = i + 1;
  });
  return lines;
}

const written = words => words.map(w => (w.lead ?? "") + w.t + (w.sep ?? "")).join("").trim();

/** The phrases you can save, by the index of their last word: one per line, or
    one per sentence when a line is too long for a list card.
    None for a short text on one line, or for a heading like [Refrain].        */
function phrasesOf(words, lines) {
  const out = {};
  if (lines.length === 1 && written(words).length <= MAX_ITEM_CHARS) return out;
  const add = (from, to) => {
    const part = words.slice(from, to + 1);
    const fr = written(part);
    if (fr.length <= MAX_ITEM_CHARS && !/^\[[^\]]*\]$/.test(fr)) out[to] = { fr, ipa: ipaLine(part) };
  };
  for (const { from, to } of lines) {
    if (written(words.slice(from, to + 1)).length <= MAX_ITEM_CHARS) { add(from, to); continue; }
    let start = from;
    for (let i = from; i <= to; i++) if (i === to || words[i].pause === "‖") { add(start, i); start = i + 1; }
  }
  return out;
}

/** IPA text → one span per sound (schwa faded, Spanish traps marked; clickable if onSound) */
function Sounds({ ipa, traps, onSound, selected }) {
  return splitPhonemes(ipa).map((p, k) => {
    const info = PHONEMES[p];
    if (!info) return <span key={k} className={p === "." ? s.dot : undefined}>{p}</span>;
    const cls = [s.ph, p === "ə" && s.schwa, traps && info.es && s.trap, selected === p && s.phOn].filter(Boolean).join(" ");
    return onSound
      ? <button key={k} type="button" className={cls} onClick={() => onSound(p)} title={info.name}>{p}</button>
      : <span key={k} className={cls}>{p}</span>;
  });
}

export default function IpaText({ data, silent = true, traps = false, compact = false, action = null }) {
  const words = useMemo(() => (data?.words ?? []).filter(w => !w.hidden), [data]);
  const lines = useMemo(() => linesOf(words), [words]);
  const phrases = useMemo(() => (action ? phrasesOf(words, lines) : {}), [action, words, lines]);
  const [on, setOn] = useState({});                 // links switched by hand: { index: true/false }
  const [sel, setSel] = useState(null);             // { kind: "word" | "link" | "sound", i, p }
  const [copied, setCopied] = useState(false);
  const [dataSeen, setDataSeen] = useState(data);
  if (data !== dataSeen) { setDataSeen(data); setOn({}); setSel(null); }   // a new text: start fresh

  if (!words.length) return null;
  const last = words.length - 1;
  const isOn = i => i < last && (on[i] ?? defaultOn(words[i].link));
  const pick = next => setSel(cur => (cur && cur.kind === next.kind && cur.i === next.i && cur.p === next.p ? null : next));

  function clickLink(i) {
    setOn(o => ({ ...o, [i]: !isOn(i) }));
    if (!compact) setSel({ kind: "link", i });
  }

  // one IPA line, as pieces: words' sounds and the glowing links between them
  const piecesOf = ({ from, to }) => words.slice(from, to + 1).flatMap((w, k) => {
    const i = from + k;
    const link = w.link;
    const linked = isOn(i) && link?.type;
    const sound = { ipa: linked ? link.prevLinked : (link?.prevAlone ?? w.ipa) };
    if (i === to) return [sound];
    if (linked) return [sound, { join: `.${link.c}${link.type === "enchain" ? "⁀" : "‿"}`, kind: link.type === "enchain" ? "enc" : link.type === "interdite" ? "bad" : "lz" }];
    return [sound, { join: w.pause ? ` ${w.pause} ` : " " }];
  });
  const ipaLines = lines.map(l => ({ ...l, pieces: piecesOf(l) }));
  const ipaText = ipaLines.map(l => `${l.gap ? "\n" : ""}/${l.pieces.map(p => p.ipa ?? p.join).join("").replace(/\.\./g, ".")}/`).join("\n");

  // what the voice reads: a liaison on → its consonant goes onto the next word ("nous zavons");
  // a compulsory one switched off → a short pause, so you hear the difference
  const speech = words.map((w, i) => {
    const prev = words[i - 1];
    const lk = prev?.link;
    const linkedFromPrev = i > 0 && isOn(i - 1) && lk && lk.type !== "enchain" && SAY[lk.c];
    const t = w.spelled || w.t;
    return (i > 0 && !isOn(i - 1) && lk?.type === "oblig" ? ", " : i > 0 ? " " : "") + (linkedFromPrev ? SAY[lk.c] + t.replace(/^[hH]/, "") : t) + (w.pause === "‖" ? "." : w.pause || w.br ? "," : "");
  }).join("");

  function copy() {
    navigator.clipboard?.writeText(ipaText);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }

  // one word of the sentence, with the link to the next one (and the phrase's button after its last word)
  const wordAt = (w, i) => {
    const link = w.link;
    const extra = phrases[i] && action(phrases[i]);
    return (
      <Fragment key={i}>
        <span className={s.wordWrap}>
          {w.lead && <span className={s.punct}>{w.lead.trim()}</span>}
          <button type="button" className={`${s.word} ${sel?.kind === "word" && sel.i === i ? s.on : ""}`}
                  onClick={() => (compact ? speak(w.spelled || w.t) : pick({ kind: "word", i }))} aria-label={`${w.t} : ${w.ipa}`}>
            {silent && w.parts
              ? <>{w.elided && w.elided.t}{w.parts.map((part, k) => <span key={k} className={part.p === "" ? s.mute : undefined}>{casing(w, part.g, k)}</span>)}</>
              : w.t}
          </button>
          {w.sep && w.sep !== "-" && w.sep.trim() && <span className={s.punct}>{w.sep.trim()}</span>}
          {i < last && !w.br && (link?.type
            ? (
              <button type="button" onClick={() => clickLink(i)}
                      className={`${s.link} ${s[link.type]} ${isOn(i) ? s.linkOn : ""}`}
                      aria-pressed={isOn(i)} aria-label={`${LINKS[link.type].label} entre « ${w.t} » et « ${words[i + 1].t} »`}>
                {isOn(i) ? (link.type === "enchain" ? "⁀" : "‿") : "·"}
              </button>
            )
            : <span className={w.sep === "-" ? s.hyphen : s.gap}>{w.sep === "-" ? "-" : ""}</span>)}
        </span>
        {extra && <span className={s.action}>{extra}</span>}
      </Fragment>
    );
  };

  return (
    <div className={`${s.wrap} ${compact ? s.compact : ""}`}>
      <p className={s.sentence} lang="fr">
        {lines.map(l => (
          <span key={l.from} className={`${s.line} ${l.gap ? s.para : ""}`}>
            {words.slice(l.from, l.to + 1).map((w, k) => wordAt(w, l.from + k))}
          </span>
        ))}
      </p>

      <p className={s.ipa} aria-live="polite">
        {ipaLines.map(l => (
          <span key={l.from} className={`${s.line} ${l.gap ? s.para : ""}`}>
            /{l.pieces.map((p, k) => (p.ipa !== undefined
              ? <span key={k}><Sounds ipa={p.ipa} traps={traps} onSound={compact ? null : ph => pick({ kind: "sound", p: ph })} selected={sel?.kind === "sound" ? sel.p : null} /></span>
              : <span key={k} className={p.kind ? s[p.kind] : undefined}>{p.join}</span>))}/
          </span>
        ))}
      </p>

      {!compact && (
        <div className={s.actions}>
          <button type="button" className={s.btn} onClick={() => speak(speech, { rate: 0.9 })}>Écouter</button>
          <button type="button" className={s.ghost} onClick={() => speak(speech, { rate: 0.6 })}>Lentement</button>
          <button type="button" className={s.ghost} onClick={copy}>{copied ? "Copié ✓" : "Copier l'API"}</button>
          {Object.keys(on).length > 0 && <button type="button" className={s.ghost} onClick={() => { setOn({}); setSel(null); }} title="Remettre les liaisons comme un Français les dirait">⟲ Prononciation correcte</button>}
        </div>
      )}

      {!compact && sel && <Detail sel={sel} words={words} isOn={isOn} clickLink={clickLink} pick={pick} traps={traps} />}
    </div>
  );
}

// keep the capital letter of the original word when we show it letter by letter
function casing(w, g, k) {
  const first = w.t.slice(w.elided?.t.length ?? 0)[0] ?? "";
  return k === 0 && first !== first.toLowerCase() ? g[0].toUpperCase() + g.slice(1) : g;
}

/* ---------- the explanation under the text ---------- */
function Detail({ sel, words, isOn, clickLink, pick, traps }) {
  if (sel.kind === "sound") return <SoundCard p={sel.p} />;
  const w = words[sel.i];

  if (sel.kind === "link") {
    const link = w.link, next = words[sel.i + 1], linked = isOn(sel.i);
    // like the laboratoire: tell you if the choice is right
    const verdict = link.type === "interdite" ? (linked ? "bad" : "ok")
      : link.type === "oblig" || link.type === "enchain" ? (linked ? "ok" : "warn") : "info";
    const say = {
      ok: link.type === "interdite" ? "Bien : pas de liaison ici." : "C'est juste.",
      bad: "Interdite : on ne la fait pas.",
      warn: link.type === "enchain" ? "Sans enchaînement, la phrase sonne hachée." : "Attention, elle est obligatoire.",
      info: linked ? "Liaison faite : registre plus soigné." : "Sans liaison : registre courant.",
    }[verdict];
    return (
      <div className={`${s.card} ${s["card_" + link.type]}`}>
        <p className={s.cardKind}>{LINKS[link.type].label}{link.c ? ` · [${link.c}]` : ""}</p>
        <p className={s.cardBig} lang="fr">{w.t} {linked ? (link.type === "enchain" ? "⁀" : "‿") : "·"} {next.t}</p>
        <p className={`${s.verdict} ${s[verdict]}`}>{say}</p>
        <p className={s.cardText}>{link.why}</p>
        <div className={s.cardActions}>
          <button type="button" className={s.btn} onClick={() => clickLink(sel.i)}>{linked ? "Couper le lien" : "Faire le lien"}</button>
          <Link className={s.more} href="/phonetique/liaison">Les règles de la liaison →</Link>
        </div>
      </div>
    );
  }

  return (
    <div className={s.card}>
      <p className={s.cardKind}>{SRC[w.src] ?? w.src}{w.src === "forme" && w.lemma && w.lemma !== w.t.toLowerCase() ? ` « ${w.lemma} »` : ""}</p>
      <p className={s.cardBig} lang="fr">{w.spelled ? `${w.t} · ${w.spelled}` : w.t}</p>
      <p className={s.cardIpa}>/<Sounds ipa={w.ipa} traps={traps} onSound={p => pick({ kind: "sound", p })} />/</p>
      {w.parts && (
        <div className={s.letters} aria-label="Lettres et sons">
          {[...(w.elided ? [{ g: w.elided.t, p: w.elided.ipa }] : []), ...w.parts].map((part, k) => (
            <span key={k} className={`${s.pair} ${part.p === "" ? s.pairMute : ""}`}>
              <b lang="fr">{part.g}</b>
              <span>{part.p || "muette"}</span>
            </span>
          ))}
        </div>
      )}
      {w.src === "regles" && <p className={s.cardText}>This word isn&apos;t in the dictionary: the transcription comes from the spelling rules, so double-check it.</p>}
      <div className={s.cardActions}>
        <button type="button" className={s.btn} onClick={() => speak(w.spelled || w.t)}>Écouter</button>
        <button type="button" className={s.ghost} onClick={() => speak(w.spelled || w.t, { rate: 0.6 })}>Lentement</button>
        {w.src !== "regles" && w.src !== "nombre" && (
          <Link className={s.more} href={`/dictionnaire?q=${encodeURIComponent(w.lemma || w.t)}`}>Dans le dictionnaire →</Link>
        )}
      </div>
    </div>
  );
}

function SoundCard({ p }) {
  const info = PHONEMES[p];
  if (!info) return null;
  return (
    <div className={s.card}>
      <p className={s.cardKind}>Le son [{p}] · {info.name}{info.es ? " · piège pour hispanophones" : ""}</p>
      <p className={s.cardText}>{info.en}</p>
      <div className={s.cardActions}>
        <button type="button" className={s.btn} onClick={() => speak(info.ex[0])}>Écouter « {info.ex[0]} » /{info.ex[1]}/</button>
        <Link className={s.more} href={info.page}>S&apos;entraîner →</Link>
      </div>
    </div>
  );
}
