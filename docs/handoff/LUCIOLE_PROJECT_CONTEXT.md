# Luciole · Project context

*Audit of 15 Dec 2026, from the repository (branch `grammaire`, commit 5a29eb5), the README, the Carnet d'idées (rev 49) and the working sessions up to 14–15 Dec. Where these disagree, the code and the latest confirmed decision win (see LUCIOLE_DECISIONS.md).*

## Purpose and audience

- A **personal French study companion** built by Mel (Melissa Chávez) for her own A1 class (textbook *Odyssée A1*, platform Apolearn, which she finds poor). Mel is a Spanish and English speaker in the Ottawa area and a professional translator.
- **Audience today: Mel alone**, running locally. Later possibly public at `luciole.melichavez.com` (plan in the Carnet, not started).
- It also serves as a **learning project and portfolio piece**: Mel wants to understand the code, not just receive it.

## Identity and design philosophy (« L'esprit Luciole »)

- **Phonetics first.** Every word and sentence shows IPA, with `‿` for liaison and `⁀` for enchaînement, and can be heard.
- **Calm, not childish.** No kawaii, no points, streaks or badges. Spaced recall instead of gamification.
- **Clean and intuitive.** « Wow on the doors, calm in the rooms ».
- **Personal and real.** Built on Mel's class; real recordings when possible; real spoken French.
- **Interface in French, explanations in English.**
- **Visual identity: « Heure bleue »**, a twilight sky with fireflies, glowing mushrooms, mountains and **Méli**, a glowing violet jellyfish mascot. Mel's own tastes drive it (jellyfish, fireflies, purple, neon, lights, anime skies). A day theme exists but is unresolved (see Current state).

## Stack and architecture

| Layer | What |
|---|---|
| Framework | Next.js 16.4.6 (App Router), React 19.3, plain JavaScript (no TypeScript) |
| Styling | Global design tokens in `app/globals.css` (CSS variables, night in `:root`, day in `[data-theme="jour"]`) + CSS Modules per page |
| Database | Local PostgreSQL + Drizzle ORM (`db/schema.js`, `db/migrations/0000–0003`) |
| Tables | `users`, `translations` (DeepL results, the cache), `segments` (aligned source/target pairs), `vocab_lists`, `vocab_list_items`, `vocab_marks` |
| External API | DeepL (translation), server-side only, key in `.env.local` |
| Data | `data/dict.json` (21 MB, committed): 88,000 Wiktionary entries + 7,048 verb tables, built from kaikki.org dumps (`data-raw/`, ignored) by `scripts/build-dict.cjs` |
| IPA | Luciole's own engine (`lib/ipa/`: lexicon, rules, liaison, phonemes, transcribe; `IPA_VERSION = 4`). Replaced the eSpeak NG plan |
| Voice | Web Speech API (picks a natural French voice) + Wikimedia Commons recordings where available |
| Images | Gemini-generated icons and Méli, cut by script into 256×256 circular PNGs |

### Routes

- **Accueil** `/` · **Apprendre** `/apprendre` · **Outils** `/outils` · **Mon carnet** `/carnet` (+ `/carnet/traductions`, `/carnet/a-revoir`)
- **Les sons** `/phonetique` with `guide`, `alphabet`, `voyelles`, `consonnes`, `lettre-au-son` (+ 4 `[sujet]` pages), `liaison`, `ecrit-oral`, `paires-minimales`
- **Les mots** `/vocabulaire` (+ `faux-amis`; Les nombres is a theme inside)
- **Grammaire** `/grammaire`, `/grammaire/lecons`, `/grammaire/lecons/[id]`, `/grammaire/atelier`: **branch `grammaire` only**
- **Dictionnaire** `/dictionnaire`, `/dictionnaire/conjugaison/[verbe]` · **Traduire** `/traduire` · **Transcrire** `/transcrire`
- API: `/api/dictionnaire`, `/api/ipa`, `/api/traduire` (+ `check`, `[id]`), `/api/listes` (+ `[id]`, `[id]/items`, `import`), `/api/marques`
- Redirects (`next.config.mjs`): `/phonetique/transcription` → `/transcrire`, `/phonetique/faux-amis` → `/vocabulaire/faux-amis`

## Feature inventory

