"use client";
/* « À réviser aujourd'hui »: the lessons whose recall is due (saved in the browser) */
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { loadRappels, isDue } from "./rappels";
import { lessonById } from "./data";
import s from "./lecons.module.css";

const subscribe = () => () => {};
const snap = () => JSON.stringify(loadRappels());

export default function ARevoir() {
  const raw = useSyncExternalStore(subscribe, snap, () => "{}");
  const all = JSON.parse(raw);
  const due = Object.entries(all).filter(([, r]) => isDue(r)).map(([id]) => lessonById(id)).filter(Boolean);
  const count = Object.keys(all).length;
  if (!count) return <p className={s.dueNone}>Open a lesson and do its recall: it will come back here when it&apos;s time to review it.</p>;
  return (
    <section className={s.due} aria-label="À réviser">
      <p className={s.dueTitle}>{due.length ? `À réviser aujourd'hui · ${due.length}` : "Rien à réviser aujourd'hui ✓"}</p>
      {due.length > 0 && <ul className={s.dueList}>{due.map(l => <li key={l.id}><Link href={`/grammaire/lecons/${l.id}#rappel`}>{l.title}</Link></li>)}</ul>}
      <p className={s.dueNote}>{count} leçon{count > 1 ? "s" : ""} en mémoire.</p>
    </section>
  );
}
