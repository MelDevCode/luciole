# Luciole: image prompts

Only what is still to send. Sent sheets are in [image-prompts-archive.md](image-prompts-archive.md), newest first.

**Status:** 🟡 to send · 🔜 planned (prompt not written yet) · 💡 idea, waiting for a decision · ✅ done (in the archive) · 🗄 not used

| Sheet | What | Date | Status |
|---|---|---|---|
| G7 | night · la salle de bains, la cuisine (24) | Dec 13 | 🟡 to send |
| G8 | night · la cuisine, à table (24) | Dec 13 | 🟡 to send |
| G9 | night · à table, voyage, la nature (22) | Dec 13 | 🟡 to send |
| Jour redo | dawn icons with circles matching the day page | Dec 14 | 🔜 after G7–G9 |
| G1b | night · the new Dictionnaire (3 ideas) | Dec 11 | 💡 pick one |
| G3 to G6 | 9 app icons (night + dawn), 48 vocabulary icons | Dec 13 | ✅ done |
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

### The opening for G7, G8 and G9

Each of these three sheets uses the same opening; only the list changes. Paste the block, then the list of that sheet.

```
Create ONE image, landscape 3:2, with exactly 24 round app icons in a grid of 6 columns × 4 rows, evenly spaced, on a flat near-black navy background (#0b0b1e).
Match the attached reference sheet exactly: each icon is ONE subject centred in its own circle filled with a rich slate-violet (about #3a3578, a little lighter in the centre), a few soft bokeh dots and 2 or 3 tiny gold sparkles; the subject is a glowing neon-pastel illustration with soft luminous outlines and gentle gradient fills.
COLOUR: as vivid and saturated as the reference: clear lavender, aqua, mint, rose pink, peach and warm firefly gold, every subject glowing brightly against its circle. Do NOT make the colours grey, dusty, washed-out or muted.
Same circle colour for every icon, NO border or ring. Same size, line weight and lighting for all 24. Circles must not touch. Elegant and calm, not childish. NO text, letters or numbers anywhere (signs, labels, receipts and screens stay blank or use simple lines).
Draw exactly these 24 subjects, in this order, left to right, top to bottom:
```
(G9 has 22: change "24" to "22" in the three places and add: "The last row has 4 icons, centred.")

### 🟡 G7 · night · la salle de bains, la cuisine · Dec 13
```
1. a blister pack of pills and a small medicine bottle
2. three strawberries
3. a baguette
4. a croissant
5. a cereal box with flakes falling out (no text on the box)
6. a block of butter on a dish with a butter knife
7. a jar of strawberry jam with a checked cloth lid
8. a honey jar with a wooden dipper and a golden drip
9. a maple syrup bottle with a red maple leaf
10. a raw steak
11. a golden roast chicken
12. slices of pink ham
13. strips of bacon
14. a sausage
15. two kebab skewers with meat and vegetables
16. a fish
17. a shrimp, a mussel and a crab claw together
18. a bowl of rice with chopsticks
19. a plate of spaghetti with a fork
20. a few potatoes
21. an onion
22. a garlic bulb
23. fresh spinach leaves
24. green olives on a small branch
```

### 🟡 G8 · night · la cuisine, à table · Dec 13
```
1. walnuts, one cracked open
2. a bunch of grapes
3. a steaming bowl of soup
4. a slice of quiche
5. a thin folded crêpe on a plate
6. a glass of chocolate mousse
7. a broken chocolate bar
8. green soybean pods
9. a few cubes of tofu
10. a sack of flour with a wooden scoop
11. a few sugar cubes
12. a glass salt shaker
13. a wooden pepper mill with peppercorns
14. a bottle of olive oil
15. a ginger root
16. a red chili pepper
17. a mug of beer with foam
18. a wine bottle and a glass of red wine
19. a sealed paper snack packet (no text)
20. a tin can (no label text)
21. an empty plate
22. an empty bowl
23. an empty drinking glass
24. a large salad bowl full of salad
```

### 🟡 G9 · night · à table, voyage, la nature (22 icons) · Dec 13
```
1. a fork, a knife and a spoon crossed together
2. a fork
3. a knife
4. a spoon
5. a folded cloth napkin with a napkin ring
6. a rolling suitcase
7. a phone power bank with glowing charge bars
8. a phone charger plug with its cable
9. a wall socket
10. wireless earbuds in their open case
11. a ticket window with a small arched opening and a ticket
12. an airport control tower with a plane taking off
13. a small carry-on trolley bag
14. a large suitcase on a luggage conveyor belt
15. an airport boarding gate doorway with a plane seen through the window
16. snowy mountains
17. a pine forest
18. a calm sea with gentle waves under the moon
19. sand dunes with a cactus
20. a blue glacier ice wall with floating ice
21. a dark cloud with a lightning bolt and rain
22. swirling wind lines blowing a few leaves
```

Send each result back: Claude cuts it into files with the names the app expects (the vocabulary file names come from `node scripts/vocab-icons-todo.mjs`).

## 🔜 Planned

### 🔜 Jour redo · Dec 14

The dawn icons look fine but their strong violet circles (#5B45B0) stand out unnaturally against the light lavender day page. Plan: redraw the jour icons with circles in the day page's own background colour so they blend in. Prompts to be written once G7–G9 are done; it will take several sheets over several days. (Also in the Carnet d'idées backlog.)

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
