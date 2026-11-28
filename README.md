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
  phonetique/
    page.js           ← /phonetique (topic tiles)
    guide/            ← /phonetique/guide  (Mon guide: printable summary of every rule)
    lettre-au-son/    ← /phonetique/lettre-au-son (hub of 4 topics)
      [sujet]/page.js   dynamic route: /groupes, /accents, /lettres-muettes, /consonnes-finales
      rules.module.css
    alphabet/         ← /phonetique/alphabet (26 letters + spelling)
    consonnes/        ← /phonetique/consonnes (articulation map + voiced/unvoiced pairs)
    voyelles/         ← /phonetique/voyelles
      page.js           the page layout (Server Component)
      VowelCard.js      one vowel card (Client Component: clicks + audio)
      PairButton.js     one word of a minimal pair
      voyelles.module.css  styles for this page only (CSS Module)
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
  WordChip.js         ← clickable example: word · IPA · meaning (+ audio)
  TodayLine.js        ← today's date in French + IPA
  QuoteBubble.js      ← quote of the day (hover = English)
lib/                  ← plain JavaScript helpers (no UI)
  voice.js            ← pick a natural voice, speak()
  frenchDate.js       ← numbers and dates in IPA
  quotes.js           ← the quotes
  vowels.js           ← vowel cards data + their native recordings
  audio.js            ← playWord(): recording if any, else the voice
  phonetics/
    lettreAuSon.js    ← ALL spelling → sound rules (pages + guide read from here)
    alphabet.js       ← letters, accents, symbols + spell()
    consonnes.js      ← tricky consonants, voiced/unvoiced pairs, the map
    audio.js          ← native recordings for their examples
  useIsClient.js      ← true once the page runs in the browser
public/img/           ← images (served from /img/...)
```

## Server vs Client Components (quick reminder)

- By default a component is a **Server Component**: rendered to HTML, no JavaScript sent.
- Add `"use client"` at the top when it needs the browser: state (`useState`),
  clicks, `localStorage`, `speechSynthesis`, today's date…

## Roadmap

1. ✅ Shell + Accueil
2. ✅ Phonétique: Voyelles, De la lettre au son (4 topics), Mon guide
   · then L'alphabet and Les consonnes
   · next in Phonétique: Liaison & enchaînement, Paires minimales
3. Vocabulaire, Grammaire
4. Dictionnaire (search, autocomplete, conjugation, history)
5. Backend: `app/api/translate/route.js` + DeepL key in `.env.local` (never committed)
6. IPA for any sentence with eSpeak NG
7. Mon carnet (save searches)

## Backlog (ideas for later)

- Redesign the two Luciole firefly icons: `app/icon.svg` (browser tab) and
  `public/img/luciole.svg` (Accueil in the menu), and make them match
- Accueil icon in the painterly style of the icon set (optional)

## Adding a phonetics rule

Open `lib/phonetics/lettreAuSon.js`, copy a rule inside the right topic and edit it.
It appears on the topic page AND in Mon guide. Example words use *asterisks*
around the letters the rule is about: `"m*ai*son"`.
