# Luciole: image prompts

Only what is still to send. Sent sheets are in [image-prompts-archive.md](image-prompts-archive.md), newest first.

**Status:** 🟡 to send · 🔜 planned (prompt not written yet) · 💡 idea, waiting for a decision · ✅ done (in the archive) · 🗄 not used

| Sheet | What | Date | Status |
|---|---|---|---|
| G12 | night · 9 icons remade (Transcrire, Mon carnet, Traduire, 4 Les sons, bus, théâtre) | Dec 16 | 🟡 to send |
| G10 | night · the 18 navigation and Accueil icons, one cohesive set | Dec 16 | ✅ done (in the app, uncommitted) |
| G11 | night · the 12 Les sons icons, same set as G10 | Dec 16 | ✅ done (in the app, uncommitted) |
| Méli de jour | the seahorse day mascot, 4 sheets of 6 poses | Dec 16 | ✅ done (in the app, uncommitted) |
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

### 🟡 G12 · night · 9 icons remade, magical and kawaii, same set as G10 · Dec 16

Why: Mel wants to remake 9 icons that don't read well: Transcrire, Mon carnet, Traduire, De la lettre au son, Liaison, Paires minimales, Ce qu'on écrit, le bus and le théâtre. Traduire and Ce qu'on écrit lose their arrows at small size, so they are redrawn with no arrows and new colours. This sheet is a little more magical and cute than G10: chunky rounded shapes, and a tiny firefly hidden in most icons.

Attach: **your finished G10 and G11 sheets** (so the set stays one family).

```
Create ONE image, square 1:1, with exactly 9 round app icons in a grid of 3 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0B0B1E). These icons belong to the SAME set as the attached sheets: same artist, same look, same circle.

THE CIRCLE: each icon is ONE subject centred in its own circle filled with deep slate-navy (#2F305C, a touch lighter in the centre). Same circle colour and size for all 9. No border, no ring, no bokeh dots, no stars or sparkles inside the circle. Circles never touch.

THE STYLE (match the attached sheets: soft storybook illustration, not neon):
- every subject has a clean, even, dark-violet outline (#2A2350), the same line weight on all 9
- fills are soft gradients in clear, saturated pastels: lavender, aqua, mint, rose, coral peach, honey gold, sapphire blue, plum. Colourful and cheerful, never grey, dusty or beige
- KAWAII AND MAGICAL: chunky, rounded, slightly puffy shapes with soft corners, like precious little charms. Objects have no faces
- THE FIREFLY: where an icon says so, add ONE tiny firefly, the same in every icon: a small round dark-violet body, two tiny lavender wings, a warm honey-gold glowing tail, two dot eyes. It is small (about one tenth of the subject), never covers letters, and its tail is the only thing that glows more than the rest
- glow is RESTRAINED: only a thin soft rim of light hugging the subject's outline, never a big halo or light spilling across the circle
- each subject fills about 65% of its circle, centred, with clear space all round, so it can later be cut out of the circle cleanly
- simple, clear shapes that read at 48 px: one main subject, at most two small props. No clutter, no scenery, no ground, no shadows
- NO ARROWS anywhere on this sheet
- letters and phonetic symbols are drawn as thick, rounded, perfectly legible shapes, spelled EXACTLY as written below, nothing else. NO other text anywhere

Draw exactly these 9 icons, in this order, left to right, top row first:

ROW 1
1. TRANSCRIRE: a rounded lavender card, slightly tilted, with a short line of phonetic writing on it in white: ʒɑ̃.ti o ɡʁɑ̃ (exactly these characters, nothing else). A small dark-blue fountain pen with a gold nib rests across the bottom corner. The tiny firefly sits on the top corner of the card.
2. MON CARNET: a soft satchel bag in honey-amber with a rounded flap, seen from the front. Out of its open top sticks a deep-plum notebook, and out of the notebook peek three little paper notes in mint, rose and cream. The bag's clasp is the tiny firefly, glowing.
3. TRADUIRE: two rounded cards fanned out and overlapping, a sapphire-blue card behind with "EN" in white, and a coral-peach card in front with "FR" in white, both clearly readable. A tiny gold ribbon loops from one card to the other. The tiny firefly hovers above them.

ROW 2
4. DE LA LETTRE AU SON: a rounded cream card. On the left the word "eau" in dark-violet handwriting, crossed out with one clean rose-pink stroke, like a teacher's correction. On the right, written bigger in aqua: /o/ (with both slashes). Small, tidy and clear.
5. LIAISON: a rounded mint card with the words "un ami" in dark violet, and a small aqua liaison tie ‿ tucked low and tight UNDER the space between the n and the a, linking only those two letters. The tie is short and flat, sitting under the letters, never a wide curve. The tiny firefly sits at the end of the card.
6. PAIRES MINIMALES: a rounded lavender card with two little pears side by side, the same size and shape, almost twins: the left one honey gold, the right one rose, each with one small mint leaf. Like a spot-the-difference game.

ROW 3
7. CE QU'ON ÉCRIT: a cream sheet of paper with two short lines of dark-violet handwriting, standing slightly tilted, and a plum speech bubble overlapping its bottom-right corner, with three short curved gold sound lines inside the bubble. The tiny firefly sits on the top edge of the paper.
8. LE BUS: a chunky, rounded, sunny-yellow city bus seen from the side, round windows in soft aqua, two round dark wheels with lavender hubcaps, a little rounded front. The tiny firefly sits on the roof.
9. LE THÉÂTRE: a small theatre building seen from the front: a pale lavender facade with a triangular pediment, four round white columns, and deep rose-red velvet curtains half-open in the middle doorway. The tiny firefly glows like a lamp above the door.
```

