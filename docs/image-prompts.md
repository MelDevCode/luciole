# Luciole: image prompts

Only what is still to send. Sent sheets are in [image-prompts-archive.md](image-prompts-archive.md), newest first.

**Status:** 🟡 to send · 🔜 planned (prompt not written yet) · 💡 idea, waiting for a decision · ✅ done (in the archive) · 🗄 not used

| Sheet | What | Date | Status |
|---|---|---|---|
| Jour redo | dawn icons with circles matching the day page | Dec 14 | 🔜 next |
| G1b | night · the new Dictionnaire (3 ideas) | Dec 11 | 💡 pick one |
| G3 to G9 | 9 app icons (night + dawn), all 118 missing vocabulary icons | Dec 13–14 | ✅ done |
| G1, G2 | new menu (night), the dawn icons | Dec 11 | ✅ done |
| Sheets 1–5, Méli | the first vocabulary icons and Méli | Nov 30 – Dec 7 | ✅ done |
| R1–R3 | restyle in the ChatGPT style | Nov 30 – Dec 7 | 🗄 not used |

## Rules for every sheet

**House style (7 Dec):** the **Gemini** style for every icon and for Méli: a glowing neon-pastel subject in a slate-indigo circle (night), redrawn on a violet circle for the day theme ("dawn").
**One request = one sheet of at most 24 icons** (6 × 4). More than ~24 and both free tools start skipping or repeating objects.
**Reference to attach:** night → `docs/style-reference-gemini-nuit-2.jpg` (Dec 13, the brighter one); dawn → `docs/style-reference-gemini-aube.png`; Méli → two Méli PNGs.
**Colour:** the Dec 11 batch came out a little muted, so the prompts ask for the saturation of the new reference and name the mistake to avoid.
**Vocabulary icons are night only** (the night drawings show in both themes); app and section icons get a night and a dawn version.
Send the results back and Claude cuts them into files with the names the app expects.
Regenerate the list of words that still need an icon with `node scripts/vocab-icons-todo.mjs`.

## 🟡 To send

Nothing right now: G3 to G9 are all done (Dec 13–14). Next is the jour redo below, once its prompts are written.

## 🔜 Planned

### 🔜 Jour redo · Dec 14

The dawn icons look fine but their strong violet circles (#5B45B0) stand out unnaturally against the light lavender day page. Plan: redraw the jour icons with circles in the day page's own background colour so they blend in. Prompts to be written next (G7–G9 are done); it will take several sheets over several days. (Also in the Carnet d'idées backlog.)

## 💡 Waiting for a decision

### 💡 G1b · night · Dictionnaire ideas · Dec 11

Attach: `docs/style-reference-gemini-nuit.png`. Mel picks one of the three dictionaries.

```
Create ONE image, landscape 2:1, with exactly 4 round app icons in one row, evenly spaced, on a flat near-black navy background (#0b0b1e).
Match the attached reference sheet exactly: each icon is ONE subject centred in its own circle filled with a muted slate-indigo (#2d2b5a, a little lighter in the centre), a few soft bokeh dots and 2 or 3 tiny sparkles; the subject is a glowing neon-pastel illustration (soft luminous outlines, gentle gradient fills in lavender, cyan, rose pink, mint and warm firefly gold). Same slate colour for every circle, NO border or ring. Elegant, calm, not childish. Same size and lighting for all 4. Circles must not touch.
Only the text written in quotes below may appear; no other text or letters. Keep the order, left to right.

1. two glowing books standing side by side and leaning on each other, one cyan with "EN" on its spine and one lavender with "FR" on its spine, a small glowing two-way arrow between their tops
2. a thick dictionary lying open, pages gently fanning, a tiny glowing firefly hovering above the pages and lighting one word that shows "é"
3. a thick dictionary seen from the front with a glowing gold "A–Z" on its cover and a soft sound wave rising from its top edge (a dictionary you can listen to)
4. an open storybook with a soft crescent moon and three tiny stars rising out of the pages like a story coming alive
```

| # | for | file |
|---|---|---|
| 1, 2 or 3 | Dictionnaire (Mel's pick) | icons/app/dictionnaire.png |
| 4 | Lire | icons/app/lire.png |

Note: icon 4 (Lire) is already done (G3, Dec 13); send only the dictionary you pick, together with the next sheet.
