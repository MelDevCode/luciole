# Luciole ✨

**A personal French notebook built around sound.** Every word comes with its IPA
(with ‿ liaison and ⁀ enchaînement marks) and can be heard with a natural voice.
I'm learning French in Ottawa as a Spanish and English speaker; Luciole focuses on
exactly what sounds different for me.

![Luciole: Accueil, with today's date in IPA and Méli's quote of the day](docs/screenshots/accueil.png)

| L'alphabet: spell any name or e-mail | Les consonnes: articulation map + voiced/unvoiced pairs |
|---|---|
| ![L'alphabet](docs/screenshots/alphabet.png) | ![Les consonnes](docs/screenshots/consonnes.png) |

## Features

- **Accueil**: today's date written in French *and* in IPA (with the six/dix/huit rules), and a quote of the day; hover to see the English
- **Phonétique**
  - **Les voyelles**: 16 vowels and 3 semivowels with mouth illustrations, native recordings and minimal pairs
  - **Les consonnes**: a map of French consonants from the lips to the throat; the sounds that are tricky for Spanish and English speakers glow, and each voiced/unvoiced pair shows a vibrating-throat indicator
  - **L'alphabet**: the 26 letters with IPA; type any name or e-mail and hear it spelled, letters and accents lighting up as they're said (*double esse*, *a accent aigu*, *arobase*…)
  - **De la lettre au son**: 27 spelling → sound rules (letter groups, accents, silent letters, CaReFuL), with clickable examples
  - **Mon guide**: every rule summarised on one printable page
- **Voices**: picks the most natural French voice in the browser (Edge's *Natural* voices work best), with a menu to choose your own
- **Heure bleue design**: twilight sky, fireflies, glowing mushrooms and Méli the jellyfish

## Tech

- **Next.js 16** (App Router) · **React 19** · JavaScript
- Plain CSS: global design tokens (CSS variables) + **CSS Modules** per page
- Server Components by default; Client Components only where the browser is needed (audio, today's date, interactions)
- **Web Speech API** for voices; native recordings from Wikimedia Commons where available
- Dynamic routes with `generateStaticParams`, `next/font`, `next/image`, print styles, customizable `<select>`
- ESLint (Next.js core-web-vitals)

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
    liaison/          ← /phonetique/liaison (three lights + Labo)
    paires-minimales/ ← /phonetique/paires-minimales (listening quiz)
    voyelles/         ← /phonetique/voyelles
      page.js           the page layout (Server Component)
      VowelCard.js      one vowel card (Client Component: clicks + audio)
      PairButton.js     one word of a minimal pair
      voyelles.module.css  styles for this page only (CSS Module)
  dictionnaire/       ← /dictionnaire
    page.js             Server Component: title, Méli, word count
    Dictionnaire.js     search box, suggestions, history (Client Component)
    ResultCard.js       the result: IPA, meanings, audio, link to the conjugation
    Conjugation.js      one tense table with liaison / silent letters
    conjugaison/[verbe]/ ← /dictionnaire/conjugaison/aimer (dynamic route, 7,000 verbs)
      ConjugationTabs.js  Présent · Passé composé · Imparfait · Futur (+ futur proche)
  api/dictionnaire/
    route.js          ← Route Handler: GET /api/dictionnaire?q=pomme  (JSON)
  vocabulaire/        ← /vocabulaire (?c=u3 a unit, ?c=l:<id> one of my lists)
    Vocabulaire.js      collections + words (Voir · Écoute · Cartes)
    WordCard.js         picture card (words that can be drawn) and list row (the others)
    WordPanel.js        the word's panel: IPA, sound, sentence, Je sais / À revoir, note
    Practice.js         Écoute (listen and pick) and Cartes (flashcards)
    AddWord.js          add a word to a list (A1 words + the whole dictionary)
    nombres/            the "Les nombres" theme: any number in words + IPA, pieces,
                        liaison before a noun, tips, grid 0–100 (Fredoka font)
  not-found.js        ← any page that doesn't exist (yet)
  globals.css         ← Heure bleue styles (colours = CSS variables in :root)
  icon.svg            ← the firefly favicon
components/           ← reusable pieces of UI
  PageShell.js        ← page column + menu
  TopNav.js           ← the menu (sections list lives here)
  VoicePicker.js      ← choose the French voice
  Ambiance.js         ← stars, hills, mushrooms   ·  Fireflies.js
  Meli.js             ← <Meli pose="lecture" />
  Ipa.js              ← <Ipa text="vu.z‿a.ve" /> with liaison colours
  WordChip.js         ← clickable example: word · IPA · meaning (+ audio)
  TodayLine.js        ← today's date in French + IPA
  QuoteBubble.js      ← quote of the day (hover = English)
  AddToList.js        ← "＋ Liste" button (Vocabulaire and Dictionnaire)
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
  dictionnaire/
    engine.js         ← search + suggestions (server only: reads data/dict.json)
    fold.js           ← "Fenêtre" → "fenetre" (shared by server and browser)
    tenses.js         ← tense names, groups, avoir/être tables (server + browser)
    format.js · words.js
  vocab/
    data.js           ← the A1 words, by unit (one word per line)
    themes.js         ← the themes: which of those words each one shows
    items.js          ← one shape for words and phrases, from any source
    useVocab.js       ← my lists, Je sais / À revoir, notes (saved in the browser)
  nombres.js          ← 0 → 999 999 999 999 in French words + IPA (liaisons, 1990 spelling,
                        Belgium/Switzerland, rules)
  useIsClient.js      ← true once the page runs in the browser
  useStored.js        ← a value kept in localStorage (history, settings)
db/
  schema.js           ← the database tables, described in JavaScript (Drizzle)
  index.js            ← the connection (server code only)
  migrations/         ← the SQL Drizzle generated, one file per change (committed)
drizzle.config.js     ← where the schema and migrations are, which database
data/dict.json        ← the dictionary (88,000 entries + 7,000 verb tables, 21 MB, stays on the server)
scripts/build-dict.cjs ← rebuilds data/dict.json from the raw Wiktionary dumps
public/img/           ← images (served from /img/...)
docs/screenshots/     ← images used in this README
docs/image-prompts.md     ← image prompts (icons + Méli) and their file names
docs/style-reference.png  ← attach it to every icon request
```

### Adding a phonetics rule

Open `lib/phonetics/lettreAuSon.js`, copy a rule inside the right topic and edit it.
It appears on the topic page AND in Mon guide. Example words use *asterisks*
around the letters the rule is about: `"m*ai*son"`.

### Database (PostgreSQL + Drizzle)

Luciole stores translations (and later lists and notes) in PostgreSQL.
Local setup, once:

```sql
-- in psql as postgres
CREATE ROLE luciole WITH LOGIN PASSWORD '…';
CREATE DATABASE luciole OWNER luciole;
```

```bash
# .env.local (never committed)
DATABASE_URL=postgres://luciole:…@localhost:5432/luciole

npx drizzle-kit migrate          # creates the tables from db/migrations
```

Changing a table: edit `db/schema.js`, then

```bash
npx drizzle-kit generate --name what-changed   # writes the SQL migration
npx drizzle-kit migrate                        # applies it
```

Tables so far: `users`, `translations` (every DeepL result, stored whole; the
unique index is the cache) and `segments` (source ↔ target pairs aligned by hand).

### Traduire (DeepL)

```bash
# .env.local (never committed)
DEEPL_API_KEY=…:fx          # a key ending in :fx uses the free endpoint
```

How a translation flows, and why it never pays twice:

1. While you type, the page asks `POST /api/traduire/check` whether this exact
   text (same languages, same tu/vous) is already in `translations`. Database only.
2. **Traduire** → `POST /api/traduire`: cache first; DeepL only for a new text.
   The result is stored whole, with `billed_characters`.
3. **Aligner** suggests a sentence split (`Intl.Segmenter`, in the browser).
   Merge / cut / shift / correct, then **Enregistrer** → `PUT /api/traduire/<id>`
   replaces that translation's rows in `segments`.
   A corrected segment has `edited = true`; DeepL's original stays in `translations.result_text`.

Files: `lib/traduire/deepl.js` (the only file that talks to DeepL, server only),
`lib/traduire/store.js` (database), `lib/traduire/langs.js` (shared),
`app/api/traduire/` (routes), `app/traduire/` (the page).

⚠️ Before deploying: the `/api/traduire` routes have no login yet. Online,
anyone could spend the DeepL credit. Add authentication first.

### Adding vocabulary

Open `lib/vocab/data.js`, copy a line inside the right section and edit it.
`img: true` = it can be drawn (shown as a card); put the file in `public/img/vocab/`
and add `icon: "folder/name"`. Without `img` the word goes in the list below the cards.
`node scripts/vocab-icons-todo.mjs` lists the words still waiting for an icon.

### Rebuilding the dictionary

The data comes from Wiktionary dumps on [kaikki.org](https://kaikki.org/).
Put `kaikki.org-dictionary-French.jsonl` in `data-raw/` (566 MB, ignored by git), then:

```bash
node scripts/build-dict.cjs
```

### Why the dictionary has an API route

`data/dict.json` is 21 MB: too big to send to the browser. So it stays on the
server, and the page asks `/api/dictionnaire?q=…` for just the result (under 1 KB).
Open `http://localhost:3000/api/dictionnaire?q=pomme` to see the raw JSON.
The conjugation page doesn't need the API: it's a Server Component, already on
the server, so it reads the engine directly and sends finished HTML.

### Server vs Client Components (quick reminder)

- By default a component is a **Server Component**: rendered to HTML, no JavaScript sent.
- Add `"use client"` at the top when it needs the browser: state (`useState`),
  clicks, `localStorage`, `speechSynthesis`, today's date…

## Roadmap

1. ✅ Shell + Accueil
2. ✅ Phonétique: Voyelles, De la lettre au son, Mon guide, L'alphabet, Les consonnes,
   Liaison & enchaînement, Paires minimales
3. ✅ Dictionnaire (search, autocomplete, history, conjugation pages for 7,000 verbs,
   search by conjugated form: "irai" → aller)
4. Vocabulaire (prototype): A1 units, picture cards, my lists, Écoute, Cartes
   · all 140 A1 icons and 16 new Méli poses done · next: more example sentences
5. Grammaire
6. Backend: translation route (DeepL) with the key in `.env.local` (never committed)
7. IPA for any sentence with eSpeak NG, translated phrases saved to lists
8. Lists saved on the server (instead of the browser)

## Backlog

- Flag emojis (🇪🇸 🇬🇧) show as letters on Windows: replace them with styled badges
- Redesign the two Luciole firefly icons (`app/icon.svg` and `public/img/luciole.svg`) and make them match
- Accueil icon in the painterly style of the icon set (optional)
- **Numbers in balloon letters (pinned, chosen: « Ballon brillant »):** Sniglet font, each digit its own
  glossy balloon (white highlight, deeper colour at the edge, soft shadow + glow). Preview:
  nombres-ballons-options (option A). Apply to the big number, the 0–100 squares and the 123 badge.
- **Icon style (pinned, undecided):** ChatGPT icons have more detail, but too much glow around the object
  and a bright violet circle; Gemini's slate-indigo circle blends better with Luciole, but its colours are
  a bit opaque. Toning the colours down in code wasn't enough (see the A/B/C test), so maybe ask ChatGPT to
  edit them later: less glow, a Gemini-like background. Decide before generating sheets R1–R3.

## Credits

- **Illustrations**: Méli and the icons were generated with Google Gemini and ChatGPT from my own prompts and art direction, then cut out and adjusted for the app
- **Audio**: native recordings from [Wikimedia Commons](https://commons.wikimedia.org/) (via Wiktionary), under their respective free licences; other words use the browser's speech synthesis
- **Fonts**: Zen Maru Gothic, Cormorant Garamond and Gentium Book Plus (Google Fonts, SIL Open Font License)

Built by Melissa Chavez, with Claude as a pair-programming mentor.