Files (night): 1 `icons/app/transcrire` · 2 `icons/app/carnet` · 3 `icons/app/traduire` · 4 `icons/phonetique/lettre-au-son` · 5 `icons/phonetique/liaison` · 6 `icons/phonetique/paires-minimales` · 7 `icons/phonetique/ecrit-oral` · 8 `vocab/a1/bus` · 9 `vocab/a1/theatre`

Jour: send the same sheet back as a transparent PNG with no circles (as for G10/G11). Claude cuts it into `icons/jour/…` and `vocab/jour/a1/…`.


### ✅ G10 · night · the navigation and Accueil icons, one cohesive set · Dec 16

Why: the set was made over many sheets and no longer looks like one family. Keep the 7 Mel likes (Mes listes, Apprendre, Mon carnet, Outils, Grammaire, Dictionnaire, À revoir) but give them more colour and a different cover colour for each book. Redraw the rest more simply, with less glow. The glow should stay close to each subject so the jour version can be made by removing the circle, with no second, toned-down prompt.

Attach: `public/img/icons/app/apprendre.png`, `public/img/icons/app/mon-carnet.png`, `public/img/icons/app/dictionnaire.png` (the look to keep).

```
Create ONE image, landscape 3:2, with exactly 18 round app icons in a grid of 6 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0B0B1E). This is one cohesive icon set for a calm French-learning app: every icon must look drawn by the same artist on the same day.

THE CIRCLE: each icon is ONE subject centred in its own circle filled with deep slate-navy (#2F305C, a touch lighter in the centre). Same circle colour and size for all 18. No border, no ring, no bokeh dots, no stars or sparkles inside the circle. Circles never touch.

THE STYLE (match the attached icons: soft storybook illustration, not neon):
- every subject has a clean, even, dark-violet outline (#2A2350), the same line weight on all 18
- fills are soft gradients in clear, saturated pastels: lavender, aqua, mint, rose, coral peach, honey gold, sapphire blue, plum. Colourful and cheerful, never grey, dusty or beige
- glow is RESTRAINED: only a thin soft rim of light hugging the subject's outline, never a big halo or light spilling across the circle. Only the things that really give light (the firefly's tail, the lantern, the sun, the moon) may glow a little more
- each subject fills about 65% of its circle, centred, with clear space all round, so it can later be cut out of the circle cleanly
- simple, clear shapes that read at 48 px: one main subject, at most two small props. No clutter, no scenery, no ground, no shadows
- elegant and calm, not childish, no faces on objects
- NO text anywhere except the letters and symbols named below (A, B, C · 1, 2, 3 · EN, FR · /ʒ/)

Draw exactly these 18 icons, in this order, left to right, top row first:

ROW 1
1. A firefly seen from the side, flying: small rounded dark-violet body, two translucent lavender wings, a warm honey-gold glowing tail (the only glowing part). Simple and friendly, no face.
2. An open spiral-bound notebook lying slightly tilted, cream lined pages, CORAL-PEACH cover edges showing, a small gold star charm hanging on a rose ribbon bookmark, a yellow pencil resting diagonally on the right page.
3. A zipped canvas pencil pouch in DUSTY ROSE, lying on its side and open at the top: out of it stick a round magnifying glass with a gold rim, a dark-blue fountain pen with a gold nib, and a small white index card.
4. A closed hardcover notebook in deep PLUM with a darker elastic band across it, a lavender ribbon bookmark hanging from the bottom, and a slim yellow pencil standing next to it.
5. A pair of soft rose-pink lips seen from the front, slightly parted, with three short curved aqua sound lines coming out to the right.
6. A simple sun: a round honey-gold disc with twelve short rounded peach rays, a gentle warm glow.

ROW 2
7. A simple crescent moon in pale gold, facing right, with two tiny four-point stars beside it, a gentle soft glow.
8. A closed planner notebook in MINT-TEAL with three small coloured tab dividers sticking out of the right edge (rose, gold, lavender), and a strap across it fastened by a small glowing firefly clasp.
9. A short aqua sound wave on the left flowing with a small curved arrow into a lavender rounded card on the right, the card showing the phonetic symbol /ʒ/ in white.
10. Three wooden toy blocks, two side by side and one stacked on top, in mint, coral peach and lavender, each with one big clear white letter: A, B, C.
11. Three foil balloons shaped like the digits 1, 2 and 3, in coral peach, aqua and rose, side by side, each with a thin curly string hanging down.
12. LES SONS (redesign, clean and memorable): a single spiral seashell (a conch) in lavender and pearly pink, opening to the right, with three short curved aqua sound lines coming out of its opening. Nothing else.

ROW 3
13. LES MOTS (redesign, clean and memorable): a single upright picture card with rounded corners, cream with a mint border, showing a shiny red apple with one green leaf in the upper part, and two short grey bars under the apple (like a word, but no letters). Nothing else.
14. Five small rounded cube blocks in mint, rose, lavender, honey gold and aqua, floating slightly apart in a gentle arc as if a sentence were being taken apart, joined by thin light threads.
15. An open book seen from the front, cream pages, HONEY-AMBER cover, with a small pale-gold crescent moon floating just above the pages.
16. A thick closed dictionary standing upright at a slight angle, SAPPHIRE BLUE cover with a gold spine band, small gold thumb-index tabs along the right edge, and a lavender ribbon bookmark.
17. Two small rounded cards side by side, the left one aqua with "EN" in white, the right one lavender with "FR" in white, with two curved arrows (one above, one below) circling between them.
18. Three flashcards fanned out like a hand of cards, in mint, coral peach and lilac, with one smooth circular arrow sweeping around them (meaning: review again).
```

