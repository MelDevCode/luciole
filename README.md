# Luciole ✨

My personal French notebook, built around **sound**: every word and sentence comes
with its IPA (with ‿ liaison and ⁀ enchaînement marks) and can be heard with a
natural voice. Heure bleue design: twilight sky, fireflies, glowing mushrooms and
Méli the jellyfish.

Built with **Next.js 16** (App Router, JavaScript) and plain CSS.
Successor of *Petit Dico* (`../petit-dictionary`), which is being moved here page by page.

## Run it

```bash
npm install      # first time only (or after pulling new dependencies)
npm run dev      # http://localhost:3000   (Ctrl+C to stop)
npm run lint     # check the code with ESLint
```

## Project structure

```
app/                  ← pages (each folder = a URL)
  layout.js           ← wraps every page: fonts, global CSS, sky ambience
  page.js             ← Accueil  →  /
  not-found.js        ← any page that doesn't exist (yet)
  globals.css         ← Heure bleue styles (colours = CSS variables in :root)
  icon.svg            ← the firefly favicon
components/           ← reusable pieces of UI
  PageShell.js        ← page column + menu
  TopNav.js           ← the menu (sections list lives here)
  VoicePicker.js      ← 🗣️ choose the French voice
  Ambiance.js         ← stars, hills, mushrooms   ·  Fireflies.js
  Meli.js             ← <Meli pose="lecture" />
  Ipa.js              ← <Ipa text="vu.z‿a.ve" /> with liaison colours
  TodayLine.js        ← today's date in French + IPA
  QuoteBubble.js      ← quote of the day (hover = English)
lib/                  ← plain JavaScript helpers (no UI)
  voice.js            ← pick a natural voice, speak()
  frenchDate.js       ← numbers and dates in IPA
  quotes.js           ← the quotes
  useIsClient.js      ← true once the page runs in the browser
public/img/           ← images (served from /img/...)
```

## Server vs Client Components (quick reminder)

- By default a component is a **Server Component**: rendered to HTML, no JavaScript sent.
- Add `"use client"` at the top when it needs the browser: state (`useState`),
  clicks, `localStorage`, `speechSynthesis`, today's date…

## Roadmap

1. ✅ Shell + Accueil
2. Phonétique (+ Voyelles), Vocabulaire, Grammaire
3. Dictionnaire (search, autocomplete, conjugation, history)
4. Backend: `app/api/translate/route.js` + DeepL key in `.env.local` (never committed)
5. IPA for any sentence with eSpeak NG
6. Mon carnet (save searches)
