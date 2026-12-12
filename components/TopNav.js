"use client";
/* The menu at the top of every page: ONE glass bar.
   Top row: the four areas, named after what you DO, not after linguistics:
     Accueil · Apprendre · Outils · Mon carnet   (+ day/night and voice buttons)
   Second row: where you can go from here, the current page underlined:
     in Apprendre → the rooms (Les sons, Les mots…) or the pages of the room you're in
     in Outils / Mon carnet → their pages.

   <Link> changes page without reloading the whole site; usePathname() tells us
   where we are. Vocabulaire's views are ?c=… on the same URL (and "Mes listes"
   lives there but belongs to Mon carnet), so we also read the query string with
   useSearchParams(), inside a Suspense boundary (see the bottom of the file). */
import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import ThemeIcon from "@/components/ThemeIcon";
import { usePathname, useSearchParams } from "next/navigation";
import VoicePicker from "./VoicePicker";
import ThemeToggle from "./ThemeToggle";
import { vocabGroup, vocabView } from "@/lib/vocab/views";

/* ---------- the map of the app ---------- */
export const SONS = [
  { href: "/phonetique/guide",            label: "Mon guide" },
  { href: "/phonetique/alphabet",         label: "L'alphabet" },
  { href: "/phonetique/voyelles",         label: "Les voyelles" },
  { href: "/phonetique/consonnes",        label: "Les consonnes" },
  { href: "/phonetique/lettre-au-son",    label: "De la lettre au son" },
  { href: "/phonetique/liaison",          label: "Liaison" },
  { href: "/phonetique/ecrit-oral",       label: "Écrit et oral" },
  { href: "/phonetique/paires-minimales", label: "Paires minimales" },
];
// Les mots: ?c=… views of /vocabulaire, plus Faux amis (its own page)
export const MOTS = [
  { href: "/vocabulaire?c=u0",      label: "Niveaux",    view: "niveaux" },
  { href: "/vocabulaire?c=objets",  label: "Thèmes",     view: "themes" },
  { href: "/vocabulaire?c=nombres", label: "Les nombres", view: "nombres" },
  { href: "/vocabulaire/faux-amis", label: "Faux amis" },
];
export const OUTILS = [
  { href: "/dictionnaire", label: "Dictionnaire" },
  { href: "/traduire",     label: "Traduire" },
  { href: "/transcrire",   label: "Transcrire" },
];
export const CARNET = [
  { href: "/vocabulaire?c=listes", label: "Mes listes", view: "listes" },
  { href: "/carnet/traductions",   label: "Mes traductions" },
  { href: "/carnet/a-revoir",      label: "À revoir" },
];

export const AREAS = [
  { id: "accueil",   href: "/",          label: "Accueil",    icon: "/img/icons/luciole.png" },
  { id: "apprendre", href: "/apprendre", label: "Apprendre",  icon: "/img/icons/app/apprendre.png" },
  { id: "outils",    href: "/outils",    label: "Outils",     icon: "/img/icons/app/outils.png" },
  { id: "carnet",    href: "/carnet",    label: "Mon carnet", icon: "/img/icons/phonetique/guide.png" },   // the book with the moon (also Mon guide's)
];


const under = (pathname, href) => pathname === href || pathname.startsWith(href + "/");

/** Where are we? → { area, sub: [{ href, label, current, room? }] } */
export function whereAmI(pathname, c) {
  const mark = list => list.map(p => ({
    ...p, current: p.view ? pathname === "/vocabulaire" && vocabView(c) === p.view : under(pathname, p.href),
  }));
  if (pathname === "/") return { area: "accueil", sub: [] };
  if (pathname === "/vocabulaire" && vocabGroup(c) === "listes") return { area: "carnet", sub: mark(CARNET) };
  if (under(pathname, "/carnet")) return { area: "carnet", sub: mark(CARNET) };
  if (OUTILS.some(p => under(pathname, p.href)) || pathname === "/outils") return { area: "outils", sub: mark(OUTILS) };
  if (under(pathname, "/phonetique")) {
    return { area: "apprendre", sub: [{ href: "/phonetique", label: "Les sons", room: true, current: pathname === "/phonetique" }, ...mark(SONS)] };
  }
  if (under(pathname, "/vocabulaire")) {
    // "Les mots" has no hub page of its own: the room name leads to its first view
    return { area: "apprendre", sub: [{ href: "/vocabulaire", label: "Les mots", room: true, current: false }, ...mark(MOTS)] };
  }
  // the Apprendre hub (and anything else): its rooms
  return { area: "apprendre", sub: [
    { href: "/phonetique", label: "Les sons", current: false },
    { href: "/vocabulaire", label: "Les mots", current: false },
  ] };
}

/* ---------- the bar ---------- */
function Bar({ pathname, c }) {
  const { area, sub } = whereAmI(pathname, c);
  const nav = useRef(null);

  // On a phone the pages row scrolls sideways: bring the current page into view
  useEffect(() => {
    nav.current?.querySelector(".topnav-sub [aria-current='page']")
      ?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname, c]);

  const areaLabel = AREAS.find(a => a.id === area)?.label;
  return (
    <nav className="topnav" aria-label="Navigation" ref={nav}>
      <div className="topnav-top">
        <ul className="topnav-list">
          {AREAS.map(a => (
            <li key={a.id}>
              <Link href={a.href} className="topnav-item" title={a.label}
                    aria-current={a.id === area ? (pathname === a.href ? "page" : "true") : undefined}>
                <ThemeIcon className="nav-ico" src={a.icon} width={48} height={48} alt="" />
                <span className="topnav-word">{a.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        <VoicePicker />
      </div>

      {sub.length > 0 && (
        <ul className="topnav-sub" aria-label={`Pages : ${areaLabel}`}>
          {sub.map(p => (
            <li key={p.href} className={p.room ? "topnav-room" : undefined}>
              <Link href={p.href} className="topnav-subitem" scroll={!p.view}
                    aria-current={p.current ? "page" : undefined}>{p.label}</Link>
            </li>
          ))}
        </ul>
      )}
    </nav>
  );
}

function BarWithQuery() {
  return <Bar pathname={usePathname()} c={useSearchParams().get("c")} />;
}

export default function TopNav() {
  const pathname = usePathname();
  // useSearchParams needs a Suspense boundary, so the pages stay pre-rendered:
  // the fallback is the same bar, worked out from the path alone.
  return (
    <Suspense fallback={<Bar pathname={pathname} c={null} />}>
      <BarWithQuery />
    </Suspense>
  );
}
