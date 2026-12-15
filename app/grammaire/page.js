/* /grammaire · Grammaire: the lessons (the path) and L'Atelier (free practice) */
import Link from "next/link";
import PageShell from "@/components/PageShell";
import ThemeIcon from "@/components/ThemeIcon";
import { LESSONS, ROOMS } from "./lecons/data";
import s from "./index.module.css";

export const metadata = { title: "Grammaire" };

// for now two doors; the entrance becomes Continuer · L'Atelier · À revoir
const DOORS = [
  {
    href: "/grammaire/lecons", icon: "/img/icons/grammaire/lecons.png", name: "Les leçons", tag: `${LESSONS.length} leçons · ${ROOMS.length} salles`,
    pitch: "The lessons of Odyssée A1, units 1–8, in order: the rules with examples, what you hear, the trap for Spanish and English speakers, and a recall that comes back after 1, 3, 7, 21 days.",
    covers: ROOMS.map(r => r.title).join(" · "),
  },
  {
    href: "/grammaire/atelier", icon: "/img/icons/grammaire/atelier.png", name: "L'Atelier", tag: "La phrase à la main",
    pitch: "Build one sentence with your hands. Drag « ne … pas » and it clamps around the verb; drop an adjective and guess its side; slide time from past to future; throw words away (the ones French can't lose bounce back). The English follows live, word by word. Plus a fusion lab: de + le → du.",
    covers: "Every move opens its lesson · 8 défis · laboratoire des fusions",
  },
];

export default function Page() {
  return (
    <PageShell wide>
      <p className={s.kicker}>Grammaire · A1</p>
      <h1 className={s.title}>Grammaire</h1>
      <p className={s.lede}>One sentence you take apart with your hands, real lessons behind every piece, and recalls that come back at the right time. See the research behind it in the Carnet.</p>
      <ul className={s.grid}>
        {DOORS.map(p => (
          <li key={p.href}>
            <Link href={p.href} className={s.card}>
              <ThemeIcon className={s.icon} src={p.icon} width={256} height={256} alt="" />
              <span className={s.tag}>{p.tag}</span>
              <span className={s.name}>{p.name}</span>
              <span className={s.pitch}>{p.pitch}</span>
              <span className={s.covers}>{p.covers}</span>
              <span className={s.go}>Entrer →</span>
            </Link>
          </li>
        ))}
      </ul>
    </PageShell>
  );
}
