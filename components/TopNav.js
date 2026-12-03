"use client";
/* The menu at the top of every page. It lives in ONE place (like nav.js did),
   but now Next.js handles it: <Link> changes page without reloading the whole
   site, and usePathname() tells us which section we're in.                   */
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import VoicePicker from "./VoicePicker";

export const SECTIONS = [
  { href: "/",             label: "Accueil",      icon: "/img/luciole.svg" },   // Luciole's firefly
  { href: "/phonetique",   label: "Phonétique",   icon: "/img/icons/phonetique.png" },
  { href: "/vocabulaire",  label: "Vocabulaire",  icon: "/img/icons/vocabulaire.png" },
  { href: "/grammaire",    label: "Grammaire",    icon: "/img/icons/grammaire.png" },
  { href: "/dictionnaire", label: "Dictionnaire", icon: "/img/icons/dictionnaire.png" },
  { href: "/traduire",     label: "Traduire",     icon: "/img/icons/app/traduire.png" },
];

export default function TopNav() {
  const pathname = usePathname();
  // "/phonetique/voyelles" still highlights Phonétique
  const isCurrent = href => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav className="topnav" aria-label="Sections">
      {SECTIONS.map(s => (
        <Link key={s.href} href={s.href} aria-current={isCurrent(s.href) ? "page" : undefined}>
          {/* SVGs are already sharp at any size: no need for Next.js to optimise them */}
          <Image className="nav-ico" src={s.icon} width={24} height={24} alt="" unoptimized={s.icon.endsWith(".svg")} />
          <span>{s.label}</span>
        </Link>
      ))}
      <VoicePicker />
    </nav>
  );
}