Files (night, `public/img/icons/`): 1 luciole · 2 app/apprendre · 3 app/outils · 4 app/carnet · 5 app/voix · 6 app/soleil · 7 app/lune · 8 app/mon-carnet · 9 app/transcrire · 10 phonetique/alphabet · 11 app/nombres · 12 phonetique · 13 vocabulaire · 14 grammaire · 15 app/lire · 16 app/dictionnaire · 17 app/traduire · 18 app/a-revoir

Jour: the same 18 drawings with the circle removed (Claude cuts them), into `public/img/icons/jour/` with the same names.

Covers: Apprendre coral, Mon carnet plum, Mes listes mint-teal, Lire amber, Dictionnaire sapphire, Outils pouch dusty rose, so no two books look alike.

### ✅ G11 · night · the Les sons icons, same set as G10 · Dec 16

Companion to G10, with the same rules, so the Les sons rooms match the navigation. L'alphabet is already in G10. Faux amis (in Les mots) is added to fill the sheet.

Attach: **your finished G10 sheet** (best, so the two sheets match). If it isn't back yet, attach the same 3 icons as G10.

```
Create ONE image, landscape 4:3, with exactly 12 round app icons in a grid of 4 columns × 3 rows, evenly spaced, on a flat near-black navy background (#0B0B1E). These icons belong to the SAME set as the attached sheet: same artist, same day, same look.

THE CIRCLE: each icon is ONE subject centred in its own circle filled with deep slate-navy (#2F305C, a touch lighter in the centre). Same circle colour and size for all 12. No border, no ring, no bokeh dots, no stars or sparkles inside the circle. Circles never touch.

THE STYLE (match the attached sheet: soft storybook illustration, not neon):
- every subject has a clean, even, dark-violet outline (#2A2350), the same line weight on all 12
- fills are soft gradients in clear, saturated pastels: lavender, aqua, mint, rose, coral peach, honey gold, sapphire blue, plum. Colourful and cheerful, never grey, dusty or beige
- glow is RESTRAINED: only a thin soft rim of light hugging the subject's outline, never a big halo or light spilling across the circle
- each subject fills about 65% of its circle, centred, with clear space all round, so it can later be cut out of the circle cleanly
- simple, clear shapes that read at 48 px: one main subject, at most two small props. No clutter, no scenery, no ground, no shadows
- letters and phonetic symbols are drawn as thick, rounded, perfectly legible shapes, exactly as written below, nothing else
- elegant and calm, not childish, no faces on objects
- NO other text anywhere

Draw exactly these 12 icons, in this order, left to right, top row first:

ROW 1
1. A small closed pocket guidebook in LAVENDER, spiral-bound on the left, with a small gold seashell emblem on its cover and a rose ribbon bookmark hanging from the bottom.
2. A round lavender speech bubble with the phonetic symbol [y] inside it in white, including the square brackets.
3. A rounded-square mint tile with the phonetic symbol [ʃ] on it in white, including the square brackets.
4. A big aqua letter é on the left, a small gold arrow pointing right, and three short curved aqua sound lines on the right.

ROW 2
5. Two small speech bubbles side by side, mint on the left and aqua on the right, joined underneath by one smooth curved honey-gold arc, like a little bridge from one to the other.
6. On the left a small cream sheet of paper with one short handwritten ink squiggle on it; a small curved gold arrow leads to the right, to a coral-peach speech bubble with three short sound lines inside it.
7. Two short sound waves facing each other, aqua on the left and rose on the right, with a gold "≠" sign between them.
8. The letters "eau" in a flowing lavender handwritten script, joined in one continuous line, with a small soft curved underline beneath them.

ROW 3
9. A big rose-pink letter ç, with a dark-blue fountain pen with a gold nib touching its cedilla as if it had just drawn it.
10. A big aqua letter s that fades away on its right side into a few small scattered dots, as if it were going silent.
11. A thin flowing honey-gold line from the left that ends in a big honey-gold letter r, with one tiny spark where the line meets the letter.
12. Two speech bubbles overlapping, mint on the left and coral peach on the right, with a small lavender masquerade mask peeking out from behind them.
```

