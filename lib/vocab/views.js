/* Luciole · which view of /vocabulaire a ?c=… value means.
   A plain module (no "use client"), so BOTH the server (page.js, for the title)
   and the browser (TopNav, Vocabulaire.js) can call it. A function exported
   from a "use client" file can't be called on the server: there it is only a
   reference to browser code.
     u0, u1… or nothing → Niveaux    l:<id> or listes → Mes listes    else → a theme */
export const vocabGroup = c =>
  !c || /^u\d+$/.test(c) ? "niveaux" : c === "listes" || c.startsWith("l:") ? "listes" : "themes";

/** Like vocabGroup, but Les nombres is its own page in the menu */
export const vocabView = c => (c === "nombres" ? "nombres" : vocabGroup(c));