| Feature | Status |
|---|---|
| Accueil: date in French + IPA, Méli's time-of-day wish, shortcuts, three doors | Done |
| Les sons: 8 topics + Mon guide (printable) | Done |
| Les mots: Odyssée A1 units 0–8 (701 words, 9 units), picture cards, lists, Écoute, Cartes, Les nombres, Faux amis | Done. Every A1 word that can be drawn has an icon (0 missing) |
| Mon carnet: lists, translations, À revoir (in Postgres) | Done |
| Dictionnaire: search, autocomplete, conjugated-form search, 4 tenses + futur proche | Done |
| Traduire: DeepL with Postgres cache, aligner, corrections, IPA per translation | Done (stage 1) |
| Transcrire: IPA for any sentence (`/api/ipa`) | Done |
| Grammaire: 49 lessons, L'Atelier, spaced recall | In progress, branch `grammaire` |
| Day theme | Committed (« Brume » trial), not satisfying; redesign pending |
| Lire (stories) | Not started (tile shows « bientôt ») |
| Going public (Vercel + Neon, login) | Planned only |

## Shared components and conventions

- `components/`: `PageShell`, `TopNav` (menu, sections list), `Ambiance` + `Fireflies` (sky), `Meli` (`<Meli pose="…">`, day/night images), `ThemeIcon` (swaps an icon for its `icons/jour/` version by day), `ThemeToggle`, `Ipa`, `IpaText`, `WordChip`, `AddToList` (« + Liste »), `HubTile`, `HeardMark`, `VoicePicker`, `TodayLine`, `Greeting`.
- Grammaire reuses existing pieces: the Les mots rows and word panel, and the Dictionnaire conjugation table (its `rowFor`, `WithSilent`).
- `lib/useStored.js`: a value kept in localStorage. Browser-only state (recalls, « déjà écouté », scores) uses localStorage; personal data that matters lives in Postgres.
- Content lives in data files, one item per line: `lib/vocab/data.js` (`"icon": "a1/<slug>"`), `lib/phonetics/*.js`, `app/grammaire/lecons/data.js`.
- Icons: night PNGs in `public/img/icons/…` and `public/img/vocab/a1/…`; day versions of app and section icons in `public/img/icons/jour/…`. Vocabulary icons are night-only and show in both themes.
- Fonts: Zen Maru Gothic (interface), Cormorant Garamond italic (quotes), Gentium Book Plus (IPA), Fredoka (numbers).
- Accessibility: buttons named by their visible text, IPA hidden from screen readers where duplicated, 14px minimum (`--fs-xs`), contrast checked with axe in both themes.

## Constraints

**Security and cost**
- Never call DeepL while prototyping or testing; never POST `/api/traduire` in tests.
- Never print or read the DeepL key or the database password. The key stays server-side in `.env.local` (all `.env*` files are git-ignored).
- `/api/traduire` has no login: it must not go online until authentication exists.

**Workflow**
- Mel runs every npm and git command herself. No `npm audit fix --force`.
- Commit by naming files, never `git add .`. `app/maquette/` (prototypes) is never committed.
- Grammaire work goes to the `grammaire` branch; small fixes elsewhere go straight to `main`.
- Shells: Git Bash or PowerShell (`npx.cmd`, `git commit -F msg.txt`). Mel prefers command-line steps to GUI walkthroughs.

**Images**
- Gemini (free tier, limited): at most about 24 icons per sheet.
- Reference: `docs/style-reference-gemini-nuit-2.jpg`. Prompts and status: `docs/image-prompts.md`.

**UX**
- Desktop-first, but every page is checked at phone width.
- No sideways scroll; both themes must pass contrast.

## Commands

```bash
npm install           # after pulling new dependencies
npm run dev           # http://localhost:3000
npm run build && npm start
npm run lint
npx drizzle-kit generate --name what-changed   # after editing db/schema.js
npx drizzle-kit migrate
node scripts/build-dict.cjs        # rebuild data/dict.json from data-raw/
node scripts/vocab-icons-todo.mjs  # words still waiting for an icon
```

## Testing practice (important gap)

The repository has **no automated tests**. The checks run so far (Playwright and axe scripts: gram2 with 272 checks, gram3 with 60, vocab58 with 70, restructure with 513) exist only in Claude's temporary workspace and are rebuilt each session. They test a production build in both themes, at desktop and phone widths, for broken images, sideways scroll, contrast and the main flows, against a scratch database, never DeepL. **Recommendation:** move a reduced set into the repo (`tests/`) so a new chat or Mel can run them.

## Known risks and open questions

- **No tests in the repo** (above).
- **`data/dict.json` (21 MB) is committed.** Fine locally; check the limits before Vercel.
- **No authentication.** It blocks going public (DeepL credit, personal data).
- **Day theme direction undecided** (five options pitched on 15 Dec).
- **The Grammaire « done » state is browser-only (localStorage).** Should it move to Postgres like the lists?
- **Image terms** (Gemini/ChatGPT) and **CC BY-SA credits** (Wiktionary, KanjiVG) must be checked before any public or paid use.
- **`experimental.agentFeedback: true` in `next.config.mjs`.** Its purpose isn't documented in this audit: Mel to confirm why it's there.
