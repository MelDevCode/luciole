# Handoff for a new chat: Luciole · Grammaire

Paste this, or attach it as Project Knowledge. Read LUCIOLE_PROJECT_CONTEXT.md and LUCIOLE_CURRENT_STATE.md for the full picture.

## Who and how

- **Mel** is building **Luciole**, her French A1 study app (Next.js 16, React 19, plain JS, CSS Modules, Postgres + Drizzle). Code is on her PC at `C:\Users\User\dev\luciole`, reached through the desktop app's folder bridge. Repo `MelDevCode/luciole`.
- **Teach as you go**, give command-line steps (Git Bash or PowerShell), interface text in French, explanations in English.
- **Mel runs every npm and git command herself.** You never commit, push or switch branches.
- **Commit messages name their files** (no `git add .`).
- **Never call DeepL in tests or prototypes.** Never read or print `.env.local`.
- `app/maquette/` is never committed.
- Before overwriting a file on her computer: stage it, compare it with your last version, write it with the mtime guard, then verify it.
- Keep usage lean: batch small changes, take few screenshots, run checks once at the end.

## Where we are

- Branch **`grammaire`** (1 commit ahead of `main`, pushed). Grammaire lives in `app/grammaire/`: 49 lessons (`lecons/data.js`), L'Atelier (`atelier/`), spaced recall (`lecons/rappels.js`), ConjStrip (one band of verb forms per lesson), and the être mini-Atelier « À toi » with the Décomposer off by default (`lecons/MiniEtre.js`, `Decomposer.js`). `_circuit/` holds the retired Circuit code (no page), to reuse for the agreement-lesson switch.
- Everything else (Les sons, Les mots, Dictionnaire, Traduire, Transcrire, Mon carnet) is on `main` and working.

## The task: « Trouve l'erreur », être lesson first

- 3 sentences per lesson, each with one error to find and fix, modelled on the Circuit's **Mode Panne** (`app/grammaire/_circuit/Circuit.js` + `data.js`).
- It goes **after « À toi » and before the Rappel** in `lecons/LeconView.js`.
- Finishing it marks the lesson **done** (localStorage). This is a default Mel didn't object to: confirm it when you show the result.
- Same look as the lesson (`lecons.module.css`), French interface, English explanation of each error, IPA where it helps, both themes, phone width, accessible buttons.
- Show it on **être only**, let Mel judge, then do the other 48 lessons.

## After that, in order

1. The Circuit switch in the 3 agreement lessons (articles indéfinis, féminin/pluriel des adjectifs, place de l'adjectif).
2. The entrance: Continuer · L'Atelier · À revoir + « Toutes les leçons ».
3. Défis tied to progress (finished lessons only, mixed, missed ones back on 1/3/7/21/60 days; tag the 8 existing ones). Then test a Décomposer button on the Atelier bench.
4. Mini-Ateliers for the other verb lessons (only if Mel wants them after seeing être).

Merge into `main` only after Mel has proofread the lessons.

## Parked, not this task

- Day theme: 5 options pitched, waiting for Mel.
- Icon look-alikes to redo (pain/baguette, théâtre/pièce, famille).
- G1b Dictionnaire icon.
- Lire tile icon fix.
- Cleanup of local `feature/vocabulaire`.

## Testing

There are no tests in the repo. Rebuild a small Playwright check (the lesson pages load in both themes and at 390px, no broken images, no sideways scroll, axe clean), using a scratch Postgres and never DeepL, or ask Mel to check in her browser.
