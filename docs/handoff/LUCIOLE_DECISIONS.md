# Luciole · Decisions

Durable decisions only, newest first within each group. Status: **Decided**, **Default** (proposed by Claude, Mel didn't object), **Pinned** (discussed, waiting for Mel), **Superseded** (kept only to explain a change). Sources: Carnet decision log, README, working sessions. Dates are 2026.

## Product and identity

| Date | Decision | Status |
|---|---|---|
| Nov | Next.js + React; interface in French, explanations in English; no gamification | Decided |
| Nov | « Heure bleue » night theme replaces the earlier Lavande look; personality over kawaii | Decided |
| 11 Dec | Navigation by activity: Apprendre (Les sons, Les mots, Grammaire, Lire) · Outils (Dictionnaire, Traduire, Transcrire) · Mon carnet (Mes listes, Mes traductions, À revoir). Rule: « wow on the doors, calm in the rooms ». The quote bubble is replaced by a time-of-day wish | Decided |
| 30 Nov | Les nombres is a theme in Vocabulaire, not in the Dictionnaire | Decided |
| 28 Nov | Conjugation on its own page per verb: Présent, Passé composé, Imparfait, Futur (+ futur proche) | Decided |
| 29 Nov | Vocabulaire = picture cards + lists, based on Odyssée A1 | Decided |
| 12 Dec | Units 5–8 active now, with Odyssée titles (supersedes 7 Dec « commented out until class ») | Decided |
| 8 Dec | Word panel actions are buttons above the word (Écouter violet, Conjuguer pink, Dictionnaire cyan); no Conjuguer in lists | Decided |
| 30 Nov | People and jobs drawn as their object, no faces | Decided |

## Architecture and data

| Date | Decision | Status |
|---|---|---|
| Dec | PostgreSQL + Drizzle (replaces the JSON/SQLite plan); DeepL key server-side only, in `.env.local` | Decided |
| Dec | Own IPA engine instead of eSpeak NG; IPA computed on the server and saved with translations | Decided |
| 10 Dec | Lists, Je sais / À revoir and notes in Postgres (supersedes 29 Nov « localStorage for now ») | Decided |
| 28 Nov | Dictionary data stays on the server behind a Route Handler | Decided |
| 1 Dec | Going public later: Vercel + Neon at `luciole.melichavez.com`, login first, Ko-fi | Pinned (plan, not started) |

## Workflow

| Date | Decision | Status |
|---|---|---|
| ongoing | Mel runs all npm and git commands; commits name their files; no DeepL calls or secrets in tests; `app/maquette/` never committed | Decided |
| 14 Dec | **Grammaire is built on branch `grammaire`**, pushed to GitHub, merged into `main` when it ships. Other small fixes still go straight to `main` | Decided |
| Dec | « Commits go straight to main » | Superseded for Grammaire by the 14 Dec branch decision |
| 14 Dec | Image prompts stay in the repo (`docs/image-prompts.md` + archive) | Decided |
| ongoing | Gemini: at most about 24 icons per sheet | Decided |

## Grammaire

| Date | Decision | Status |
|---|---|---|
| 12 Dec | Le Réacteur set aside (striking but confusing). The goal: one sentence taken apart by hand, a real lesson behind every piece, English always visible, spaced recall | Decided |
| 12 Dec | Each Atelier verb has its own complements (être: nationality, feelings, traits, marital status; avoir: possession, age, faim/soif, froid/chaud). Lessons reuse the Les mots rows and panel and the Dictionnaire conjugation table | Decided |
| 14 Dec | Two doors: Les leçons (Odyssée order, never locked) and L'Atelier. L'Hologramme retired as a door | Decided |
| 14 Dec | Each lesson keeps everything it has and adds a hands-on piece (the Circuit switch in the 3 agreement lessons; a mini-Atelier in the verb lessons), « Trouve l'erreur » (3 sentences, from Mode Panne), then the Rappel | Decided |
| 14 Dec | The Décomposer lives **inside the mini-Atelier** (« À toi »), not on lesson example rows; **off by default**; être only for now | Decided (supersedes the earlier « Décomposer on each lesson's example ») |
| 14 Dec | The lesson page shows the verb's six forms on **one band (ConjStrip)**, with a selector when there are several verbs; the full table moves to « Tous les temps de … » | Decided |
| 14 Dec | Entrance: Continuer · L'Atelier · À revoir + « Toutes les leçons » | Decided, not built |
| 14 Dec | Défis tied to progress (drawn from finished lessons, mixed, missed ones back on the 1/3/7/21/60 schedule); the 8 existing défis join the pool | Decided, not built |
| 14 Dec | A Décomposer button on the Atelier bench | To test |
| 14 Dec | A lesson counts as « done » when its Trouve l'erreur is finished (localStorage) | Default |
| 14 Dec | Hologramme deleted (its `phrase.js` moved into `atelier/`); Circuit code kept in `app/grammaire/_circuit/` (no page); Réacteur stays in `/maquette` | Decided (supersedes the default « keep the Hologramme and Circuit pages in /maquette until the new versions work ») |

## Visual system and images

| Date | Decision | Status |
|---|---|---|
| 7 Dec | Gemini style for all icons and Méli (supersedes 30 Nov « ChatGPT painterly icons ») | Decided |
| 13 Dec | Brighter night reference `docs/style-reference-gemini-nuit-2.jpg`; prompts ask for its saturation | Decided |
| 7 Dec | Night icons in both themes; pastel day icons dropped (contrast 1.4:1) | Partly superseded: vocabulary icons are still night-only, but dawn versions of the app and section icons (violet circles) were committed on 8 Dec and 11–14 Dec and are what day mode shows now |
| — | Balloon numbers « Ballon brillant » (Sniglet) | Pinned: chosen look, never applied |
| — | Maneki-neko Méli pose redo | Pinned |

## Day theme

| Date | Decision | Status |
|---|---|---|
| 8 Dec | Day theme committed (Brume palette, dawn icons, day Mélis) | Decided, but labelled « trial » in `globals.css` |
| — | « Matin lavande » day theme (Carnet's Pinned table) | **Obsolete**: superseded by the 8 Dec commit. Remove from Pinned |
| 14 Dec | Dawn circles should match the day page background (Backlog note) | Superseded by the 15 Dec rethink |
| 14 Dec | Test treatments: pale circles, page-coloured circles, night ring, no border | Rejected by Mel, all reverted |
| 14 Dec | « Day = calm reading mode » (night is the real Luciole) | Proposed by Claude, rejected by Mel (« we need to find a way to make it work ») |
| 15 Dec | Five full day themes pitched; Claude recommends Grand ciel (+ Glycine in spring) | **Open, waiting for Mel** |

## Contradictions and uncertainty

1. **README vs reality**:
   - the roadmap lists Grammaire, Traduire and server-side lists as future (done or in progress)
   - « eSpeak NG » (replaced by the own engine)
   - « `docs/style-reference.png` » as the icon reference (now nuit-2)
   - « units 0–4 » (0–8)
   - tables « so far » omits the vocab tables
   - Backlog « icon style: ChatGPT vs Gemini, undecided » (decided 7 Dec)
2. **Carnet**:
   - Pinned « Matin lavande » and « Day icons » are obsolete
   - Backlog « Try L'Atelier and pick the direction » is done (14 Dec)
   - Backlog « Next Gemini sheet » is mostly done (Lire, sun, moon); only G1b is left
   - the Roadmap's Grammaire line is outdated
   - the Done table stops at 12 Dec and says « commit pending » for Units 5–8 and IPA v4, which were committed on 12 Dec
3. **Day icons:** « night icons in both themes » (7 Dec) vs the dawn icons in use now. The real state is in the Visual system table above.
4. **Undocumented setting:** `experimental.agentFeedback` in `next.config.mjs`.