Files (night, `public/img/icons/phonetique/`): 1 guide · 2 voyelles · 3 consonnes · 4 lettre-au-son · 5 liaison · 6 ecrit-oral (new, replaces the app/voix placeholder on the Les sons page) · 7 paires-minimales · 8 groupes · 9 accents · 10 lettres-muettes · 11 consonnes-finales · 12 faux-amis

Jour: the same 12 with the circle removed, into `public/img/icons/jour/phonetique/`.

### ✅ Méli de jour · seahorse · 4 sheets of 6 · Dec 16

The day mascot is now a small seahorse (Mel's sheet of Dec 16, saved as `docs/style-reference-hippocampe.png`). That sheet already gives 5 day poses: **repos** (1), **joie** (2), **ecoute** (3), **sommeil** (5), **lecture** (6). Pose 4 (facing right, no prop) matches no pose yet.

The 25 other poses: sheets A–C are the 18 the app shows today, sheet D has pinceau (used) and 5 that the code doesn't use yet. `grammaire` is unused too and left out.

**Attach to every sheet:** `docs/style-reference-hippocampe.png`.

**Common text** (paste first, then the sheet's 6 poses):

```
Using the attached image as the character reference, draw NEW poses of this exact character: Méli, a small cute seahorse (same body shape, same pastel lilac, mint and pearly iridescent colours, same spiky crest, curled tail, mint fins, soft pink blush, big dark eye, same clean dark-violet outline and soft storybook style as the reference). Keep her identical in every pose: same size, same proportions, same line weight, same lighting.
ONE image, landscape 3:2, a grid of 3 columns × 2 rows = 6 poses, each Méli centred in her own cell with plenty of empty space around her, never touching another cell, on a transparent background. No circles, no frames, no ground, no shadows, no text, no letters, no numbers, no labels under the poses.
She has no arms: she holds small objects with a side fin or wraps them in her curled tail. Keep props small and simple, in the same pastel palette.
The 6 poses, left to right, top row first:
```

**Sheet A · everyday and feedback**

```
1. waving hello with her side fin, warm open smile
2. thinking: head tilted, one fin under her snout, a small question mark floating beside her
3. celebrating: big happy smile, golden sparkles and a little confetti around her
4. oops: sheepish smile, one fin touching the top of her head (a wrong answer)
5. confused: head tilted, eyebrows raised, a small question mark floating beside her
6. cosy café: holding a warm cup of coffee with a curl of steam, eyes half closed happily
```

Files: 1 bonjour · 2 reflexion · 3 bravo · 4 oups · 5 confuse · 6 cafe

**Sheet B · tools and notebook**

```
1. holding a long checklist scroll and a small pencil
2. looking through a round magnifying glass, one eye big behind the lens
3. translating: two small empty speech bubbles beside her, one lavender and one peach
4. on the phone: holding a vintage telephone receiver
5. at the market: a small wicker basket with a baguette and an apple, hooked on her tail
6. Christmas: a red Santa hat, holding a tiny wrapped gift, a few snowflakes
```

Files: 1 liste · 2 loupe · 3 traduction · 4 telephone · 5 marche · 6 noel

**Sheet C · Les sons**

```
1. three soft glowing letters A, B, C floating around her, delighted expression
2. two soft glowing letters r and c floating beside her, curious expression
3. wearing small round headphones, eyes closed, enjoying the sound, two little music notes
4. two seahorses holding fins, joined by a thin glowing line between them (a link)
5. reading a small open guidebook with a little moon on the cover, wearing tiny round glasses
6. shh: one fin to her snout, a soft glowing letter s fading away beside her
```

Files: 1 alphabet · 2 consonnes · 3 casque · 4 liaison · 5 guide · 6 chut

**Sheet D · extras (pinceau is in use, the rest for later)**

```
1. holding a small paintbrush, drawing a glowing accent mark in the air
2. birthday: a party hat, holding a small cake with one candle
3. winter: a cosy knitted scarf and earmuffs, a few snowflakes falling
4. rainy day: holding a small umbrella, a few raindrops
5. surprised: big round eye, little "oh" mouth
6. travelling: a tiny suitcase, a passport tucked in her fin
```

Files: 1 pinceau · 2 anniversaire · 3 hiver · 4 pluie · 5 surprise · 6 voyage

All files go to `public/img/meli/jour/` with these names (Claude cuts them). After each new drawing, re-run the script that fills `GEO` in `components/Meli.js`.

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
