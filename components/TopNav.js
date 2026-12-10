"use client";
/* The menu at the top of every page: ONE glass bar.
   Top row: the sections + the day/night button + the voice button.
   Second row (only in a section that has pages): those pages, the current one
   underlined. It replaces the old "Phonétique › Les voyelles" breadcrumb.

   <Link> changes page without reloading the whole site; usePathname() tells us
   where we are. Vocabulaire's pages are ?c=… views of the same URL, so they read
   the query string with useSearchParams() (see VocabPages below).           */
import { Suspense, useEffect, useRef } from "react";
import Link from "next/link";
import ThemeIcon from "@/components/ThemeIcon";
import { usePathname, useSearchParams } from "next/navigation";
import VoicePicker from "./VoicePicker";
import ThemeToggle from "./ThemeToggle";

export const SECTIONS = [
  { href: "/",             label: "Accueil",      icon: "/img/icons/luciole.png" },   // Luciole's firefly
  { href: "/phonetique",   label: "Phonétique",   icon: "/img/icons/phonetique.png", pages: [
    { href: "/phonetique/guide",            label: "Mon guide" },
    { href: "/phonetique/alphabet",         label: "L'alphabet" },
    { href: "/phonetique/voyelles",         label: "Les voyelles" },
    { href: "/phonetique/consonnes",        label: "Les consonnes" },
    { href: "/phonetique/lettre-au-son",    label: "De la lettre au son" },
    { href: "/phonetique/liaison",          label: "Liaison" },
    { href: "/phonetique/paires-minimales", label: "Paires minimales" },
    { href: "/phonetique/faux-amis",        label: "Faux amis" },
    { href: "/phonetique/transcription",    label: "Transcrire" },
  ] },
  { href: "/vocabulaire",  label: "Vocabulaire",  icon: "/img/icons/vocabulaire.png", vocab: true },
  { href: "/grammaire",    label: "Grammaire",    icon: "/img/icons/grammaire.png" },
  { href: "/dictionnaire", label: "Dictionnaire", icon: "/img/icons/dictionnaire.png" },
  { href: "/traduire",     label: "Traduire",     icon: "/img/icons/app/traduire.png" },
];

/* Vocabulaire's three views. Which one we're in depends on ?c=…
   u0, u1…  → a unit (Niveaux)    objets, nombres… → Thèmes    l:<id> or listes → Mes listes */
export const VOCAB_PAGES = [
  { group: "niveaux", label: "Niveaux",    c: "u0" },
  { group: "themes",  label: "Thèmes",     c: "objets" },
  { group: "listes",  label: "Mes listes", c: "listes" },
];
export const vocabGroup = c =>
  !c || /^u\d+$/.test(c) ? "niveaux" : c === "listes" || c.startsWith("l:") ? "listes" : "themes";

const isCurrent = (pathname, href) => (href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(href + "/"));

export default function TopNav() {
  const pathname = usePathname();
  const section = SECTIONS.find(s => s.href !== "/" && isCurrent(pathname, s.href));
  const nav = useRef(null);

  // On a phone the pages row scrolls sideways: bring the current page into view
  useEffect(() => {
    nav.current?.querySelector(".topnav-sub [aria-current='page']")
      ?.scrollIntoView({ block: "nearest", inline: "center" });
  }, [pathname]);

  return (
    <nav className="topnav" aria-label="Navigation" ref={nav}>
      <div className="topnav-top">
        <ul className="topnav-list">
          {SECTIONS.map(s => (
            <li key={s.href}>
              <Link href={s.href} className="topnav-item" title={s.label}
                    aria-current={isCurrent(pathname, s.href) ? "page" : undefined}>
                {/* SVGs are already sharp at any size: no need for Next.js to optimise them */}
                <ThemeIcon className="nav-ico" src={s.icon} width={48} height={48} alt="" />
                <span className="topnav-word">{s.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ThemeToggle />
        <VoicePicker />
      </div>

      {section?.pages && (
        <ul className="topnav-sub" aria-label={`Pages : ${section.label}`}>
          {section.pages.map(p => (
            <li key={p.href}>
              <Link href={p.href} className="topnav-subitem"
                    aria-current={isCurrent(pathname, p.href) ? "page" : undefined}>{p.label}</Link>
            </li>
          ))}
        </ul>
      )}

      {/* useSearchParams needs a Suspense boundary, so pages without it stay pre-rendered */}
      {section?.vocab && <Suspense fallback={null}><VocabPages /></Suspense>}
    </nav>
  );
}

function VocabPages() {
  const group = vocabGroup(useSearchParams().get("c"));
  return (
    <ul className="topnav-sub" aria-label="Pages : Vocabulaire">
      {VOCAB_PAGES.map(p => (
        <li key={p.group}>
          <Link href={`/vocabulaire?c=${p.c}`} className="topnav-subitem" scroll={false}
                aria-current={group === p.group ? "page" : undefined}>{p.label}</Link>
        </li>
      ))}
    </ul>
  );
}
