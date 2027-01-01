# Luciole · Current state (15 Dec 2026)

## Git

| | |
|---|---|
| Active branch | `grammaire` at `5a29eb5`, up to date with `origin/grammaire` |
| `main` | `ca47e4c` (G7–G9 icons), up to date with `origin/main` |
| `grammaire` vs `main` | 1 commit ahead: « feat(grammaire): Grammaire at /grammaire: 49 lessons and L'Atelier » |
| Working tree | Clean except `app/maquette/` (untracked by rule) |
| Stashes | None |
| **Local `feature/vocabulaire`** | 1 commit not pushed (`ebb09b1`, « Show the + Liste menu above the page… »). A commit with the same message (`0fd6186`) is already in `main`, so this is very likely a stale duplicate. **Mel to verify, then delete the branch** |
| Remote branches | 11 feature branches are fully merged into `main` and could be deleted (optional) |

## Implemented and tested (committed)

Everything listed as Done in LUCIOLE_PROJECT_CONTEXT.md is on `main`. The last checks (14 Dec, in Claude's workspace) all passed:

| Check | Passed |
|---|---|
| gram2 | 272 |
| gram3 | 60 |
| vocab58 | 70 |
| restructure | 513 |

ESLint was clean.

The 13–14 Dec commits on `main`:
- Units 5–8 of Les mots
- IPA engine v4
- G3–G9 icons: 118 vocabulary icons plus app icons; `node scripts/vocab-icons-todo.mjs` → 0 words
- the image prompts split into `docs/image-prompts.md` (status table) and `docs/image-prompts-archive.md`

## Grammaire (branch `grammaire`)

**Structure**

| Path | What |
|---|---|
| `app/grammaire/page.js` | The hub. Two doors for now: Les leçons, L'Atelier |
| `app/grammaire/lecons/` | 49 lessons in 6 rooms (Les verbes, Les accords, La phrase, Les pronoms, Où et quand, Expressions), in Odyssée order, never locked. Data in `data.js` |
| `lecons/rappels.js` | Spaced recall after 1, 3, 7, 21 and 60 days. localStorage key `luciole.grammaire.rappels`. `ARevoir.js` lists the due lessons |
| `lecons/LeconView.js` | The lesson page: gist, **ConjStrip** (the verb's six forms on one band), the règles with examples (each with its ＋ button, a bookmark once saved), « À toi » (être only), sound and trap notes, Rappel |
| `lecons/Lecon.js` + `reponse.js` | The Rappel: write the missing words, then « Vérifier » (juste / presque = accents or hyphens / pas tout à fait) or « Voir la réponse ». You still choose « Je m'en souvenais / À revoir » yourself |
| `lecons/ConjStrip.js` | Replaces the conjugation table. Tap a form to hear it; ▶ plays all six, each one lit like a firefly; forms that sound the same share a colour; a verb selector when the lesson has several verbs |
| `lecons/MiniEtre.js` + `Decomposer.js` | The mini-Atelier on the être lesson. The Décomposer is **off by default** (« ✦ Décomposer / ◎ Recomposer ») |
| `app/grammaire/atelier/` | L'Atelier: sentence bench, 8 défis, fusion lab. `model.js` (verbs, complements, agreement, English), `phrase.js` (the sentence builder from the retired Hologramme) |
| `app/grammaire/_circuit/` | The retired Circuit des accords, **no page** (the `_` keeps it out of the routes). Its code is kept only to build the Circuit switch for the agreement lessons; delete it once that works |
| `app/grammaire/verbes.js` | Hand-made conjugations of the Odyssée A1 verbs |

**Also changed:** the Apprendre tile now links to `/grammaire`, and the old `/grammaire → /apprendre` redirect is gone.

**Lesson links:** 37 lessons link to L'Atelier. The 10 marked `seeIn: "circuit"` show no link yet: they will get the switch.

**Decided, not built yet (in order):**
1. **« Trouve l'erreur »**: built on 17 Dec for all 49 lessons, 3 sentences each, between the trap and the Rappel. You fix each sentence with one gesture: drag a piece onto the wrong block, slide a block in, drag the intruder to the tray, or move a block (mouse, touch, or keyboard/tap). Files: `lecons/TrouveErreur.js`, `trouve.js` (logic), `erreurs.js` (sentences), `faites.js` + `Faite.js` (« ✓ faite » on the lesson tiles). *Default, to confirm with Mel:* a lesson counts as « faite » once its three sentences are fixed (localStorage `luciole.grammaire.faites`). Mel still has to proofread the 147 sentences.
2. **The Circuit switch** inside the three agreement lessons (articles indéfinis, féminin/pluriel des adjectifs, place de l'adjectif).
3. **The Grammaire entrance:** Continuer · L'Atelier · À revoir, plus a small « Toutes les leçons » link.
4. **Défis tied to progress:** drawn from finished lessons, mixed, each naming its lessons, missed ones back after 1, 3, 7, 21, 60 days; the 8 existing défis get tagged and join the pool. Then the Décomposer button on the Atelier bench, as a test.
5. **Mini-Ateliers for the other verb lessons** (only être has one, by Mel's choice).

**Abandoned:** the Décomposer on a lesson example row (Mel: « doesn't work »), the full conjugation table in lessons, L'Hologramme as a door.

**Before merging to `main`:** Mel proofreads the 49 lessons' sentences (several days, already on the Backlog).

## Not committed / experimental

- **`app/maquette/grammaire/reacteur/`**: Le Réacteur, set aside on 12 Dec. Its import was repointed to `@/app/grammaire/verbes`.
- **`app/maquette/jour/`**: an older day-theme sample page.
- **Day-theme pitch deck** « Luciole · le jour : 5 options » (https://claude.ai/artifact/Cw4pWUaXFua8ewYD7FZXgp): 10 of 12 slides are published. The recommendation and next-steps slides were written but not sent before the usage limit. The mockups were CSS and decorations injected into screenshots; **nothing was changed in the repo**.

## Icons and theme

**Night**
- Complete. All 701 words that can be drawn have icons, along with every app and section icon.
- **Pending:**
  - Redo the look-alikes: *le pain* / *une baguette*, *le théâtre* / *une pièce de théâtre*, and *la famille* (now a house; idea: faceless parents holding a baby).
  - **G1b**: Mel picks one of 3 Dictionnaire icon ideas.
  - The **Lire** icon exists (`icons/app/lire.png`), but the Apprendre tile still uses `vocab/a1/livre.png`: a one-line fix.

**Day**
- Committed: the « Brume » blue-grey palette (a block marked « trial » in `globals.css`), dawn versions of the app and section icons (violet `#5B45B0` circles), and 30 day Mélis.
- Mel is not satisfied.
- 14 Dec experiments, **all reverted**: pale circles, page-coloured circles, the night ring, no border.
- 15 Dec: five full-theme options pitched: Grand ciel, Lagune, Serre & café, Glycine, Heure dorée. Recommendation: **Grand ciel**, with Glycine as a spring variant. Each option was tested with two icon treatments: A, the night medallions (no day icon set needed); B, the pale day icons with their circle tinted in code.
- **Undecided.** The « Jour redo » sheet in `docs/image-prompts.md` (🔜) waits on this decision.

## Immediate next steps

1. **Grammaire:** Mel tries « Trouve l'erreur » (all 49 lessons, branch `grammaire`) and proofreads the sentences.
2. Mel reviews the day-theme deck and picks an option and an icon treatment (A or B). Then publish the 2 missing slides or drop them.
3. Small fixes: the Lire icon on Apprendre; clean up local `feature/vocabulaire`.
4. Update the README and the Carnet (see Recommendations).

## Key paths

- `app/grammaire/…`: as above
- `app/globals.css`: tokens and the day block
- `components/ThemeIcon.js`, `components/Meli.js`
- `lib/vocab/data.js`, `lib/ipa/transcribe.js`, `lib/traduire/deepl.js`
- `db/schema.js`
- `docs/image-prompts.md`, `docs/style-reference-gemini-nuit-2.jpg`
- `scripts/vocab-icons-todo.mjs`
- Carnet d'idées: https://claude.ai/artifact/FiZciCV6VDTDYi3ZbvcwhQ
- Grammaire research doc: https://claude.ai/artifact/GJthUFi3xVh9cibVWDfxMY
