/* /grammaire/lecons · every grammar lesson, by room */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import { LESSONS, ROOMS } from "./data";
import ARevoir from "./ARevoir";
import Faite from "./Faite";
import s from "./lecons.module.css";

export const metadata = { title: "Grammaire · Les leçons" };

export default function Page() {
  return (
    <PageShell wide>
      <nav className={s.crumbs} aria-label="Fil d'Ariane"><Link href="/grammaire">Grammaire</Link> › Les leçons</nav>
      <header className={s.head}>
        <p className={s.kicker}>Grammaire · A1</p>
        <h1 className={s.title}>Les leçons</h1>
        <p className={`${s.gist} ${s.gistWide}`}>{LESSONS.length} points of grammar in six rooms. Each lesson: the rule, what you hear, the trap, examples, and a recall that comes back at the right time.</p>
      </header>
      <ARevoir />
      {ROOMS.map(r => (
        <section key={r.id} id={r.id} className={s.room} style={{ "--room": r.color }} aria-labelledby={`h-${r.id}`}>
          <h2 id={`h-${r.id}`} className={s.roomTitle}>{r.title} <span className={s.roomEn}>{r.en}</span></h2>
          <ul className={s.grid}>
            {LESSONS.filter(l => l.room === r.id).sort((a, b) => a.unit - b.unit).map(l => (
              <li key={l.id}>
                <Link href={`/grammaire/lecons/${l.id}`} className={s.tile}>
                  <span className={s.tileUnit}>U{l.unit}</span>
                  <span className={s.tileTitle}>{l.title}</span>
                  <Faite id={l.id} className={s.tileDone} />
                  <span className={s.tileGist}>{l.gist}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </PageShell>
  );
}
